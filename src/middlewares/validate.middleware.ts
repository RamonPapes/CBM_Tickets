import { Request, Response, NextFunction } from 'express';
import { validate, ValidationError } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { AppError } from '../utils/AppError';

type ClassConstructor<T> = new (...args: unknown[]) => T;

const formatErrors = (errors: ValidationError[]): string[] => {
  return errors.flatMap((error) => {
    if (error.constraints) {
      return Object.values(error.constraints);
    }
    if (error.children && error.children.length > 0) {
      return formatErrors(error.children);
    }
    return [];
  });
};

export const validateBody =
  <T extends object>(DtoClass: ClassConstructor<T>) =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const instance = plainToInstance(DtoClass, req.body);
    const errors = await validate(instance as object, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    if (errors.length > 0) {
      const messages = formatErrors(errors);
      throw new AppError(messages.join('; '), 422);
    }

    req.body = instance;
    next();
  };
