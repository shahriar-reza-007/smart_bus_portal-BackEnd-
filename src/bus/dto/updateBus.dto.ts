import { IsOptional, IsString, IsNumber, IsIn } from 'class-validator';

export class UpdateBusDto {
  @IsOptional()
  @IsString()
  numberPlate?: string;

  @IsOptional()
  @IsNumber()
  capacity?: number;

  @IsOptional()
  @IsString()
  model?: string;

  @IsOptional()
  @IsIn(['active', 'maintenance', 'inactive'])
  status?: string;
}