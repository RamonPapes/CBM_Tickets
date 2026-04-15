import { Router } from 'express';
import * as checkinController from '../controllers/checkin.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validateBody } from '../middlewares/validate.middleware';
import { CheckinDto } from '../dtos/checkin/checkin.dto';

const router = Router();

router.use(authenticate);

router.post('/', validateBody(CheckinDto), checkinController.realizarCheckin);
router.get('/validar/:codigo', checkinController.validarQrCode);
router.get('/evento/:idEvento', checkinController.findByEvento);
router.get('/:id', checkinController.findById);

export default router;
