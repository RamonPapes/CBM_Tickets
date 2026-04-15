import { Request, Response, NextFunction } from 'express';
import { EventoService } from '../services/evento.service';
import { EventoStatusEnum } from '../entities/EventoStatus.entity';

const eventoService = new EventoService();

export const create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const evento = await eventoService.create(req.body);
    res.status(201).json({ status: 'success', data: evento });
  } catch (err) {
    next(err);
  }
};

export const findAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, produtoraId } = req.query;
    const eventos = await eventoService.findAll({
      status: status as EventoStatusEnum | undefined,
      produtoraId: produtoraId ? Number(produtoraId) : undefined,
    });
    res.status(200).json({ status: 'success', data: eventos });
  } catch (err) {
    next(err);
  }
};

export const findById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const evento = await eventoService.findById(Number(req.params.id));
    res.status(200).json({ status: 'success', data: evento });
  } catch (err) {
    next(err);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const evento = await eventoService.update(Number(req.params.id), req.body);
    res.status(200).json({ status: 'success', data: evento });
  } catch (err) {
    next(err);
  }
};

export const publicar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const evento = await eventoService.publicar(Number(req.params.id));
    res.status(200).json({ status: 'success', data: evento });
  } catch (err) {
    next(err);
  }
};

export const cancelar = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const evento = await eventoService.cancelar(Number(req.params.id));
    res.status(200).json({ status: 'success', data: evento });
  } catch (err) {
    next(err);
  }
};

export const addCategoria = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const categoria = await eventoService.addCategoria(req.body);
    res.status(201).json({ status: 'success', data: categoria });
  } catch (err) {
    next(err);
  }
};

export const addOferta = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const oferta = await eventoService.addOferta(req.body);
    res.status(201).json({ status: 'success', data: oferta });
  } catch (err) {
    next(err);
  }
};

export const createLocal = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const local = await eventoService.createLocal(req.body);
    res.status(201).json({ status: 'success', data: local });
  } catch (err) {
    next(err);
  }
};

export const findAllLocais = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const locais = await eventoService.findAllLocais();
    res.status(200).json({ status: 'success', data: locais });
  } catch (err) {
    next(err);
  }
};

export const createAtracao = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const atracao = await eventoService.createAtracao(req.body);
    res.status(201).json({ status: 'success', data: atracao });
  } catch (err) {
    next(err);
  }
};

export const findAllAtracoes = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const atracoes = await eventoService.findAllAtracoes();
    res.status(200).json({ status: 'success', data: atracoes });
  } catch (err) {
    next(err);
  }
};
