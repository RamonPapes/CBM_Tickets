import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Compra } from './Compra.entity';

@Entity('metodo_pagamento')
export class MetodoPagamento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ default: true })
  ativo: boolean;

  @OneToMany(() => Compra, (compra) => compra.metodoPagamento)
  compras: Compra[];
}
