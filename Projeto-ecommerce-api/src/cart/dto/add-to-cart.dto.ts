import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class AddToCartDto {
  @IsString()
  @IsNotEmpty()
  produtoId: string;

  @IsNumber()
  @Min(1)
  quantidade: number;
}
