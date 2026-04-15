import { AppDataSource } from '../config/database';
import { Evento } from '../entities/Evento.entity';
import { EventoStatus, EventoStatusEnum } from '../entities/EventoStatus.entity';
import { EventoAtracao } from '../entities/EventoAtracao.entity';
import { CategoriaIngresso } from '../entities/CategoriaIngresso.entity';
import { OfertaIngresso } from '../entities/OfertaIngresso.entity';
import { OfertaIngressoStatus, OfertaIngressoStatusEnum } from '../entities/OfertaIngressoStatus.entity';
import { Local } from '../entities/Local.entity';
import { Lote } from '../entities/Lote.entity';
import { Atracao } from '../entities/Atracao.entity';
import { CreateEventoDto, UpdateEventoDto } from '../dtos/evento/create-evento.dto';
import { CreateCategoriaIngressoDto, CreateOfertaIngressoDto } from '../dtos/ingresso/create-oferta.dto';
import { AppError } from '../utils/AppError';

export class EventoService {
  private eventoRepo = AppDataSource.getRepository(Evento);
  private eventoStatusRepo = AppDataSource.getRepository(EventoStatus);
  private eventoAtracaoRepo = AppDataSource.getRepository(EventoAtracao);
  private categoriaRepo = AppDataSource.getRepository(CategoriaIngresso);
  private ofertaRepo = AppDataSource.getRepository(OfertaIngresso);
  private ofertaStatusRepo = AppDataSource.getRepository(OfertaIngressoStatus);
  private localRepo = AppDataSource.getRepository(Local);
  private loteRepo = AppDataSource.getRepository(Lote);
  private atracaoRepo = AppDataSource.getRepository(Atracao);

  async create(dto: CreateEventoDto): Promise<Evento> {
    const local = await this.localRepo.findOne({ where: { id: dto.idLocal } });
    if (!local) throw new AppError('Local não encontrado', 404);

    const statusRascunho = await this.eventoStatusRepo.findOne({
      where: { status: EventoStatusEnum.RASCUNHO },
    });
    if (!statusRascunho) throw new AppError('Status de evento não configurado', 500);

    const evento = this.eventoRepo.create({
      idProdutora: dto.idProdutora,
      idLocal: dto.idLocal,
      idStatus: statusRascunho.id,
      nome: dto.nome,
      descricao: dto.descricao ?? null,
      dataHoraInicio: new Date(dto.dataHoraInicio),
      dataHoraFim: new Date(dto.dataHoraFim),
    });

    const savedEvento = await this.eventoRepo.save(evento);

    if (dto.atracoes && dto.atracoes.length > 0) {
      for (const atracaoDto of dto.atracoes) {
        const atracao = await this.atracaoRepo.findOne({ where: { id: atracaoDto.idAtracao } });
        if (!atracao) throw new AppError(`Atração ${atracaoDto.idAtracao} não encontrada`, 404);

        const eventoAtracao = this.eventoAtracaoRepo.create({
          idEvento: savedEvento.id,
          idAtracao: atracaoDto.idAtracao,
          cache: atracaoDto.cache ?? null,
          dataHoraInicio: new Date(atracaoDto.dataHoraInicio),
          dataHoraFim: new Date(atracaoDto.dataHoraFim),
        });
        await this.eventoAtracaoRepo.save(eventoAtracao);
      }
    }

    return this.findById(savedEvento.id);
  }

  async findAll(filters?: { status?: EventoStatusEnum; produtoraId?: number }): Promise<Evento[]> {
    const query = this.eventoRepo
      .createQueryBuilder('evento')
      .leftJoinAndSelect('evento.status', 'status')
      .leftJoinAndSelect('evento.local', 'local')
      .leftJoinAndSelect('evento.produtora', 'produtora')
      .orderBy('evento.dataHoraInicio', 'ASC');

    if (filters?.status) {
      query.andWhere('status.status = :status', { status: filters.status });
    }

    if (filters?.produtoraId) {
      query.andWhere('evento.idProdutora = :produtoraId', { produtoraId: filters.produtoraId });
    }

    return query.getMany();
  }

  async findById(id: number): Promise<Evento> {
    const evento = await this.eventoRepo.findOne({
      where: { id },
      relations: [
        'status',
        'local',
        'produtora',
        'eventoAtracoes',
        'eventoAtracoes.atracao',
        'categorias',
        'categorias.ofertas',
        'categorias.ofertas.status',
        'categorias.ofertas.lote',
      ],
    });
    if (!evento) throw new AppError('Evento não encontrado', 404);
    return evento;
  }

