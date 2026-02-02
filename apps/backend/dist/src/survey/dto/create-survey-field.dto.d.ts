import { FieldType } from '../../../generated/prisma/client';
export declare class CreateSurveyFieldDto {
    label: string;
    type: FieldType;
    isRequired?: boolean;
    options?: string[];
}
