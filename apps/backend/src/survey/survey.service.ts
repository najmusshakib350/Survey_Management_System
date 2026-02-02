import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateSurveyDto,
  UpdateSurveyDto,
  CreateSurveyFieldDto,
  UpdateSurveyFieldDto,
  SubmitSurveyDto,
} from './dto';
import { PaginationDto } from '../common/pagination/dto';
import { winstonLogger } from './../logger/winston.logger';

@Injectable()
export class SurveyService {
  constructor(private prisma: PrismaService) {}

  async createSurvey(adminId: number, dto: CreateSurveyDto) {
    try {
      const survey = await this.prisma.survey.create({
        data: {
          title: dto.title,
          description: dto.description,
          createdBy: adminId,
        },
      });

      winstonLogger.info(`Survey created by AdminID ${adminId}: ${dto.title}`);
      return survey;
    } catch (error) {
      winstonLogger.error(
        `Error creating survey by AdminID ${adminId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async updateSurvey(surveyId: number, adminId: number, dto: UpdateSurveyDto) {
    try {
      const survey = await this.prisma.survey.findUnique({
        where: { id: surveyId },
      });
      if (!survey) {
        winstonLogger.warn(
          `Update failed: Survey ${surveyId} not found by AdminID ${adminId}`,
        );
        throw new NotFoundException('Survey not found');
      }
      if (survey.createdBy !== adminId) {
        winstonLogger.warn(
          `Update denied: AdminID ${adminId} tried to update survey ${surveyId}`,
        );
        throw new ForbiddenException('Access denied');
      }

      const updated = await this.prisma.survey.update({
        where: { id: surveyId },
        data: dto,
      });
      winstonLogger.info(`Survey ${surveyId} updated by AdminID ${adminId}`);
      return updated;
    } catch (error) {
      winstonLogger.error(
        `Error updating survey ${surveyId} by AdminID ${adminId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async getAllSurveys(pagination: PaginationDto) {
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

      winstonLogger.info(`Fetched all surveys, page ${page}, limit ${limit}`);

      return {
        data: surveys,
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
      };
    } catch (error) {
      winstonLogger.error(`Error fetching surveys: ${error.message}`, error);
      throw error;
    }
  }

  async addField(surveyId: number, dto: CreateSurveyFieldDto) {
    try {
      const survey = await this.prisma.survey.findUnique({
        where: { id: surveyId },
      });
      if (!survey) {
        winstonLogger.warn(`Add field failed: Survey ${surveyId} not found`);
        throw new NotFoundException('Survey not found');
      }

      const field = await this.prisma.$transaction(async (tx) => {
        return tx.surveyField.create({
          data: {
            surveyId,
            label: dto.label,
            type: dto.type,
            isRequired: dto.isRequired ?? false,
            options:
              dto.options && dto.options.length > 0
                ? { create: dto.options.map((value) => ({ value })) }
                : undefined,
          },
          include: { options: true },
        });
      });

      winstonLogger.info(`Field added to Survey ${surveyId}: ${dto.label}`);
      return field;
    } catch (error) {
      winstonLogger.error(
        `Error adding field to Survey ${surveyId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async updateField(fieldId: number, dto: UpdateSurveyFieldDto) {
    try {
      const field = await this.prisma.surveyField.findUnique({
        where: { id: fieldId },
        include: { options: true },
      });
      if (!field) {
        winstonLogger.warn(`Update field failed: Field ${fieldId} not found`);
        throw new NotFoundException('Field not found');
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
            options:
              dto.options && dto.options.length > 0
                ? { create: dto.options.map((value) => ({ value })) }
                : undefined,
          },
          include: { options: true },
        });
      });

      winstonLogger.info(`Field ${fieldId} updated`);
      return updatedField;
    } catch (error) {
      winstonLogger.error(
        `Error updating field ${fieldId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async deleteField(fieldId: number) {
    try {
      const field = await this.prisma.surveyField.findUnique({
        where: { id: fieldId },
      });
      if (!field) {
        winstonLogger.warn(`Delete field failed: Field ${fieldId} not found`);
        throw new NotFoundException('Field not found');
      }

      await this.prisma.$transaction(async (tx) => {
        await tx.fieldOption.deleteMany({ where: { fieldId } });
        await tx.submissionAnswer.deleteMany({ where: { fieldId } });
        await tx.surveyField.delete({ where: { id: fieldId } });
      });

      winstonLogger.info(`Field ${fieldId} deleted`);
      return { message: 'Field deleted successfully' };
    } catch (error) {
      winstonLogger.error(
        `Error deleting field ${fieldId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async getSurveySubmissions(surveyId: number, pagination: PaginationDto) {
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

      winstonLogger.info(
        `Fetched submissions for Survey ${surveyId}, page ${page}, limit ${limit}`,
      );
      return submissions;
    } catch (error) {
      winstonLogger.error(
        `Error fetching submissions for Survey ${surveyId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async getAvailableSurveys(pagination: PaginationDto) {
    try {
      const page = pagination.page ?? 1;
      const limit = pagination.limit ?? 10;

      const surveys = await this.prisma.survey.findMany({
        skip: (page - 1) * limit,
        take: limit,
        include: { fields: { include: { options: true } } },
        orderBy: { createdAt: 'desc' },
      });

      winstonLogger.info(
        `Fetched available surveys, page ${page}, limit ${limit}`,
      );
      return surveys;
    } catch (error) {
      winstonLogger.error(
        `Error fetching available surveys: ${error.message}`,
        error,
      );
      throw error;
    }
  }

  async submitSurvey(
    officerId: number,
    surveyId: number,
    dto: SubmitSurveyDto,
  ) {
    try {
      const survey = await this.prisma.survey.findUnique({
        where: { id: surveyId },
        include: { fields: true },
      });
      if (!survey) {
        winstonLogger.warn(`Submit failed: Survey ${surveyId} not found`);
        throw new NotFoundException('Survey not found');
      }

      for (const field of survey.fields) {
        if (field.isRequired) {
          const hasAnswer = dto.answers.some((a) => a.fieldId === field.id);
          if (!hasAnswer) {
            winstonLogger.warn(
              `Submit failed: Required field "${field.label}" missing for Officer ${officerId}`,
            );
            throw new ForbiddenException(`Field "${field.label}" is required`);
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

      winstonLogger.info(
        `Survey ${surveyId} submitted by Officer ${officerId}`,
      );
      return submission;
    } catch (error) {
      winstonLogger.error(
        `Error submitting survey ${surveyId} by Officer ${officerId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }
  async getSingleSurvey(surveyId: number) {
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
        throw new NotFoundException('Survey not found');
      }

      winstonLogger.info(`Survey ${surveyId} fetched`);

      return survey;
    } catch (error) {
      winstonLogger.error(
        `Error fetching survey ${surveyId}: ${error.message}`,
        error,
      );
      throw error;
    }
  }
}
