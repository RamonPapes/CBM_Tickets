import { Router } from 'express';
import * as eventoController from '../controllers/evento.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validateBody } from '../middlewares/validate.middleware';
import { CreateEventoDto, UpdateEventoDto } from '../dtos/evento/create-evento.dto';
import { CreateCategoriaIngressoDto, CreateOfertaIngressoDto } from '../dtos/ingresso/create-oferta.dto';

const router = Router();

// Locais
router.get('/locais', eventoController.findAllLocais);
router.post('/locais', authenticate, eventoController.createLocal);

// Atrações
router.get('/atracoes', eventoController.findAllAtracoes);
router.post('/atracoes', authenticate, eventoController.createAtracao);

// Eventos
router.get('/', eventoController.findAll);
router.post('/', authenticate, validateBody(CreateEventoDto), eventoController.create);

router.get('/:id', eventoController.findById);
router.patch('/:id', authenticate, validateBody(UpdateEventoDto), eventoController.update);
router.patch('/:id/publicar', authenticate, eventoController.publicar);
router.patch('/:id/cancelar', authenticate, eventoController.cancelar);

// Categorias de ingresso
router.post('/categorias', authenticate, validateBody(CreateCategoriaIngressoDto), eventoController.addCategoria);

// Ofertas de ingresso
router.post('/ofertas', authenticate, validateBody(CreateOfertaIngressoDto), eventoController.addOferta);

export default router;
