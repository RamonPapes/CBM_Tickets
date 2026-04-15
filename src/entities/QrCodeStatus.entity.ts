import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { QrCode } from './QrCode.entity';

export enum QrCodeStatusEnum {
  ATIVO = 'ATIVO',
  UTILIZADO = 'UTILIZADO',
  EXPIRADO = 'EXPIRADO',
  CANCELADO = 'CANCELADO',
}

@Entity('qrcode_status')
export class QrCodeStatus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'simple-enum',
    enum: QrCodeStatusEnum,
    unique: true,
  })
  status: QrCodeStatusEnum;

  @OneToMany(() => QrCode, (qrcode) => qrcode.status)
  qrcodes: QrCode[];
}
