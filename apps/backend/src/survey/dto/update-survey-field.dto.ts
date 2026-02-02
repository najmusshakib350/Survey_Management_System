import { IsBoolean, IsEnum, IsOptional, IsArray } from 'class-validator';
import { FieldType } from '../../../generated/prisma/client';

export class UpdateSurveyFieldDto {
  @IsOptional()
  label?: string;

  @IsOptional()
  @IsEnum(FieldType)
  type?: FieldType;

  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;

  @IsOptional()
  @IsArray()
  options?: string[];
}
