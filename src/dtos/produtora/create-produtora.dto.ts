import {
  IsEmail,
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  IsNumber,
  IsEnum,
} from 'class-validator';
import { GerenciaPapelEnum } from '../../entities/GerenciaPapel.entity';

export class CreateProdutoraDto {
  @IsString()
  @IsNotEmpty({ message: 'Razão social é obrigatória' })
  @MaxLength(200)
  razaoSocial: string;

  @IsString()
  @IsNotEmpty({ message: 'Nome fantasia é obrigatório' })
  @MaxLength(200)
  nomeFantasia: string;

  @IsEmail({}, { message: 'E-mail de contato inválido' })
  @IsNotEmpty()
  emailContato: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  site?: string;
}

export class AddMembroDto {
  @IsNumber()
  @IsNotEmpty()
  idContaUsuario: number;

  @IsEnum(GerenciaPapelEnum, { message: 'Papel inválido' })
  @IsNotEmpty()
  papel: GerenciaPapelEnum;
}
