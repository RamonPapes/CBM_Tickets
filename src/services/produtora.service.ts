import { AppDataSource } from '../config/database';
import { Produtora } from '../entities/Produtora.entity';
import { Gerencia } from '../entities/Gerencia.entity';
import { GerenciaStatus, GerenciaStatusEnum } from '../entities/GerenciaStatus.entity';
import { GerenciaPapel } from '../entities/GerenciaPapel.entity';
import { ContaUsuario } from '../entities/ContaUsuario.entity';
import { CreateProdutoraDto, AddMembroDto } from '../dtos/produtora/create-produtora.dto';
import { AppError } from '../utils/AppError';

export class ProdutoraService {
  private produtoraRepo = AppDataSource.getRepository(Produtora);
  private gerenciaRepo = AppDataSource.getRepository(Gerencia);
  private gerenciaStatusRepo = AppDataSource.getRepository(GerenciaStatus);
  private gerenciaPapelRepo = AppDataSource.getRepository(GerenciaPapel);
  private contaRepo = AppDataSource.getRepository(ContaUsuario);

  async create(dto: CreateProdutoraDto): Promise<Produtora> {
    const produtora = this.produtoraRepo.create({
      razaoSocial: dto.razaoSocial,
      nomeFantasia: dto.nomeFantasia,
      emailContato: dto.emailContato,
      site: dto.site ?? null,
    });
    return this.produtoraRepo.save(produtora);
  }

  async findAll(): Promise<Produtora[]> {
    return this.produtoraRepo.find({ order: { nomeFantasia: 'ASC' } });
  }

  async findById(id: number): Promise<Produtora> {
    const produtora = await this.produtoraRepo.findOne({
      where: { id },
      relations: ['gerencias', 'gerencias.contaUsuario', 'gerencias.papel', 'gerencias.status', 'eventos'],
    });
    if (!produtora) throw new AppError('Produtora não encontrada', 404);
    return produtora;
  }

  async update(id: number, dto: Partial<CreateProdutoraDto>): Promise<Produtora> {
    const produtora = await this.findById(id);
    Object.assign(produtora, dto);
    return this.produtoraRepo.save(produtora);
  }

  async addMembro(idProdutora: number, dto: AddMembroDto): Promise<Gerencia> {
    const produtora = await this.produtoraRepo.findOne({ where: { id: idProdutora } });
    if (!produtora) throw new AppError('Produtora não encontrada', 404);

    const conta = await this.contaRepo.findOne({ where: { id: dto.idContaUsuario } });
    if (!conta) throw new AppError('Conta de usuário não encontrada', 404);

    const membroExiste = await this.gerenciaRepo.findOne({
      where: { idContaUsuario: dto.idContaUsuario, idProdutora },
    });
    if (membroExiste) throw new AppError('Usuário já é membro desta produtora', 409);

    const statusAtivo = await this.gerenciaStatusRepo.findOne({
      where: { status: GerenciaStatusEnum.ATIVO },
    });
    if (!statusAtivo) throw new AppError('Status de gerência não configurado', 500);

    const papel = await this.gerenciaPapelRepo.findOne({ where: { papel: dto.papel } });
    if (!papel) throw new AppError('Papel de gerência não configurado', 500);

    const gerencia = this.gerenciaRepo.create({
      idContaUsuario: dto.idContaUsuario,
      idProdutora,
      idStatus: statusAtivo.id,
      idPapel: papel.id,
      dataEntrada: new Date(),
    });

    return this.gerenciaRepo.save(gerencia);
  }

  async removeMembro(idProdutora: number, idGerencia: number): Promise<void> {
    const gerencia = await this.gerenciaRepo.findOne({
      where: { id: idGerencia, idProdutora },
    });
    if (!gerencia) throw new AppError('Membro não encontrado nesta produtora', 404);

    const statusInativo = await this.gerenciaStatusRepo.findOne({
      where: { status: GerenciaStatusEnum.INATIVO },
    });
    if (!statusInativo) throw new AppError('Status de gerência não configurado', 500);

    gerencia.idStatus = statusInativo.id;
    await this.gerenciaRepo.save(gerencia);
  }
}
