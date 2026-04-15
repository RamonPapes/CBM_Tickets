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
import { CategoriaIngresso } from './CategoriaIngresso.entity';
import { Lote } from './Lote.entity';
import { OfertaIngressoStatus } from './OfertaIngressoStatus.entity';
import { Ingresso } from './Ingresso.entity';

@Entity('oferta_ingresso')
export class OfertaIngresso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_categoria' })
  idCategoria: number;

  @Column({ name: 'id_lote' })
  idLote: number;

  @Column({ name: 'id_status' })
  idStatus: number;

  @Column({ name: 'quantidade_disponivel' })
  quantidadeDisponivel: number;

  @Column({ name: 'quantidade_vendida', default: 0 })
  quantidadeVendida: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  valor: number;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => CategoriaIngresso, (categoria) => categoria.ofertas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_categoria' })
  categoria: CategoriaIngresso;

  @ManyToOne(() => Lote, (lote) => lote.ofertas)
  @JoinColumn({ name: 'id_lote' })
  lote: Lote;

  @ManyToOne(() => OfertaIngressoStatus, (status) => status.ofertas)
  @JoinColumn({ name: 'id_status' })
  status: OfertaIngressoStatus;

  @OneToMany(() => Ingresso, (ingresso) => ingresso.oferta)
  ingressos: Ingresso[];
}
