import { Router } from 'express';
import authRoutes from './auth.routes';
import produtoraRoutes from './produtora.routes';
import eventoRoutes from './evento.routes';
import compraRoutes from './compra.routes';
import checkinRoutes from './checkin.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/produtoras', produtoraRoutes);
router.use('/eventos', eventoRoutes);
router.use('/compras', compraRoutes);
router.use('/checkin', checkinRoutes);

export default router;
