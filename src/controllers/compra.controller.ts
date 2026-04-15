import { Request, Response, NextFunction } from 'express';
import { CompraService } from '../services/compra.service';
import { CreateCompraDto } from '../dtos/compra/create-compra.dto';
import { PagamentoStatusEnum } from '../entities/PagamentoStatus.entity';

const compraService = new CompraService();

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dto: CreateCompraDto = req.body;
    const compra = await compraService.create(req.userId!, dto);
    res.status(201).json({ status: 'success', data: compra });
  } catch (err) {
    next(err);
  }
};

export const findById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const compra = await compraService.findById(Number(req.params.id));
    res.status(200).json({ status: 'success', data: compra });
  } catch (err) {
    next(err);
  }
};

export const minhasCompras = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const compras = await compraService.findByUsuario(req.userId!);
    res.status(200).json({ status: 'success', data: compras });
  } catch (err) {
    next(err);
  }
};

export const getQrCode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const imagem = await compraService.getQrCodeImagem(req.params.codigo);
    res.status(200).json({ status: 'success', data: { imagem } });
  } catch (err) {
    next(err);
  }
};

export const atualizarStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status } = req.body as { status: PagamentoStatusEnum };
    const compra = await compraService.atualizarStatusPagamento(Number(req.params.id), status);
    res.status(200).json({ status: 'success', data: compra });
  } catch (err) {
    next(err);
  }
};
