import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Evento } from './Evento.entity';

export enum EventoStatusEnum {
  RASCUNHO = 'RASCUNHO',
  PUBLICADO = 'PUBLICADO',
  CANCELADO = 'CANCELADO',
  ENCERRADO = 'ENCERRADO',
  SUSPENSO = 'SUSPENSO',
}

@Entity('evento_status')
export class EventoStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'simple-enum',
    enum: EventoStatusEnum,
    unique: true,
  })
  status: EventoStatusEnum;

  @OneToMany(() => Evento, (evento) => evento.status)
  eventos: Evento[];
}
