import { FieldType } from '../../../generated/prisma/client';
export declare class UpdateSurveyFieldDto {
    label?: string;
    type?: FieldType;
    isRequired?: boolean;
    options?: string[];
}
