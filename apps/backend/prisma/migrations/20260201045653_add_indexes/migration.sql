-- CreateIndex
CREATE INDEX "FieldOption_fieldId_idx" ON "FieldOption"("fieldId");

-- CreateIndex
CREATE INDEX "SubmissionAnswer_submissionId_idx" ON "SubmissionAnswer"("submissionId");

-- CreateIndex
CREATE INDEX "SubmissionAnswer_fieldId_idx" ON "SubmissionAnswer"("fieldId");

-- CreateIndex
CREATE INDEX "Survey_createdBy_idx" ON "Survey"("createdBy");

-- CreateIndex
CREATE INDEX "Survey_createdAt_idx" ON "Survey"("createdAt");

-- CreateIndex
CREATE INDEX "SurveyField_surveyId_idx" ON "SurveyField"("surveyId");

-- CreateIndex
CREATE INDEX "SurveySubmission_surveyId_idx" ON "SurveySubmission"("surveyId");

-- CreateIndex
CREATE INDEX "SurveySubmission_officerId_idx" ON "SurveySubmission"("officerId");

-- CreateIndex
CREATE INDEX "SurveySubmission_submittedAt_idx" ON "SurveySubmission"("submittedAt");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE INDEX "User_createdAt_idx" ON "User"("createdAt");
