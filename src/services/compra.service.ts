import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';
import { AppDataSource } from '../config/database';
import { Compra } from '../entities/Compra.entity';
import { Ingresso } from '../entities/Ingresso.entity';
import { QrCode } from '../entities/QrCode.entity';
import { QrCodeStatus, QrCodeStatusEnum } from '../entities/QrCodeStatus.entity';
import { PagamentoStatus, PagamentoStatusEnum } from '../entities/PagamentoStatus.entity';
import { MetodoPagamento } from '../entities/MetodoPagamento.entity';
import { OfertaIngresso } from '../entities/OfertaIngresso.entity';
import { OfertaIngressoStatus, OfertaIngressoStatusEnum } from '../entities/OfertaIngressoStatus.entity';
import { CreateCompraDto } from '../dtos/compra/create-compra.dto';
import { AppError } from '../utils/AppError';

export class CompraService {
  private compraRepo = AppDataSource.getRepository(Compra);
  private ingressoRepo = AppDataSource.getRepository(Ingresso);
  private qrcodeRepo = AppDataSource.getRepository(QrCode);
  private qrcodeStatusRepo = AppDataSource.getRepository(QrCodeStatus);
  private pagamentoStatusRepo = AppDataSource.getRepository(PagamentoStatus);
  private metodoPagamentoRepo = AppDataSource.getRepository(MetodoPagamento);
  private ofertaRepo = AppDataSource.getRepository(OfertaIngresso);
  private ofertaStatusRepo = AppDataSource.getRepository(OfertaIngressoStatus);

  async create(userId: number, dto: CreateCompraDto): Promise<Compra> {
    const metodo = await this.metodoPagamentoRepo.findOne({
      where: { id: dto.idMetodoPagamento, ativo: true },
    });
    if (!metodo) throw new AppError('Método de pagamento inválido ou inativo', 400);

    const statusPendente = await this.pagamentoStatusRepo.findOne({
      where: { status: PagamentoStatusEnum.PENDENTE },
    });
    if (!statusPendente) throw new AppError('Status de pagamento não configurado', 500);

    const statusAtivo = await this.qrcodeStatusRepo.findOne({
      where: { status: QrCodeStatusEnum.ATIVO },
    });
    if (!statusAtivo) throw new AppError('Status de QR Code não configurado', 500);

    let valorTotal = 0;

    // Valida disponibilidade de todas as ofertas antes de processar
    const ofertasValidadas: Array<{ oferta: OfertaIngresso; quantidade: number }> = [];

    for (const item of dto.itens) {
      const oferta = await this.ofertaRepo.findOne({
        where: { id: item.idOferta },
        relations: ['status', 'categoria', 'categoria.evento', 'categoria.evento.status'],
      });

      if (!oferta) throw new AppError(`Oferta ${item.idOferta} não encontrada`, 404);

      if (oferta.status.status !== OfertaIngressoStatusEnum.ATIVA) {
        throw new AppError(`Oferta ${item.idOferta} não está disponível`, 400);
      }

      const disponiveis = oferta.quantidadeDisponivel - oferta.quantidadeVendida;
      if (disponiveis < item.quantidade) {
        throw new AppError(
          `Apenas ${disponiveis} ingresso(s) disponíveis para a oferta ${item.idOferta}`,
          400,
        );
      }

      valorTotal += Number(oferta.valor) * item.quantidade;
      ofertasValidadas.push({ oferta, quantidade: item.quantidade });
    }

    // Processa tudo em uma transação
    const compra = await AppDataSource.transaction(async (manager) => {
      const novaCompra = manager.create(Compra, {
        idUsuario: userId,
        idStatusPagamento: statusPendente.id,
        idMetodoPagamento: dto.idMetodoPagamento,
        dataHora: new Date(),
        valorTotal,
      });
      const compraSalva = await manager.save(Compra, novaCompra);

      for (const { oferta, quantidade } of ofertasValidadas) {
        for (let i = 0; i < quantidade; i++) {
          const ingresso = manager.create(Ingresso, {
            idCompra: compraSalva.id,
            idOferta: oferta.id,
            idUsuario: userId,
          });
          const ingressoSalvo = await manager.save(Ingresso, ingresso);

          // Gera código único para o QR Code
          const codigo = uuidv4();

          const dataEvento = oferta.categoria?.evento?.dataHoraInicio ?? new Date();
          const dataFim = oferta.categoria?.evento?.dataHoraFim ?? new Date();

          const qrcode = manager.create(QrCode, {
            idIngresso: ingressoSalvo.id,
            idStatus: statusAtivo.id,
            codigo,
            dataHoraInicio: dataEvento,
            dataHoraFim: dataFim,
          });
          await manager.save(QrCode, qrcode);
        }

        // Atualiza quantidade vendida
        await manager.update(OfertaIngresso, oferta.id, {
          quantidadeVendida: oferta.quantidadeVendida + quantidade,
        });

        // Verifica se a oferta esgotou
        const novaQtdVendida = oferta.quantidadeVendida + quantidade;
        if (novaQtdVendida >= oferta.quantidadeDisponivel) {
          const statusEsgotada = await this.ofertaStatusRepo.findOne({
            where: { status: OfertaIngressoStatusEnum.ESGOTADA },
          });
          if (statusEsgotada) {
            await manager.update(OfertaIngresso, oferta.id, { idStatus: statusEsgotada.id });
          }
        }
      }

      return compraSalva;
    });

    return this.findById(compra.id);
  }

  async findById(id: number): Promise<Compra> {
    const compra = await this.compraRepo.findOne({
      where: { id },
      relations: [
        'statusPagamento',
        'metodoPagamento',
        'usuario',
        'ingressos',
        'ingressos.oferta',
        'ingressos.oferta.categoria',
        'ingressos.oferta.categoria.evento',
        'ingressos.qrcode',
        'ingressos.qrcode.status',
      ],
    });
    if (!compra) throw new AppError('Compra não encontrada', 404);
    return compra;
  }

  async findByUsuario(userId: number): Promise<Compra[]> {
    return this.compraRepo.find({
      where: { idUsuario: userId },
      relations: [
        'statusPagamento',
        'metodoPagamento',
        'ingressos',
        'ingressos.oferta',
        'ingressos.oferta.categoria',
        'ingressos.oferta.categoria.evento',
      ],
      order: { dataHora: 'DESC' },
    });
  }

  async getQrCodeImagem(codigo: string): Promise<string> {
    const qrcode = await this.qrcodeRepo.findOne({
      where: { codigo },
      relations: ['status', 'ingresso', 'ingresso.oferta', 'ingresso.oferta.categoria', 'ingresso.oferta.categoria.evento'],
    });
    if (!qrcode) throw new AppError('QR Code não encontrado', 404);

    if (qrcode.status.status !== QrCodeStatusEnum.ATIVO) {
      throw new AppError('QR Code não está ativo', 400);
    }

    // Gera imagem Base64 do QR Code
    const imagemBase64 = await QRCode.toDataURL(qrcode.codigo);
    return imagemBase64;
  }

  async atualizarStatusPagamento(id: number, status: PagamentoStatusEnum): Promise<Compra> {
    const compra = await this.compraRepo.findOne({ where: { id } });
    if (!compra) throw new AppError('Compra não encontrada', 404);

    const pagamentoStatus = await this.pagamentoStatusRepo.findOne({ where: { status } });
    if (!pagamentoStatus) throw new AppError('Status de pagamento inválido', 400);

    compra.idStatusPagamento = pagamentoStatus.id;
    await this.compraRepo.save(compra);
    return this.findById(id);
  }
}
