import { IsString, IsIn } from 'class-validator';

export class UpdateOrderStatusDto {
  @IsString()
  @IsIn(['pendente', 'processando', 'enviado', 'entregue', 'cancelado'])
  status: string;
}
