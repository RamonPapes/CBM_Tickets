import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ContaUsuario } from './ContaUsuario.entity';
import { Produtora } from './Produtora.entity';
import { GerenciaStatus } from './GerenciaStatus.entity';
import { GerenciaPapel } from './GerenciaPapel.entity';

@Entity('gerencia')
export class Gerencia {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_conta_usuario' })
  idContaUsuario: number;

  @Column({ name: 'id_produtora' })
  idProdutora: number;

  @Column({ name: 'id_status' })
  idStatus: number;

  @Column({ name: 'id_papel' })
  idPapel: number;

  @Column({ name: 'data_entrada', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dataEntrada: Date;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => ContaUsuario, (conta) => conta.gerencias)
  @JoinColumn({ name: 'id_conta_usuario' })
  contaUsuario: ContaUsuario;

  @ManyToOne(() => Produtora, (produtora) => produtora.gerencias)
  @JoinColumn({ name: 'id_produtora' })
  produtora: Produtora;

  @ManyToOne(() => GerenciaStatus, (status) => status.gerencias)
  @JoinColumn({ name: 'id_status' })
  status: GerenciaStatus;

  @ManyToOne(() => GerenciaPapel, (papel) => papel.gerencias)
  @JoinColumn({ name: 'id_papel' })
  papel: GerenciaPapel;
}
