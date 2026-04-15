import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { EventoAtracao } from './EventoAtracao.entity';

@Entity('atracao')
export class Atracao {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  nome: string;

  @Column({ length: 100 })
  tipo: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @OneToMany(() => EventoAtracao, (eventoAtracao) => eventoAtracao.atracao)
  eventoAtracoes: EventoAtracao[];
}
