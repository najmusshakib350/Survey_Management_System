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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SurveyController = void 0;
const common_1 = require("@nestjs/common");
const survey_service_1 = require("./survey.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const client_1 = require("./../../generated/prisma/client");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
const dto_1 = require("./dto");
const dto_2 = require("../common/pagination/dto");
let SurveyController = class SurveyController {
    surveyService;
    constructor(surveyService) {
        this.surveyService = surveyService;
    }
    createSurvey(adminId, dto) {
        return this.surveyService.createSurvey(adminId, dto);
    }
    updateSurvey(id, adminId, dto) {
        return this.surveyService.updateSurvey(Number(id), adminId, dto);
    }
    getSurveys(pagination) {
        return this.surveyService.getAllSurveys(pagination);
    }
    addField(surveyId, dto) {
        return this.surveyService.addField(Number(surveyId), dto);
    }
    updateField(fieldId, dto) {
        return this.surveyService.updateField(Number(fieldId), dto);
    }
    deleteField(fieldId) {
        return this.surveyService.deleteField(Number(fieldId));
    }
    getSubmissions(surveyId, pagination) {
        return this.surveyService.getSurveySubmissions(Number(surveyId), pagination);
    }
    getAvailableSurveys(pagination) {
        return this.surveyService.getAvailableSurveys(pagination);
    }
    submitSurvey(officerId, surveyId, dto) {
        return this.surveyService.submitSurvey(officerId, Number(surveyId), dto);
    }
    getSingleSurvey(id) {
        return this.surveyService.getSingleSurvey(Number(id));
    }
};
exports.SurveyController = SurveyController;
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Post)('admin'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_1.CreateSurveyDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "createSurvey", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Patch)('admin/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_user_decorator_1.GetUser)('userId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.UpdateSurveyDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "updateSurvey", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Get)('admin'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_2.PaginationDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "getSurveys", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Post)('admin/:surveyId/fields'),
    __param(0, (0, common_1.Param)('surveyId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_1.CreateSurveyFieldDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "addField", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Patch)('admin/fields/:fieldId'),
    __param(0, (0, common_1.Param)('fieldId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_1.UpdateSurveyFieldDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "updateField", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Delete)('admin/fields/:fieldId'),
    __param(0, (0, common_1.Param)('fieldId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "deleteField", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.ADMIN),
    (0, common_1.Get)('admin/:surveyId/submissions'),
    __param(0, (0, common_1.Param)('surveyId')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, dto_2.PaginationDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "getSubmissions", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.OFFICER),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_2.PaginationDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "getAvailableSurveys", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.Role.OFFICER),
    (0, common_1.Post)(':surveyId/submit'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __param(1, (0, common_1.Param)('surveyId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, dto_1.SubmitSurveyDto]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "submitSurvey", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], SurveyController.prototype, "getSingleSurvey", null);
exports.SurveyController = SurveyController = __decorate([
    (0, common_1.Controller)('surveys'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [survey_service_1.SurveyService])
], SurveyController);
//# sourceMappingURL=survey.controller.js.map