import {
  IsNotEmpty,
  IsNumber,
  IsArray,
  ValidateNested,
  ArrayMinSize,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class ItemCompraDto {
  @IsNumber()
  @IsNotEmpty()
  idOferta: number;

  @IsNumber()
  @Min(1, { message: 'Quantidade deve ser maior que zero' })
  quantidade: number;
}

export class CreateCompraDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Método de pagamento é obrigatório' })
  idMetodoPagamento: number;

  @IsArray()
  @ArrayMinSize(1, { message: 'Informe ao menos um ingresso' })
  @ValidateNested({ each: true })
  @Type(() => ItemCompraDto)
  itens: ItemCompraDto[];
}
