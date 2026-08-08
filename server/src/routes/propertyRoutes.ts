import { Router } from 'express';
import { fetchProperties, fetchPropertyBySlug, fetchPropertyById } from '../services/propertyService';

const router = Router();
const propertyTypes = new Set(['Apartment', 'Villa', 'Penthouse']);
const statuses = new Set(['For Sale', 'For Rent']);

router.get('/', async (req, res, next) => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const propertyType = typeof req.query.type === 'string' ? req.query.type : undefined;

    if (status && !statuses.has(status)) {
      return res.status(400).json({ message: 'Invalid property status.' });
    }

    if (propertyType && !propertyTypes.has(propertyType)) {
      return res.status(400).json({ message: 'Invalid property type.' });
    }

    const properties = await fetchProperties({ status, propertyType });
    return res.json(properties);
  } catch (error) {
    return next(error);
  }
});

router.get('/slug/:slug', async (req, res, next) => {
  try {
    const property = await fetchPropertyBySlug(req.params.slug);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    return res.json(property);
  } catch (error) {
    return next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const property = await fetchPropertyById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    return res.json(property);
  } catch (error) {
    return next(error);
  }
});

export default router;
