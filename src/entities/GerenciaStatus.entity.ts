import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Gerencia } from './Gerencia.entity';

export enum GerenciaStatusEnum {
  ATIVO = 'ATIVO',
  INATIVO = 'INATIVO',
  SUSPENSO = 'SUSPENSO',
}

@Entity('gerencia_status')
export class GerenciaStatus {
  @PrimaryGeneratedColumn()
  id: number;

  // Oracle não tem tipo ENUM nativo — simple-enum usa VARCHAR2 + CHECK constraint
  @Column({
    type: 'simple-enum',
    enum: GerenciaStatusEnum,
    unique: true,
  })
  status: GerenciaStatusEnum;

  @OneToMany(() => Gerencia, (gerencia) => gerencia.status)
  gerencias: Gerencia[];
}
