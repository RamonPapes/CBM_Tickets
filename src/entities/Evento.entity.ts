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
import { Produtora } from './Produtora.entity';
import { Local } from './Local.entity';
import { EventoStatus } from './EventoStatus.entity';
import { EventoAtracao } from './EventoAtracao.entity';
import { CategoriaIngresso } from './CategoriaIngresso.entity';

@Entity('evento')
export class Evento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_produtora' })
  idProdutora: number;

  @Column({ name: 'id_local' })
  idLocal: number;

  @Column({ name: 'id_status' })
  idStatus: number;

  @Column({ length: 300 })
  nome: string;

  // Oracle: usa CLOB para textos longos (equivalente ao TEXT do PostgreSQL)
  @Column({ type: 'clob', nullable: true })
  descricao: string | null;

  @Column({ name: 'data_hora_inicio', type: 'timestamp' })
  dataHoraInicio: Date;

  @Column({ name: 'data_hora_fim', type: 'timestamp' })
  dataHoraFim: Date;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => Produtora, (produtora) => produtora.eventos)
  @JoinColumn({ name: 'id_produtora' })
  produtora: Produtora;

  @ManyToOne(() => Local, (local) => local.eventos)
  @JoinColumn({ name: 'id_local' })
  local: Local;

  @ManyToOne(() => EventoStatus, (status) => status.eventos)
  @JoinColumn({ name: 'id_status' })
  status: EventoStatus;

  @OneToMany(() => EventoAtracao, (eventoAtracao) => eventoAtracao.evento, { cascade: true })
  eventoAtracoes: EventoAtracao[];

  @OneToMany(() => CategoriaIngresso, (categoria) => categoria.evento, { cascade: true })
  categorias: CategoriaIngresso[];
}
