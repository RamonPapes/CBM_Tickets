import { Request, Response, NextFunction } from 'express';
import { CheckinService } from '../services/checkin.service';
import { CheckinDto } from '../dtos/checkin/checkin.dto';

const checkinService = new CheckinService();

export const realizarCheckin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const dto: CheckinDto = req.body;
    const checkin = await checkinService.realizarCheckin(dto);
    res.status(201).json({ status: 'success', data: checkin });
  } catch (err) {
    next(err);
  }
};

export const validarQrCode = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { codigo } = req.params;
    const resultado = await checkinService.validarQrCode(codigo);
    res.status(200).json({ status: 'success', data: resultado });
  } catch (err) {
    next(err);
  }
};

export const findById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const checkin = await checkinService.findById(Number(req.params.id));
    res.status(200).json({ status: 'success', data: checkin });
  } catch (err) {
    next(err);
  }
};

export const findByEvento = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const checkins = await checkinService.findByEvento(Number(req.params.idEvento));
    res.status(200).json({ status: 'success', data: checkins });
  } catch (err) {
    next(err);
  }
};
