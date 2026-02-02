import { PrismaService } from '../prisma/prisma.service';
import { CreateSurveyDto, UpdateSurveyDto, CreateSurveyFieldDto, UpdateSurveyFieldDto, SubmitSurveyDto } from './dto';
import { PaginationDto } from '../common/pagination/dto';
export declare class SurveyService {
    private prisma;
    constructor(prisma: PrismaService);
    createSurvey(adminId: number, dto: CreateSurveyDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        createdBy: number;
    }>;
    updateSurvey(surveyId: number, adminId: number, dto: UpdateSurveyDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        createdBy: number;
    }>;
    getAllSurveys(pagination: PaginationDto): Promise<{
        data: ({
            fields: ({
                options: {
                    id: number;
                    fieldId: number;
                    value: string;
                }[];
            } & {
                id: number;
                createdAt: Date;
                updatedAt: Date;
                surveyId: number;
                label: string;
                type: import("../../generated/prisma/enums").FieldType;
                isRequired: boolean;
            })[];
        } & {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string | null;
            createdBy: number;
        })[];
        page: number;
        limit: number;
        totalPages: number;
        totalCount: number;
    }>;
    addField(surveyId: number, dto: CreateSurveyFieldDto): Promise<{
        options: {
            id: number;
            fieldId: number;
            value: string;
        }[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        surveyId: number;
        label: string;
        type: import("../../generated/prisma/enums").FieldType;
        isRequired: boolean;
    }>;
    updateField(fieldId: number, dto: UpdateSurveyFieldDto): Promise<{
        options: {
            id: number;
            fieldId: number;
            value: string;
        }[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        surveyId: number;
        label: string;
        type: import("../../generated/prisma/enums").FieldType;
        isRequired: boolean;
    }>;
    deleteField(fieldId: number): Promise<{
        message: string;
    }>;
    getSurveySubmissions(surveyId: number, pagination: PaginationDto): Promise<({
        answers: ({
            field: {
                label: string;
                type: import("../../generated/prisma/enums").FieldType;
                options: {
                    id: number;
                    fieldId: number;
                    value: string;
                }[];
            };
        } & {
            id: number;
            fieldId: number;
            value: string;
            submissionId: number;
        })[];
        officer: {
            id: number;
            name: string;
            email: string;
        };
    } & {
        id: number;
        surveyId: number;
        officerId: number;
        submittedAt: Date;
    })[]>;
    getAvailableSurveys(pagination: PaginationDto): Promise<({
        fields: ({
            options: {
                id: number;
                fieldId: number;
                value: string;
            }[];
        } & {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            surveyId: number;
            label: string;
            type: import("../../generated/prisma/enums").FieldType;
            isRequired: boolean;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        createdBy: number;
    })[]>;
    submitSurvey(officerId: number, surveyId: number, dto: SubmitSurveyDto): Promise<{
        answers: {
            id: number;
            fieldId: number;
            value: string;
            submissionId: number;
        }[];
    } & {
        id: number;
        surveyId: number;
        officerId: number;
        submittedAt: Date;
    }>;
    getSingleSurvey(surveyId: number): Promise<{
        fields: ({
            options: {
                id: number;
                fieldId: number;
                value: string;
            }[];
        } & {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            surveyId: number;
            label: string;
            type: import("../../generated/prisma/enums").FieldType;
            isRequired: boolean;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        createdBy: number;
    }>;
}
