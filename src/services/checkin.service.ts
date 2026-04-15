import { AppDataSource } from '../config/database';
import { Checkin } from '../entities/Checkin.entity';
import { QrCode } from '../entities/QrCode.entity';
import { QrCodeStatus, QrCodeStatusEnum } from '../entities/QrCodeStatus.entity';
import { CheckinDto } from '../dtos/checkin/checkin.dto';
import { AppError } from '../utils/AppError';

export class CheckinService {
  private checkinRepo = AppDataSource.getRepository(Checkin);
  private qrcodeRepo = AppDataSource.getRepository(QrCode);
  private qrcodeStatusRepo = AppDataSource.getRepository(QrCodeStatus);

  async realizarCheckin(dto: CheckinDto): Promise<Checkin> {
    const qrcode = await this.qrcodeRepo.findOne({
      where: { codigo: dto.codigo },
      relations: [
        'status',
        'ingresso',
        'ingresso.oferta',
        'ingresso.oferta.categoria',
        'ingresso.oferta.categoria.evento',
        'ingresso.oferta.categoria.evento.local',
        'ingresso.usuario',
      ],
    });

    if (!qrcode) throw new AppError('QR Code inválido', 404);

    if (qrcode.status.status === QrCodeStatusEnum.UTILIZADO) {
      throw new AppError('QR Code já utilizado', 400);
    }

    if (qrcode.status.status === QrCodeStatusEnum.CANCELADO) {
      throw new AppError('QR Code cancelado', 400);
    }

    if (qrcode.status.status === QrCodeStatusEnum.EXPIRADO) {
      throw new AppError('QR Code expirado', 400);
    }

    const agora = new Date();
    if (agora > qrcode.dataHoraFim) {
      // Marca como expirado
      const statusExpirado = await this.qrcodeStatusRepo.findOne({
        where: { status: QrCodeStatusEnum.EXPIRADO },
      });
      if (statusExpirado) {
        qrcode.idStatus = statusExpirado.id;
        await this.qrcodeRepo.save(qrcode);
      }
      throw new AppError('QR Code expirado — o evento já encerrou', 400);
    }

    if (agora < qrcode.dataHoraInicio) {
      throw new AppError('Check-in ainda não permitido — evento não iniciou', 400);
    }

    // Realiza check-in em transação
    const checkin = await AppDataSource.transaction(async (manager) => {
      const novoCheckin = manager.create(Checkin, {
        idQrCode: qrcode.id,
        dataHora: agora,
        nota: dto.nota ?? null,
      });
      const checkinSalvo = await manager.save(Checkin, novoCheckin);

      // Marca QR Code como utilizado
      const statusUtilizado = await this.qrcodeStatusRepo.findOne({
        where: { status: QrCodeStatusEnum.UTILIZADO },
      });
      if (statusUtilizado) {
        await manager.update(QrCode, qrcode.id, { idStatus: statusUtilizado.id });
      }

      return checkinSalvo;
    });

    return this.findById(checkin.id);
  }

  async findById(id: number): Promise<Checkin> {
    const checkin = await this.checkinRepo.findOne({
      where: { id },
      relations: [
        'qrcode',
        'qrcode.ingresso',
        'qrcode.ingresso.usuario',
        'qrcode.ingresso.oferta',
        'qrcode.ingresso.oferta.categoria',
        'qrcode.ingresso.oferta.categoria.evento',
      ],
    });
    if (!checkin) throw new AppError('Check-in não encontrado', 404);
    return checkin;
  }

  async findByEvento(idEvento: number): Promise<Checkin[]> {
    return this.checkinRepo
      .createQueryBuilder('checkin')
      .leftJoinAndSelect('checkin.qrcode', 'qrcode')
      .leftJoinAndSelect('qrcode.ingresso', 'ingresso')
      .leftJoinAndSelect('ingresso.usuario', 'usuario')
      .leftJoinAndSelect('ingresso.oferta', 'oferta')
      .leftJoinAndSelect('oferta.categoria', 'categoria')
      .where('categoria.idEvento = :idEvento', { idEvento })
      .orderBy('checkin.dataHora', 'DESC')
      .getMany();
  }

  async validarQrCode(codigo: string): Promise<{
    valido: boolean;
    mensagem: string;
    dados?: object;
  }> {
    const qrcode = await this.qrcodeRepo.findOne({
      where: { codigo },
      relations: [
        'status',
        'ingresso',
        'ingresso.usuario',
        'ingresso.oferta',
        'ingresso.oferta.categoria',
        'ingresso.oferta.categoria.evento',
      ],
    });

    if (!qrcode) {
      return { valido: false, mensagem: 'QR Code inválido' };
    }

    if (qrcode.status.status !== QrCodeStatusEnum.ATIVO) {
      return {
        valido: false,
        mensagem: `QR Code ${qrcode.status.status.toLowerCase()}`,
      };
    }

    const agora = new Date();
    if (agora > qrcode.dataHoraFim) {
      return { valido: false, mensagem: 'QR Code expirado' };
    }

    return {
      valido: true,
      mensagem: 'QR Code válido',
      dados: {
        ingresso: qrcode.ingresso.id,
        evento: qrcode.ingresso.oferta?.categoria?.evento?.nome,
        usuario: `${qrcode.ingresso.usuario?.nome} ${qrcode.ingresso.usuario?.sobrenome}`,
        categoria: qrcode.ingresso.oferta?.categoria?.nome,
      },
    };
  }
}
