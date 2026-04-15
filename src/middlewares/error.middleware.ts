import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { QueryFailedError } from 'typeorm';

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // Erros operacionais conhecidos
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
    return;
  }

  // Erros de violação de unicidade (PostgreSQL)
  if (err instanceof QueryFailedError) {
    const pgError = err as QueryFailedError & { code?: string; detail?: string };
    if (pgError.code === '23505') {
      res.status(409).json({
        status: 'error',
        message: 'Registro duplicado: ' + (pgError.detail || 'valor já existe'),
      });
      return;
    }
    if (pgError.code === '23503') {
      res.status(400).json({
        status: 'error',
        message: 'Referência inválida: registro relacionado não encontrado',
      });
      return;
    }
  }

  // Erros inesperados
  console.error('Erro não tratado:', err);
  res.status(500).json({
    status: 'error',
    message: process.env.NODE_ENV === 'production' ? 'Erro interno do servidor' : err.message,
  });
};
