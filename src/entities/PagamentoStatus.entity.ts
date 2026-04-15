import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Compra } from './Compra.entity';

export enum PagamentoStatusEnum {
  PENDENTE = 'PENDENTE',
  APROVADO = 'APROVADO',
  RECUSADO = 'RECUSADO',
  CANCELADO = 'CANCELADO',
  REEMBOLSADO = 'REEMBOLSADO',
}

@Entity('pagamento_status')
export class PagamentoStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'simple-enum',
    enum: PagamentoStatusEnum,
    unique: true,
  })
  status: PagamentoStatusEnum;

  @OneToMany(() => Compra, (compra) => compra.statusPagamento)
  compras: Compra[];
}
