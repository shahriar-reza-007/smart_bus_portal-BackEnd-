import { IsNotEmpty, IsString, IsNumber, IsIn } from 'class-validator';

export class CreateBusDto {
  @IsNotEmpty()
  @IsString()
  numberPlate: string;

  @IsNotEmpty()
  @IsNumber()
  capacity: number;

  @IsNotEmpty()
  @IsString()
  model: string;

  @IsIn(['active', 'maintenance', 'inactive'])
  status: string;
}