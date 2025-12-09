import { IsString, IsNotEmpty, IsNumber, IsOptional, IsBoolean, IsArray, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  descricao: string;

  @IsNumber()
  @Min(0)
  preco: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  estoque?: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  imagens?: string[];

  @IsString()
  @IsNotEmpty()
  categoria: string;

  @IsBoolean()
  @IsOptional()
  ativo?: boolean;

  @IsString()
  @IsOptional()
  slug?: string;
}
