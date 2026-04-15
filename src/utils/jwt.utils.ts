import jwt from 'jsonwebtoken';
import { AppError } from './AppError';

export interface JwtPayload {
  sub: number;
  email: string;
  iat?: number;
  exp?: number;
}

export const generateAccessToken = (payload: Omit<JwtPayload, 'iat' | 'exp'>): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError('JWT_SECRET não configurado', 500);

  return jwt.sign(payload, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  } as jwt.SignOptions);
};

export const generateRefreshToken = (payload: Omit<JwtPayload, 'iat' | 'exp'>): string => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new AppError('JWT_REFRESH_SECRET não configurado', 500);

  return jwt.sign(payload, secret, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  } as jwt.SignOptions);
};

export const verifyAccessToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError('JWT_SECRET não configurado', 500);

  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch {
    throw new AppError('Token inválido ou expirado', 401);
  }
};

export const verifyRefreshToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new AppError('JWT_REFRESH_SECRET não configurado', 500);

  try {
    return jwt.verify(token, secret) as JwtPayload;
  } catch {
    throw new AppError('Refresh token inválido ou expirado', 401);
  }
};
