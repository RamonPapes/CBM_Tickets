import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Oracle XE via Docker — usa oracledb v6+ em modo "thin"
 * (sem necessidade de Oracle Instant Client instalado)
 *
 * Conexão aponta para o PDB plugável XEPDB1 via serviceName.
 * O CDB raiz (SID=XE) não é usado pela aplicação.
 */
export const AppDataSource = new DataSource({
  type: 'oracle',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 1521,
  username: process.env.DB_USERNAME || 'CBM_TICKETS',
  password: process.env.DB_PASSWORD || 'CbmTickets#App2024',
  serviceName: process.env.DB_SERVICE_NAME || 'XEPDB1',

  // Em desenvolvimento, o TypeORM sincroniza o schema automaticamente.
  // Em produção, use migrations para controlar as alterações.
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],

  entities: [__dirname + '/../entities/**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../migrations/**/*{.ts,.js}'],

  extra: {
    // oracledb v6+ — força o modo thin (puro JS, sem Oracle Client)
    // Remova esta opção caso queira usar thick mode com Instant Client
    thickMode: false,
  },
});

export const initializeDatabase = async (): Promise<void> => {
  try {
    await AppDataSource.initialize();
    console.log('✅ Oracle XE conectado com sucesso (thin mode)');
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 1521}`);
    console.log(`   Schema: ${process.env.DB_USERNAME || 'CBM_TICKETS'} @ ${process.env.DB_SERVICE_NAME || 'XEPDB1'}`);
  } catch (error) {
    console.error('❌ Erro ao conectar ao Oracle XE:', error);
    process.exit(1);
  }
};
