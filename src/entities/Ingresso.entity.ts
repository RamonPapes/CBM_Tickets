import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Compra } from './Compra.entity';
import { OfertaIngresso } from './OfertaIngresso.entity';
import { Usuario } from './Usuario.entity';
import { QrCode } from './QrCode.entity';

@Entity('ingresso')
export class Ingresso {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_compra' })
  idCompra: number;

  @Column({ name: 'id_oferta' })
  idOferta: number;

  @Column({ name: 'id_usuario' })
  idUsuario: number;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @ManyToOne(() => Compra, (compra) => compra.ingressos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_compra' })
  compra: Compra;

  @ManyToOne(() => OfertaIngresso, (oferta) => oferta.ingressos)
  @JoinColumn({ name: 'id_oferta' })
  oferta: OfertaIngresso;

  @ManyToOne(() => Usuario, (usuario) => usuario.ingressos)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @OneToOne(() => QrCode, (qrcode) => qrcode.ingresso, { cascade: true })
  qrcode: QrCode;
}
