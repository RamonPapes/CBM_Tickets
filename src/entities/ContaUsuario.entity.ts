import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Usuario } from './Usuario.entity';
import { Gerencia } from './Gerencia.entity';

export enum ContaStatusEnum {
  ATIVA = 'ATIVA',
  INATIVA = 'INATIVA',
  SUSPENSA = 'SUSPENSA',
  PENDENTE_VERIFICACAO = 'PENDENTE_VERIFICACAO',
}

@Entity('conta_usuario')
export class ContaUsuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'id_usuario', unique: true })
  idUsuario: number;

  @Column({ length: 255, unique: true })
  email: string;

  @Column({ name: 'senha_hash', length: 255 })
  senhaHash: string;

  // Oracle não tem ENUM nativo — simple-enum usa VARCHAR2 + CHECK constraint
  @Column({
    type: 'simple-enum',
    enum: ContaStatusEnum,
    default: ContaStatusEnum.PENDENTE_VERIFICACAO,
  })
  status: ContaStatusEnum;

  @CreateDateColumn({ name: 'data_criacao' })
  dataCriacao: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @OneToOne(() => Usuario, (usuario) => usuario.conta)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;

  @OneToMany(() => Gerencia, (gerencia) => gerencia.contaUsuario)
  gerencias: Gerencia[];
}
