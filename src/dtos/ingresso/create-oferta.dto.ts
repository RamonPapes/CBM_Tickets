import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCategoriaIngressoDto {
  @IsNumber()
  @IsNotEmpty()
  idEvento: number;

  @IsString()
  @IsNotEmpty({ message: 'Nome da categoria é obrigatório' })
  @MaxLength(200)
  nome: string;

  @IsOptional()
  @IsString()
  descricao?: string;

  @IsString()
  @IsNotEmpty({ message: 'Tipo da categoria é obrigatório' })
  @MaxLength(100)
  tipo: string;
}

export class CreateOfertaIngressoDto {
  @IsNumber()
  @IsNotEmpty()
  idCategoria: number;

  @IsNumber()
  @IsNotEmpty()
  idLote: number;

  @IsNumber()
  @Min(1, { message: 'Quantidade deve ser maior que zero' })
  quantidadeDisponivel: number;

  @IsNumber()
  @Min(0, { message: 'Valor deve ser positivo' })
  valor: number;
}
