import app from './app';
import { initializeDatabase } from './config/database';
import { seedDatabase } from './config/seed';

const PORT = Number(process.env.PORT) || 3000;

const bootstrap = async (): Promise<void> => {
  await initializeDatabase();
  await seedDatabase();

  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║          CBM Tickets Backend           ║
║     Servidor rodando na porta ${PORT}     ║
╚════════════════════════════════════════╝
    `);
    console.log(`🚀 API disponível em: http://localhost:${PORT}/api`);
    console.log(`❤️  Health check:     http://localhost:${PORT}/health`);
  });
};

bootstrap().catch((err) => {
  console.error('Falha ao inicializar o servidor:', err);
  process.exit(1);
});
