import { Request, Response, NextFunction } from 'express';

export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({ message: 'Route not found' });
};

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error && typeof error === 'object' && 'type' in error && error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON request body.' });
  }

  if (error instanceof Error && error.message === 'Origin is not allowed by CORS.') {
    return res.status(403).json({ message: 'Origin is not allowed.' });
  }

  console.error(error);
  return res.status(500).json({ message: 'Unable to complete request, please try again later.' });
};
