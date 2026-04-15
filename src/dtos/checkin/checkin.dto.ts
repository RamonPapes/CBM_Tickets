import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CheckinDto {
  @IsString()
  @IsNotEmpty({ message: 'Código QR é obrigatório' })
  codigo: string;

  @IsOptional()
  @IsString()
  nota?: string;
}
