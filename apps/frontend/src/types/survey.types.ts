export interface SurveyRequest {
  title: string;
  description?: string;
}

export interface SurveyFieldOption {
  id: number;
  value: string;
}

export interface SurveyField {
  id: number;
  surveyId: number;
  label: string;
  type: string;
  isRequired: boolean;
  createdAt: string;
  updatedAt: string;
  options?: SurveyFieldOption[];
}

export interface SurveyResponse {
  id: number;
  title: string;
  description?: string;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
  fields?: SurveyField[];
}
