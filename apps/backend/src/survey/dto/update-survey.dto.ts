import { IsOptional } from 'class-validator';

export class UpdateSurveyDto {
  @IsOptional()
  title?: string;

  @IsOptional()
  description?: string;
}
