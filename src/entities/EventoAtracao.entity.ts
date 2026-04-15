import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Evento } from './Evento.entity';
import { Atracao } from './Atracao.entity';

@Entity('evento_atracao')
export class EventoAtracao {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_evento' })
  idEvento: number;

  @Column({ name: 'id_atracao' })
  idAtracao: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
  cache: number | null;

  @Column({ name: 'data_hora_inicio', type: 'timestamp' })
  dataHoraInicio: Date;

  @Column({ name: 'data_hora_fim', type: 'timestamp' })
  dataHoraFim: Date;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => Evento, (evento) => evento.eventoAtracoes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_evento' })
  evento: Evento;

  @ManyToOne(() => Atracao, (atracao) => atracao.eventoAtracoes)
  @JoinColumn({ name: 'id_atracao' })
  atracao: Atracao;
}
