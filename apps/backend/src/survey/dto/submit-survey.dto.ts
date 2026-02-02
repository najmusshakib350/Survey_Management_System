import { IsArray, ArrayNotEmpty } from 'class-validator';
import { SubmitAnswerDto } from './submit-answer.dto';

export class SubmitSurveyDto {
  @IsArray()
  @ArrayNotEmpty()
  answers: SubmitAnswerDto[];
}
