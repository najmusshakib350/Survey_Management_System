"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.3.0",
    "engineVersion": "9d6ad21cbbceab97458517b147a6a09ff43aa735",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider     = \"prisma-client\"\n  output       = \"../generated/prisma\"\n  moduleFormat = \"cjs\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nenum Role {\n  ADMIN\n  OFFICER\n}\n\nmodel User {\n  id          Int                @id @default(autoincrement())\n  name        String\n  email       String             @unique\n  password    String\n  role        Role               @default(OFFICER)\n  surveys     Survey[]           @relation(\"AdminSurveys\")\n  submissions SurveySubmission[] @relation(\"OfficerSubmissions\")\n  createdAt   DateTime           @default(now())\n  updatedAt   DateTime           @updatedAt\n\n  @@index([role])\n  @@index([createdAt])\n}\n\nmodel Survey {\n  id          Int                @id @default(autoincrement())\n  title       String\n  description String?\n  createdBy   Int\n  admin       User               @relation(\"AdminSurveys\", fields: [createdBy], references: [id])\n  fields      SurveyField[]\n  submissions SurveySubmission[]\n  createdAt   DateTime           @default(now())\n  updatedAt   DateTime           @updatedAt\n\n  @@index([createdBy])\n  @@index([createdAt])\n}\n\nenum FieldType {\n  TEXT\n  CHECKBOX\n  RADIO\n  SELECT\n}\n\nmodel SurveyField {\n  id         Int                @id @default(autoincrement())\n  surveyId   Int\n  label      String\n  type       FieldType\n  isRequired Boolean            @default(false)\n  survey     Survey             @relation(fields: [surveyId], references: [id])\n  options    FieldOption[]\n  answers    SubmissionAnswer[]\n  createdAt  DateTime           @default(now())\n  updatedAt  DateTime           @updatedAt\n\n  @@index([surveyId])\n}\n\nmodel FieldOption {\n  id      Int         @id @default(autoincrement())\n  fieldId Int\n  value   String\n  field   SurveyField @relation(fields: [fieldId], references: [id])\n\n  @@index([fieldId])\n}\n\nmodel SurveySubmission {\n  id          Int                @id @default(autoincrement())\n  surveyId    Int\n  officerId   Int\n  survey      Survey             @relation(fields: [surveyId], references: [id])\n  officer     User               @relation(\"OfficerSubmissions\", fields: [officerId], references: [id])\n  answers     SubmissionAnswer[]\n  submittedAt DateTime           @default(now())\n\n  @@index([surveyId])\n  @@index([officerId])\n  @@index([submittedAt])\n}\n\nmodel SubmissionAnswer {\n  id           Int              @id @default(autoincrement())\n  submissionId Int\n  fieldId      Int\n  value        String\n  submission   SurveySubmission @relation(fields: [submissionId], references: [id])\n  field        SurveyField      @relation(fields: [fieldId], references: [id])\n\n  @@index([submissionId])\n  @@index([fieldId])\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"password\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"role\",\"kind\":\"enum\",\"type\":\"Role\"},{\"name\":\"surveys\",\"kind\":\"object\",\"type\":\"Survey\",\"relationName\":\"AdminSurveys\"},{\"name\":\"submissions\",\"kind\":\"object\",\"type\":\"SurveySubmission\",\"relationName\":\"OfficerSubmissions\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"Survey\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdBy\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"admin\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"AdminSurveys\"},{\"name\":\"fields\",\"kind\":\"object\",\"type\":\"SurveyField\",\"relationName\":\"SurveyToSurveyField\"},{\"name\":\"submissions\",\"kind\":\"object\",\"type\":\"SurveySubmission\",\"relationName\":\"SurveyToSurveySubmission\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"SurveyField\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"surveyId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"label\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"type\",\"kind\":\"enum\",\"type\":\"FieldType\"},{\"name\":\"isRequired\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"survey\",\"kind\":\"object\",\"type\":\"Survey\",\"relationName\":\"SurveyToSurveyField\"},{\"name\":\"options\",\"kind\":\"object\",\"type\":\"FieldOption\",\"relationName\":\"FieldOptionToSurveyField\"},{\"name\":\"answers\",\"kind\":\"object\",\"type\":\"SubmissionAnswer\",\"relationName\":\"SubmissionAnswerToSurveyField\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"FieldOption\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"fieldId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"value\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"field\",\"kind\":\"object\",\"type\":\"SurveyField\",\"relationName\":\"FieldOptionToSurveyField\"}],\"dbName\":null},\"SurveySubmission\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"surveyId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"officerId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"survey\",\"kind\":\"object\",\"type\":\"Survey\",\"relationName\":\"SurveyToSurveySubmission\"},{\"name\":\"officer\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"OfficerSubmissions\"},{\"name\":\"answers\",\"kind\":\"object\",\"type\":\"SubmissionAnswer\",\"relationName\":\"SubmissionAnswerToSurveySubmission\"},{\"name\":\"submittedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null},\"SubmissionAnswer\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"submissionId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"fieldId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"value\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"submission\",\"kind\":\"object\",\"type\":\"SurveySubmission\",\"relationName\":\"SubmissionAnswerToSurveySubmission\"},{\"name\":\"field\",\"kind\":\"object\",\"type\":\"SurveyField\",\"relationName\":\"SubmissionAnswerToSurveyField\"}],\"dbName\":null}},\"enums\":{},\"types\":{}}");
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map