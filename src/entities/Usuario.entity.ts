import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ContaUsuario } from './ContaUsuario.entity';
import { EnderecoPessoa } from './EnderecoPessoa.entity';
import { Compra } from './Compra.entity';
import { Ingresso } from './Ingresso.entity';

export enum GeneroEnum {
  MASCULINO = 'MASCULINO',
  FEMININO = 'FEMININO',
  NAO_BINARIO = 'NAO_BINARIO',
  PREFIRO_NAO_INFORMAR = 'PREFIRO_NAO_INFORMAR',
}

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ length: 100 })
  sobrenome: string;

  @Column({ length: 20, nullable: true })
  telefone: string | null;

  // Oracle usa DATE que inclui hora — type: 'date' é mapeado corretamente
  @Column({ name: 'data_nascimento', type: 'date' })
  dataNascimento: Date;

  @Column({ length: 14, unique: true })
  cpf: string;

  // Oracle não tem ENUM nativo — simple-enum usa VARCHAR2 + CHECK constraint
  @Column({
    type: 'simple-enum',
    enum: GeneroEnum,
    nullable: true,
  })
  genero: GeneroEnum | null;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @OneToOne(() => ContaUsuario, (conta) => conta.usuario, { cascade: true })
  conta: ContaUsuario;

  @OneToMany(() => EnderecoPessoa, (endereco) => endereco.usuario, { cascade: true })
  enderecos: EnderecoPessoa[];

  @OneToMany(() => Compra, (compra) => compra.usuario)
  compras: Compra[];

  @OneToMany(() => Ingresso, (ingresso) => ingresso.usuario)
  ingressos: Ingresso[];
}
