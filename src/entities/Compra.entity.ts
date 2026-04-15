import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Usuario } from './Usuario.entity';
import { PagamentoStatus } from './PagamentoStatus.entity';
import { MetodoPagamento } from './MetodoPagamento.entity';
import { Ingresso } from './Ingresso.entity';

@Entity('compra')
export class Compra {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_usuario' })
  idUsuario: number;

  @Column({ name: 'id_status_pagamento' })
  idStatusPagamento: number;

  @Column({ name: 'id_metodo_pagamento' })
  idMetodoPagamento: number;

  @Column({ name: 'data_hora', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dataHora: Date;

  @Column({ name: 'valor_total', type: 'decimal', precision: 12, scale: 2 })
  valorTotal: number;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.compras)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @ManyToOne(() => PagamentoStatus, (status) => status.compras)
  @JoinColumn({ name: 'id_status_pagamento' })
  statusPagamento: PagamentoStatus;

  @ManyToOne(() => MetodoPagamento, (metodo) => metodo.compras)
  @JoinColumn({ name: 'id_metodo_pagamento' })
  metodoPagamento: MetodoPagamento;

  @OneToMany(() => Ingresso, (ingresso) => ingresso.compra, { cascade: true })
  ingressos: Ingresso[];
}
