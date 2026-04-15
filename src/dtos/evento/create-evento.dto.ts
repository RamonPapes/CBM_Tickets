import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsDateString,
  MaxLength,
  Min,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEventoAtracaoDto {
  @IsNumber({}, { message: 'Id da atração inválido' })
  @IsNotEmpty()
  idAtracao: number;

  @IsOptional()
  @IsNumber()
  cache?: number;

  @IsDateString()
  @IsNotEmpty()
  dataHoraInicio: string;

  @IsDateString()
  @IsNotEmpty()
  dataHoraFim: string;
}

export class CreateEventoDto {
  @IsNumber({}, { message: 'Id da produtora inválido' })
  @IsNotEmpty()
  idProdutora: number;

  @IsNumber({}, { message: 'Id do local inválido' })
  @IsNotEmpty()
  idLocal: number;

  @IsString()
  @IsNotEmpty({ message: 'Nome do evento é obrigatório' })
  @MaxLength(300)
  nome: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsDateString({}, { message: 'Data/hora início inválida' })
  @IsNotEmpty()
  dataHoraInicio: string;

  @IsDateString({}, { message: 'Data/hora fim inválida' })
  @IsNotEmpty()
  dataHoraFim: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateEventoAtracaoDto)
  atracoes?: CreateEventoAtracaoDto[];
}

export class UpdateEventoDto {
  @IsOptional()
  @IsString()
  @MaxLength(300)
  nome?: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsOptional()
  @IsNumber()
  idLocal?: number;

  @IsOptional()
  @IsDateString()
  dataHoraInicio?: string;

  @IsOptional()
  @IsDateString()
  dataHoraFim?: string;

  @IsOptional()
  @IsNumber()
  idStatus?: number;
}
