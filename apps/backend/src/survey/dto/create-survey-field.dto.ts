import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsArray,
} from 'class-validator';
import { FieldType } from '../../../generated/prisma/client';

export class CreateSurveyFieldDto {
  @IsNotEmpty()
  label: string;

  @IsEnum(FieldType)
  type: FieldType;

  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;

  @IsOptional()
  @IsArray()
  options?: string[];
}
