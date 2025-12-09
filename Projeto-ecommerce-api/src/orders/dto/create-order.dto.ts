import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  enderecoEntrega: string;

  @IsString()
  @IsOptional()
  observacoes?: string;
}
