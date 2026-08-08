import { Router, type Request } from 'express';
import { requireAdmin } from '../middleware/adminAuth';
import { enquiryStatuses, type EnquiryStatus } from '../models/Enquiry';
import {
  deleteEnquiry,
  listEnquiries,
  saveEnquiry,
  updateEnquiryStatus,
  validateEnquiryPayload,
} from '../services/enquiryService';

const router = Router();
const WINDOW_MS = 15 * 60 * 1_000;
const MAX_ATTEMPTS = 5;
const requestLog = new Map<string, number[]>();

const getClientKey = (req: Request) => req.ip || req.socket.remoteAddress || 'unknown';

const checkRateLimit = (req: Request) => {
  const now = Date.now();
  const key = getClientKey(req);
  const recentAttempts = (requestLog.get(key) || []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (recentAttempts.length >= MAX_ATTEMPTS) {
    return Math.ceil((WINDOW_MS - (now - recentAttempts[0])) / 1_000);
  }

  recentAttempts.push(now);
  requestLog.set(key, recentAttempts);

  if (requestLog.size > 1_000) {
    for (const [clientKey, attempts] of requestLog) {
      if (attempts.every((timestamp) => now - timestamp >= WINDOW_MS)) requestLog.delete(clientKey);
    }
  }

  return 0;
};

router.post('/', async (req, res, next) => {
  try {
    const retryAfter = checkRateLimit(req);
    if (retryAfter > 0) {
      res.setHeader('Retry-After', retryAfter);
      return res.status(429).json({ message: 'Too many enquiry attempts. Please try again later.' });
    }

    const validation = validateEnquiryPayload(req.body as unknown);
    if ('error' in validation) return res.status(400).json({ message: validation.error });

    const result = await saveEnquiry(validation.data);
    if ('unavailable' in result) {
      return res.status(503).json({ message: 'Online enquiries are temporarily unavailable. Please email hello@centralpropblr.com.' });
    }
    if ('duplicate' in result) {
      return res.status(409).json({ message: 'This enquiry was already received. Our team will be in touch.' });
    }
    if ('invalidProperty' in result) {
      return res.status(400).json({ message: 'The selected property is no longer available for enquiries.' });
    }

    return res.status(201).json({
      message: 'Your enquiry has been received. Our advisory team will contact you shortly.',
      enquiryId: result.id,
    });
  } catch (error) {
    return next(error);
  }
});

router.use(requireAdmin);

router.get('/', async (req, res, next) => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    if (status && !enquiryStatuses.includes(status as EnquiryStatus)) {
      return res.status(400).json({ message: 'Invalid enquiry status.' });
    }

    const enquiries = await listEnquiries(status as EnquiryStatus | undefined);
    if (!enquiries) return res.status(503).json({ message: 'The enquiry database is unavailable.' });
    return res.json(enquiries);
  } catch (error) {
    return next(error);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const status = req.body?.status as EnquiryStatus | undefined;
    if (!status || !enquiryStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid enquiry status.' });
    }

    const enquiry = await updateEnquiryStatus(req.params.id, status);
    if (enquiry === undefined) return res.status(503).json({ message: 'The enquiry database is unavailable.' });
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' });
    return res.json(enquiry);
  } catch (error) {
    return next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await deleteEnquiry(req.params.id);
    if (deleted === undefined) return res.status(503).json({ message: 'The enquiry database is unavailable.' });
    if (!deleted) return res.status(404).json({ message: 'Enquiry not found.' });
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
});

export default router;
