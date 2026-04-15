import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Gerencia } from './Gerencia.entity';

export enum GerenciaPapelEnum {
  ADMIN = 'ADMIN',
  OPERADOR = 'OPERADOR',
  FINANCEIRO = 'FINANCEIRO',
  SUPORTE = 'SUPORTE',
}

@Entity('gerencia_papel')
export class GerenciaPapel {
  @PrimaryGeneratedColumn()
  id: number;

  // Oracle não tem tipo ENUM nativo — simple-enum usa VARCHAR2 + CHECK constraint
  @Column({
    type: 'simple-enum',
    enum: GerenciaPapelEnum,
    unique: true,
  })
  papel: GerenciaPapelEnum;

  @OneToMany(() => Gerencia, (gerencia) => gerencia.papel)
  gerencias: Gerencia[];
}
