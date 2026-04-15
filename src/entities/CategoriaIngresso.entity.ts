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
import { Evento } from './Evento.entity';
import { OfertaIngresso } from './OfertaIngresso.entity';

@Entity('categoria_ingresso')
export class CategoriaIngresso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_evento' })
  idEvento: number;

  @Column({ length: 200 })
  nome: string;

  // Oracle: usa CLOB para textos longos (equivalente ao TEXT do PostgreSQL)
  @Column({ type: 'clob', nullable: true })
  descricao: string | null;

  @Column({ length: 100 })
  tipo: string;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => Evento, (evento) => evento.categorias, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_evento' })
  evento: Evento;

  @OneToMany(() => OfertaIngresso, (oferta) => oferta.categoria, { cascade: true })
  ofertas: OfertaIngresso[];
}
