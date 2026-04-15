import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validateBody } from '../middlewares/validate.middleware';
import { RegisterDto } from '../dtos/auth/register.dto';
import { LoginDto } from '../dtos/auth/login.dto';

const router = Router();

/**
 * @route POST /api/auth/register
 * @desc Registra novo usuário
 * @access Public
 */
router.post('/register', validateBody(RegisterDto), authController.register);

/**
 * @route POST /api/auth/login
 * @desc Autentica usuário
 * @access Public
 */
router.post('/login', validateBody(LoginDto), authController.login);

/**
 * @route POST /api/auth/refresh-token
 * @desc Renova access token
 * @access Public
 */
router.post('/refresh-token', authController.refreshToken);

/**
 * @route GET /api/auth/me
 * @desc Retorna dados do usuário logado
 * @access Private
 */
router.get('/me', authenticate, authController.getMe);

export default router;
