import { AppDataSource } from './database';
import { GerenciaStatus, GerenciaStatusEnum } from '../entities/GerenciaStatus.entity';
import { GerenciaPapel, GerenciaPapelEnum } from '../entities/GerenciaPapel.entity';
import { PagamentoStatus, PagamentoStatusEnum } from '../entities/PagamentoStatus.entity';
import { MetodoPagamento } from '../entities/MetodoPagamento.entity';
import { EventoStatus, EventoStatusEnum } from '../entities/EventoStatus.entity';
import { OfertaIngressoStatus, OfertaIngressoStatusEnum } from '../entities/OfertaIngressoStatus.entity';
import { QrCodeStatus, QrCodeStatusEnum } from '../entities/QrCodeStatus.entity';

export const seedDatabase = async (): Promise<void> => {
  console.log('🌱 Verificando dados iniciais do banco...');

  await seedGerenciaStatus();
  await seedGerenciaPapel();
  await seedPagamentoStatus();
  await seedMetodosPagamento();
  await seedEventoStatus();
  await seedOfertaIngressoStatus();
  await seedQrCodeStatus();

  console.log('✅ Seed concluído!');
};

async function seedGerenciaStatus(): Promise<void> {
  const repo = AppDataSource.getRepository(GerenciaStatus);
  for (const status of Object.values(GerenciaStatusEnum)) {
    const existe = await repo.findOne({ where: { status } });
    if (!existe) {
      await repo.save(repo.create({ status }));
    }
  }
}

async function seedGerenciaPapel(): Promise<void> {
  const repo = AppDataSource.getRepository(GerenciaPapel);
  for (const papel of Object.values(GerenciaPapelEnum)) {
    const existe = await repo.findOne({ where: { papel } });
    if (!existe) {
      await repo.save(repo.create({ papel }));
    }
  }
}

async function seedPagamentoStatus(): Promise<void> {
  const repo = AppDataSource.getRepository(PagamentoStatus);
  for (const status of Object.values(PagamentoStatusEnum)) {
    const existe = await repo.findOne({ where: { status } });
    if (!existe) {
      await repo.save(repo.create({ status }));
    }
  }
}

async function seedMetodosPagamento(): Promise<void> {
  const repo = AppDataSource.getRepository(MetodoPagamento);
  const metodos = [
    { nome: 'Cartão de Crédito', ativo: true },
    { nome: 'Cartão de Débito', ativo: true },
    { nome: 'PIX', ativo: true },
    { nome: 'Boleto Bancário', ativo: true },
  ];

  for (const metodo of metodos) {
    const existe = await repo.findOne({ where: { nome: metodo.nome } });
    if (!existe) {
      await repo.save(repo.create(metodo));
    }
  }
}

async function seedEventoStatus(): Promise<void> {
  const repo = AppDataSource.getRepository(EventoStatus);
  for (const status of Object.values(EventoStatusEnum)) {
    const existe = await repo.findOne({ where: { status } });
    if (!existe) {
      await repo.save(repo.create({ status }));
    }
  }
}

async function seedOfertaIngressoStatus(): Promise<void> {
  const repo = AppDataSource.getRepository(OfertaIngressoStatus);
  for (const status of Object.values(OfertaIngressoStatusEnum)) {
    const existe = await repo.findOne({ where: { status } });
    if (!existe) {
      await repo.save(repo.create({ status }));
    }
  }
}

async function seedQrCodeStatus(): Promise<void> {
  const repo = AppDataSource.getRepository(QrCodeStatus);
  for (const status of Object.values(QrCodeStatusEnum)) {
    const existe = await repo.findOne({ where: { status } });
    if (!existe) {
      await repo.save(repo.create({ status }));
    }
  }
}
