import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { OfertaIngresso } from './OfertaIngresso.entity';

export enum OfertaIngressoStatusEnum {
  ATIVA = 'ATIVA',
  ESGOTADA = 'ESGOTADA',
  ENCERRADA = 'ENCERRADA',
  SUSPENSA = 'SUSPENSA',
}

@Entity('oferta_ingresso_status')
export class OfertaIngressoStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'simple-enum',
    enum: OfertaIngressoStatusEnum,
    unique: true,
  })
  status: OfertaIngressoStatusEnum;

  @OneToMany(() => OfertaIngresso, (oferta) => oferta.status)
  ofertas: OfertaIngresso[];
}
