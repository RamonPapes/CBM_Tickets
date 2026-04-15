import { Router } from 'express';
import * as compraController from '../controllers/compra.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validateBody } from '../middlewares/validate.middleware';
import { CreateCompraDto } from '../dtos/compra/create-compra.dto';

const router = Router();

router.use(authenticate);

router.post('/', validateBody(CreateCompraDto), compraController.create);
router.get('/minhas', compraController.minhasCompras);
router.get('/:id', compraController.findById);
router.patch('/:id/status', compraController.atualizarStatus);

// QR Code
router.get('/qrcode/:codigo', compraController.getQrCode);

export default router;
