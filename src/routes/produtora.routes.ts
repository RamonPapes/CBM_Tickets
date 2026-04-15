import { Router } from 'express';
import * as produtoraController from '../controllers/produtora.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validateBody } from '../middlewares/validate.middleware';
import { CreateProdutoraDto, AddMembroDto } from '../dtos/produtora/create-produtora.dto';

const router = Router();

router.use(authenticate);

router.post('/', validateBody(CreateProdutoraDto), produtoraController.create);
router.get('/', produtoraController.findAll);
router.get('/:id', produtoraController.findById);
router.patch('/:id', produtoraController.update);

// Membros (Gerência)
router.post('/:id/membros', validateBody(AddMembroDto), produtoraController.addMembro);
router.delete('/:id/membros/:idGerencia', produtoraController.removeMembro);

export default router;
