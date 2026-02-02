import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class SubmitAnswerDto {
  @IsNumber()
  fieldId: number;

  @IsNotEmpty()
  @IsString()
  value: string;
}
