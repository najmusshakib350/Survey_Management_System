"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SurveyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const winston_logger_1 = require("./../logger/winston.logger");
let SurveyService = class SurveyService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createSurvey(adminId, dto) {
        try {
            const survey = await this.prisma.survey.create({
                data: {
                    title: dto.title,
                    description: dto.description,
                    createdBy: adminId,
                },
            });
            winston_logger_1.winstonLogger.info(`Survey created by AdminID ${adminId}: ${dto.title}`);
            return survey;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error creating survey by AdminID ${adminId}: ${error.message}`, error);
            throw error;
        }
    }
    async updateSurvey(surveyId, adminId, dto) {
        try {
            const survey = await this.prisma.survey.findUnique({
                where: { id: surveyId },
            });
            if (!survey) {
                winston_logger_1.winstonLogger.warn(`Update failed: Survey ${surveyId} not found by AdminID ${adminId}`);
                throw new common_1.NotFoundException('Survey not found');
            }
            if (survey.createdBy !== adminId) {
                winston_logger_1.winstonLogger.warn(`Update denied: AdminID ${adminId} tried to update survey ${surveyId}`);
                throw new common_1.ForbiddenException('Access denied');
            }
            const updated = await this.prisma.survey.update({
                where: { id: surveyId },
                data: dto,
            });
            winston_logger_1.winstonLogger.info(`Survey ${surveyId} updated by AdminID ${adminId}`);
            return updated;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error updating survey ${surveyId} by AdminID ${adminId}: ${error.message}`, error);
            throw error;
        }
    }
    async getAllSurveys(pagination) {
        try {
            const page = pagination.page ?? 1;
            const limit = pagination.limit ?? 10;
            const totalCount = await this.prisma.survey.count();
            const surveys = await this.prisma.survey.findMany({
                skip: (page - 1) * limit,
                take: limit,
                include: { fields: { include: { options: true } } },
                orderBy: { createdAt: 'desc' },
            });
            winston_logger_1.winstonLogger.info(`Fetched all surveys, page ${page}, limit ${limit}`);
            return {
                data: surveys,
                page,
                limit,
                totalPages: Math.ceil(totalCount / limit),
                totalCount,
            };
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error fetching surveys: ${error.message}`, error);
            throw error;
        }
    }
    async addField(surveyId, dto) {
        try {
            const survey = await this.prisma.survey.findUnique({
                where: { id: surveyId },
            });
            if (!survey) {
                winston_logger_1.winstonLogger.warn(`Add field failed: Survey ${surveyId} not found`);
                throw new common_1.NotFoundException('Survey not found');
            }
            const field = await this.prisma.$transaction(async (tx) => {
                return tx.surveyField.create({
                    data: {
                        surveyId,
                        label: dto.label,
                        type: dto.type,
                        isRequired: dto.isRequired ?? false,
                        options: dto.options && dto.options.length > 0
                            ? { create: dto.options.map((value) => ({ value })) }
                            : undefined,
                    },
                    include: { options: true },
                });
            });
            winston_logger_1.winstonLogger.info(`Field added to Survey ${surveyId}: ${dto.label}`);
            return field;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error adding field to Survey ${surveyId}: ${error.message}`, error);
            throw error;
        }
    }
    async updateField(fieldId, dto) {
        try {
            const field = await this.prisma.surveyField.findUnique({
                where: { id: fieldId },
                include: { options: true },
            });
            if (!field) {
                winston_logger_1.winstonLogger.warn(`Update field failed: Field ${fieldId} not found`);
                throw new common_1.NotFoundException('Field not found');
            }
            const updatedField = await this.prisma.$transaction(async (tx) => {
                if (dto.options) {
                    await tx.fieldOption.deleteMany({ where: { fieldId } });
                }
                return tx.surveyField.update({
                    where: { id: fieldId },
                    data: {
                        label: dto.label,
                        type: dto.type,
                        isRequired: dto.isRequired,
                        options: dto.options && dto.options.length > 0
                            ? { create: dto.options.map((value) => ({ value })) }
                            : undefined,
                    },
                    include: { options: true },
                });
            });
            winston_logger_1.winstonLogger.info(`Field ${fieldId} updated`);
            return updatedField;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error updating field ${fieldId}: ${error.message}`, error);
            throw error;
        }
    }
    async deleteField(fieldId) {
        try {
            const field = await this.prisma.surveyField.findUnique({
                where: { id: fieldId },
            });
            if (!field) {
                winston_logger_1.winstonLogger.warn(`Delete field failed: Field ${fieldId} not found`);
                throw new common_1.NotFoundException('Field not found');
            }
            await this.prisma.$transaction(async (tx) => {
                await tx.fieldOption.deleteMany({ where: { fieldId } });
                await tx.submissionAnswer.deleteMany({ where: { fieldId } });
                await tx.surveyField.delete({ where: { id: fieldId } });
            });
            winston_logger_1.winstonLogger.info(`Field ${fieldId} deleted`);
            return { message: 'Field deleted successfully' };
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error deleting field ${fieldId}: ${error.message}`, error);
            throw error;
        }
    }
    async getSurveySubmissions(surveyId, pagination) {
        try {
            const page = pagination.page ?? 1;
            const limit = pagination.limit ?? 10;
            const submissions = await this.prisma.surveySubmission.findMany({
                where: { surveyId },
                skip: (page - 1) * limit,
                take: limit,
                include: {
                    officer: { select: { id: true, name: true, email: true } },
                    answers: {
                        include: {
                            field: { select: { label: true, type: true, options: true } },
                        },
                    },
                },
                orderBy: { submittedAt: 'desc' },
            });
            winston_logger_1.winstonLogger.info(`Fetched submissions for Survey ${surveyId}, page ${page}, limit ${limit}`);
            return submissions;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error fetching submissions for Survey ${surveyId}: ${error.message}`, error);
            throw error;
        }
    }
    async getAvailableSurveys(pagination) {
        try {
            const page = pagination.page ?? 1;
            const limit = pagination.limit ?? 10;
            const surveys = await this.prisma.survey.findMany({
                skip: (page - 1) * limit,
                take: limit,
                include: { fields: { include: { options: true } } },
                orderBy: { createdAt: 'desc' },
            });
            winston_logger_1.winstonLogger.info(`Fetched available surveys, page ${page}, limit ${limit}`);
            return surveys;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error fetching available surveys: ${error.message}`, error);
            throw error;
        }
    }
    async submitSurvey(officerId, surveyId, dto) {
        try {
            const survey = await this.prisma.survey.findUnique({
                where: { id: surveyId },
                include: { fields: true },
            });
            if (!survey) {
                winston_logger_1.winstonLogger.warn(`Submit failed: Survey ${surveyId} not found`);
                throw new common_1.NotFoundException('Survey not found');
            }
            for (const field of survey.fields) {
                if (field.isRequired) {
                    const hasAnswer = dto.answers.some((a) => a.fieldId === field.id);
                    if (!hasAnswer) {
                        winston_logger_1.winstonLogger.warn(`Submit failed: Required field "${field.label}" missing for Officer ${officerId}`);
                        throw new common_1.ForbiddenException(`Field "${field.label}" is required`);
                    }
                }
            }
            const submission = await this.prisma.surveySubmission.create({
                data: {
                    surveyId,
                    officerId,
                    answers: {
                        create: dto.answers.map((a) => ({
                            fieldId: a.fieldId,
                            value: a.value,
                        })),
                    },
                },
                include: { answers: true },
            });
            winston_logger_1.winstonLogger.info(`Survey ${surveyId} submitted by Officer ${officerId}`);
            return submission;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error submitting survey ${surveyId} by Officer ${officerId}: ${error.message}`, error);
            throw error;
        }
    }
    async getSingleSurvey(surveyId) {
        try {
            const survey = await this.prisma.survey.findUnique({
                where: { id: surveyId },
                include: {
                    fields: {
                        include: { options: true },
                    },
                },
            });
            if (!survey) {
                throw new common_1.NotFoundException('Survey not found');
            }
            winston_logger_1.winstonLogger.info(`Survey ${surveyId} fetched`);
            return survey;
        }
        catch (error) {
            winston_logger_1.winstonLogger.error(`Error fetching survey ${surveyId}: ${error.message}`, error);
            throw error;
        }
    }
};
exports.SurveyService = SurveyService;
exports.SurveyService = SurveyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SurveyService);
//# sourceMappingURL=survey.service.js.map