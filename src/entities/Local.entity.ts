import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Evento } from './Evento.entity';

@Entity('local')
export class Local {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  nome: string;

  // Oracle: usa CLOB para textos longos (equivalente ao TEXT do PostgreSQL)
  @Column({ type: 'clob', nullable: true })
  descricao: string | null;

  @Column({ name: 'capacidade_local' })
  capacidadeLocal: number;

  @Column({ length: 300 })
  logradouro: string;

  @Column({ length: 10 })
  cep: string;

  @Column({ length: 20 })
  numero: string;

  @Column({ length: 100 })
  cidade: string;

  @Column({ length: 2 })
  uf: string;

  @Column({ length: 100 })
  bairro: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @OneToMany(() => Evento, (evento) => evento.local)
  eventos: Evento[];
}
