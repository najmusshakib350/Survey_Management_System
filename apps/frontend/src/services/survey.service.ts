import api from "./api";
import { SurveyRequest, SurveyResponse } from "./../types/survey.types";
export const createSurvey = async (
  data: SurveyRequest,
  token: string,
): Promise<SurveyResponse> => {
  try {
    const res = await api.post<SurveyResponse>(`/surveys/admin`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const getSurveys = async (
  token: string,
  page: number = 1,
  limit: number = 10,
): Promise<{
  data: SurveyResponse[];
  page: number;
  totalPages: number;
  totalCount: number;
}> => {
  const res = await api.get(`/surveys/admin?page=${page}&limit=${limit}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};

export const getSurveyById = async (
  surveyId: string,
  token: string,
): Promise<SurveyResponse> => {
  const res = await api.get<SurveyResponse>(`/surveys/${surveyId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const updateSurvey = async (
  surveyId: number,
  data: SurveyRequest,
  token: string,
): Promise<SurveyResponse> => {
  const res = await api.patch<SurveyResponse>(
    `/surveys/admin/${surveyId}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    },
  );
  return res.data;
};