  async update(id: number, dto: UpdateEventoDto): Promise<Evento> {
    const evento = await this.eventoRepo.findOne({ where: { id } });
    if (!evento) throw new AppError('Evento não encontrado', 404);

    if (dto.nome !== undefined) evento.nome = dto.nome;
    if (dto.descricao !== undefined) evento.descricao = dto.descricao ?? null;
    if (dto.idLocal !== undefined) evento.idLocal = dto.idLocal;
    if (dto.dataHoraInicio !== undefined) evento.dataHoraInicio = new Date(dto.dataHoraInicio);
    if (dto.dataHoraFim !== undefined) evento.dataHoraFim = new Date(dto.dataHoraFim);
    if (dto.idStatus !== undefined) evento.idStatus = dto.idStatus;

    await this.eventoRepo.save(evento);
    return this.findById(id);
  }

  async publicar(id: number): Promise<Evento> {
    const evento = await this.eventoRepo.findOne({ where: { id }, relations: ['status'] });
    if (!evento) throw new AppError('Evento não encontrado', 404);

    if (evento.status.status !== EventoStatusEnum.RASCUNHO) {
      throw new AppError('Apenas eventos em rascunho podem ser publicados', 400);
    }

    const statusPublicado = await this.eventoStatusRepo.findOne({
      where: { status: EventoStatusEnum.PUBLICADO },
    });
    if (!statusPublicado) throw new AppError('Status não configurado', 500);

    evento.idStatus = statusPublicado.id;
    await this.eventoRepo.save(evento);
    return this.findById(id);
  }

  async cancelar(id: number): Promise<Evento> {
    const evento = await this.eventoRepo.findOne({ where: { id }, relations: ['status'] });
    if (!evento) throw new AppError('Evento não encontrado', 404);

    const statusCancelado = await this.eventoStatusRepo.findOne({
      where: { status: EventoStatusEnum.CANCELADO },
    });
    if (!statusCancelado) throw new AppError('Status não configurado', 500);

    evento.idStatus = statusCancelado.id;
    await this.eventoRepo.save(evento);
    return this.findById(id);
  }

  async addCategoria(dto: CreateCategoriaIngressoDto): Promise<CategoriaIngresso> {
    const evento = await this.eventoRepo.findOne({ where: { id: dto.idEvento } });
    if (!evento) throw new AppError('Evento não encontrado', 404);

    const categoria = this.categoriaRepo.create({
      idEvento: dto.idEvento,
      nome: dto.nome,
      descricao: dto.descricao ?? null,
      tipo: dto.tipo,
    });
    return this.categoriaRepo.save(categoria);
  }

  async addOferta(dto: CreateOfertaIngressoDto): Promise<OfertaIngresso> {
    const categoria = await this.categoriaRepo.findOne({ where: { id: dto.idCategoria } });
    if (!categoria) throw new AppError('Categoria de ingresso não encontrada', 404);

    const lote = await this.loteRepo.findOne({ where: { id: dto.idLote } });
    if (!lote) throw new AppError('Lote não encontrado', 404);

    const statusAtiva = await this.ofertaStatusRepo.findOne({
      where: { status: OfertaIngressoStatusEnum.ATIVA },
    });
    if (!statusAtiva) throw new AppError('Status de oferta não configurado', 500);

    const oferta = this.ofertaRepo.create({
      idCategoria: dto.idCategoria,
      idLote: dto.idLote,
      idStatus: statusAtiva.id,
      quantidadeDisponivel: dto.quantidadeDisponivel,
      quantidadeVendida: 0,
      valor: dto.valor,
    });
    return this.ofertaRepo.save(oferta);
  }

  async createLocal(dto: {
    nome: string;
    descricao?: string;
    capacidadeLocal: number;
    logradouro: string;
    cep: string;
    numero: string;
    cidade: string;
    uf: string;
    bairro: string;
  }): Promise<Local> {
    const local = this.localRepo.create(dto);
    return this.localRepo.save(local);
  }

  async findAllLocais(): Promise<Local[]> {
    return this.localRepo.find({ order: { nome: 'ASC' } });
  }

  async createAtracao(dto: { nome: string; tipo: string }): Promise<Atracao> {
    const atracao = this.atracaoRepo.create(dto);
    return this.atracaoRepo.save(atracao);
  }

  async findAllAtracoes(): Promise<Atracao[]> {
    return this.atracaoRepo.find({ order: { nome: 'ASC' } });
  }
}
