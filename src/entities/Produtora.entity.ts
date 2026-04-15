import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Gerencia } from './Gerencia.entity';
import { Evento } from './Evento.entity';

@Entity('produtora')
export class Produtora {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'razao_social', length: 200 })
  razaoSocial: string;

  @Column({ name: 'nome_fantasia', length: 200 })
  nomeFantasia: string;

  @Column({ name: 'email_contato', length: 255, unique: true })
  emailContato: string;

  @Column({ length: 255, nullable: true })
  site: string | null;

  @CreateDateColumn({ name: 'criado_em' })
  criadoEm: Date;

  @UpdateDateColumn({ name: 'atualizado_em' })
  atualizadoEm: Date;

  @OneToMany(() => Gerencia, (gerencia) => gerencia.produtora)
  gerencias: Gerencia[];

  @OneToMany(() => Evento, (evento) => evento.produtora)
  eventos: Evento[];
}
