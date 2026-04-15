import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Ingresso } from './Ingresso.entity';
import { QrCodeStatus } from './QrCodeStatus.entity';
import { Checkin } from './Checkin.entity';

@Entity('qrcode')
export class QrCode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_ingresso', unique: true })
  idIngresso: number;

  @Column({ name: 'id_status' })
  idStatus: number;

  @Column({ length: 500, unique: true })
  codigo: string;

  @Column({ name: 'data_hora_inicio', type: 'timestamp' })
  dataHoraInicio: Date;

  @Column({ name: 'data_hora_fim', type: 'timestamp' })
  dataHoraFim: Date;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @OneToOne(() => Ingresso, (ingresso) => ingresso.qrcode, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_ingresso' })
  ingresso: Ingresso;

  @ManyToOne(() => QrCodeStatus, (status) => status.qrcodes)
  @JoinColumn({ name: 'id_status' })
  status: QrCodeStatus;

  @OneToMany(() => Checkin, (checkin) => checkin.qrcode)
  checkins: Checkin[];
}
