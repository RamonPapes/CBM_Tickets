import bcrypt from 'bcryptjs';
import { AppDataSource } from '../config/database';
import { Usuario } from '../entities/Usuario.entity';
import { ContaUsuario, ContaStatusEnum } from '../entities/ContaUsuario.entity';
import { RegisterDto } from '../dtos/auth/register.dto';
import { LoginDto } from '../dtos/auth/login.dto';
import { AppError } from '../utils/AppError';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.utils';

export class AuthService {
  private usuarioRepo = AppDataSource.getRepository(Usuario);
  private contaRepo = AppDataSource.getRepository(ContaUsuario);

  async register(dto: RegisterDto): Promise<{ accessToken: string; refreshToken: string }> {
    // Verifica se e-mail já existe
    const emailExiste = await this.contaRepo.findOne({ where: { email: dto.email } });
    if (emailExiste) {
      throw new AppError('E-mail já cadastrado', 409);
    }

    // Verifica se CPF já existe
    const cpfLimpo = dto.cpf.replace(/\D/g, '');
    const cpfExiste = await this.usuarioRepo.findOne({ where: { cpf: cpfLimpo } });
    if (cpfExiste) {
      throw new AppError('CPF já cadastrado', 409);
    }

    const senhaHash = await bcrypt.hash(dto.senha, 12);

    const usuario = this.usuarioRepo.create({
      nome: dto.nome,
      sobrenome: dto.sobrenome,
      cpf: cpfLimpo,
      dataNascimento: new Date(dto.dataNascimento),
      telefone: dto.telefone ?? null,
      genero: dto.genero ?? null,
    });

    const conta = this.contaRepo.create({
      email: dto.email,
      senhaHash,
      status: ContaStatusEnum.ATIVA,
    });

    usuario.conta = conta;

    await AppDataSource.transaction(async (manager) => {
      const savedUsuario = await manager.save(Usuario, usuario);
      conta.idUsuario = savedUsuario.id;
      await manager.save(ContaUsuario, conta);
    });

    const savedConta = await this.contaRepo.findOneOrFail({ where: { email: dto.email } });

    const accessToken = generateAccessToken({ sub: savedConta.idUsuario, email: savedConta.email });
    const refreshToken = generateRefreshToken({ sub: savedConta.idUsuario, email: savedConta.email });

    return { accessToken, refreshToken };
  }

  async login(dto: LoginDto): Promise<{ accessToken: string; refreshToken: string }> {
    const conta = await this.contaRepo.findOne({ where: { email: dto.email } });

    if (!conta) {
      throw new AppError('Credenciais inválidas', 401);
    }

    if (conta.status !== ContaStatusEnum.ATIVA) {
      throw new AppError(`Conta ${conta.status.toLowerCase()}. Entre em contato com o suporte.`, 403);
    }

    const senhaValida = await bcrypt.compare(dto.senha, conta.senhaHash);
    if (!senhaValida) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const accessToken = generateAccessToken({ sub: conta.idUsuario, email: conta.email });
    const refreshToken = generateRefreshToken({ sub: conta.idUsuario, email: conta.email });

    return { accessToken, refreshToken };
  }

  async refreshToken(token: string): Promise<{ accessToken: string }> {
    const payload = verifyRefreshToken(token);

    const conta = await this.contaRepo.findOne({ where: { idUsuario: payload.sub } });
    if (!conta || conta.status !== ContaStatusEnum.ATIVA) {
      throw new AppError('Conta não encontrada ou inativa', 401);
    }

    const accessToken = generateAccessToken({ sub: conta.idUsuario, email: conta.email });
    return { accessToken };
  }

  async getMe(userId: number): Promise<Usuario> {
    const usuario = await this.usuarioRepo.findOne({
      where: { id: userId },
      relations: ['conta', 'enderecos'],
      select: {
        id: true,
        nome: true,
        sobrenome: true,
        telefone: true,
        dataNascimento: true,
        cpf: true,
        genero: true,
        criadoEm: true,
        conta: {
          id: true,
          email: true,
          status: true,
          dataCriacao: true,
        },
      },
    });

    if (!usuario) throw new AppError('Usuário não encontrado', 404);
    return usuario;
  }
}
