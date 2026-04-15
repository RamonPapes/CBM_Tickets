import { Request, Response, NextFunction } from 'express';
import { ProdutoraService } from '../services/produtora.service';
import { CreateProdutoraDto, AddMembroDto } from '../dtos/produtora/create-produtora.dto';

const produtoraService = new ProdutoraService();

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dto: CreateProdutoraDto = req.body;
    const produtora = await produtoraService.create(dto);
    res.status(201).json({ status: 'success', data: produtora });
  } catch (err) {
    next(err);
  }
};

export const findAll = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const produtoras = await produtoraService.findAll();
    res.status(200).json({ status: 'success', data: produtoras });
  } catch (err) {
    next(err);
  }
};

export const findById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const produtora = await produtoraService.findById(Number(req.params.id));
    res.status(200).json({ status: 'success', data: produtora });
  } catch (err) {
    next(err);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const produtora = await produtoraService.update(Number(req.params.id), req.body as Partial<CreateProdutoraDto>);
    res.status(200).json({ status: 'success', data: produtora });
  } catch (err) {
    next(err);
  }
};

export const addMembro = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dto: AddMembroDto = req.body;
    const gerencia = await produtoraService.addMembro(Number(req.params.id), dto);
    res.status(201).json({ status: 'success', data: gerencia });
  } catch (err) {
    next(err);
  }
};

export const removeMembro = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    await produtoraService.removeMembro(Number(req.params.id), Number(req.params.idGerencia));
    res.status(200).json({ status: 'success', message: 'Membro removido com sucesso' });
  } catch (err) {
    next(err);
  }
};
