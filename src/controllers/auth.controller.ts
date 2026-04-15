import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { RegisterDto } from '../dtos/auth/register.dto';
import { LoginDto } from '../dtos/auth/login.dto';
import { AppError } from '../utils/AppError';

const authService = new AuthService();

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dto: RegisterDto = req.body;
    const tokens = await authService.register(dto);
    res.status(201).json({ status: 'success', data: tokens });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dto: LoginDto = req.body;
    const tokens = await authService.login(dto);
    res.status(200).json({ status: 'success', data: tokens });
  } catch (err) {
    next(err);
  }
};

export const refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) throw new AppError('Refresh token não fornecido', 400);
    const tokens = await authService.refreshToken(refreshToken as string);
    res.status(200).json({ status: 'success', data: tokens });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.userId!;
    const usuario = await authService.getMe(userId);
    res.status(200).json({ status: 'success', data: usuario });
  } catch (err) {
    next(err);
  }
};
