import {
  Controller,
  Post,
  Patch,
  Delete,
  Get,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { SurveyService } from './survey.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from './../../generated/prisma/client';
import { GetUser } from '../auth/decorators/get-user.decorator';
import {
  CreateSurveyDto,
  SubmitSurveyDto,
  UpdateSurveyDto,
  CreateSurveyFieldDto,
  UpdateSurveyFieldDto,
} from './dto';
import { PaginationDto } from '../common/pagination/dto';

@Controller('surveys')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SurveyController {
  constructor(private surveyService: SurveyService) {}

  @Roles(Role.ADMIN)
  @Post('admin')
  createSurvey(
    @GetUser('userId') adminId: number,
    @Body() dto: CreateSurveyDto,
  ) {
    return this.surveyService.createSurvey(adminId, dto);
  }

  @Roles(Role.ADMIN)
  @Patch('admin/:id')
  updateSurvey(
    @Param('id') id: number,
    @GetUser('userId') adminId: number,
    @Body() dto: UpdateSurveyDto,
  ) {
    return this.surveyService.updateSurvey(Number(id), adminId, dto);
  }

  @Roles(Role.ADMIN)
  @Get('admin')
  getSurveys(@Query() pagination: PaginationDto) {
    return this.surveyService.getAllSurveys(pagination);
  }

  @Roles(Role.ADMIN)
  @Post('admin/:surveyId/fields')
  addField(
    @Param('surveyId') surveyId: number,
    @Body() dto: CreateSurveyFieldDto,
  ) {
    return this.surveyService.addField(Number(surveyId), dto);
  }

  @Roles(Role.ADMIN)
  @Patch('admin/fields/:fieldId')
  updateField(
    @Param('fieldId') fieldId: number,
    @Body() dto: UpdateSurveyFieldDto,
  ) {
    return this.surveyService.updateField(Number(fieldId), dto);
  }

  @Roles(Role.ADMIN)
  @Delete('admin/fields/:fieldId')
  deleteField(@Param('fieldId') fieldId: number) {
    return this.surveyService.deleteField(Number(fieldId));
  }

  @Roles(Role.ADMIN)
  @Get('admin/:surveyId/submissions')
  getSubmissions(
    @Param('surveyId') surveyId: number,
    @Query() pagination: PaginationDto,
  ) {
    return this.surveyService.getSurveySubmissions(
      Number(surveyId),
      pagination,
    );
  }

  @Roles(Role.OFFICER)
  @Get()
  getAvailableSurveys(@Query() pagination: PaginationDto) {
    return this.surveyService.getAvailableSurveys(pagination);
  }

  @Roles(Role.OFFICER)
  @Post(':surveyId/submit')
  submitSurvey(
    @GetUser('userId') officerId: number,
    @Param('surveyId') surveyId: number,
    @Body() dto: SubmitSurveyDto,
  ) {
    return this.surveyService.submitSurvey(officerId, Number(surveyId), dto);
  }

  @Get(':id')
  getSingleSurvey(@Param('id') id: number) {
    return this.surveyService.getSingleSurvey(Number(id));
  }
}
