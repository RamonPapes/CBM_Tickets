import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { QrCode } from './QrCode.entity';

@Entity('checkin')
export class Checkin {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_qrcode' })
  idQrCode: number;

  @Column({ name: 'data_hora', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dataHora: Date;

  // Oracle: usa CLOB para textos longos (equivalente ao TEXT do PostgreSQL)
  @Column({ type: 'clob', nullable: true })
  nota: string | null;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @ManyToOne(() => QrCode, (qrcode) => qrcode.checkins)
  @JoinColumn({ name: 'id_qrcode' })
  qrcode: QrCode;
}
