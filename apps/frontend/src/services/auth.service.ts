import { SignUpRequest, SignUpResponse } from "./../types/auth.types";
import api from "./api";

export const signUp = async (data: SignUpRequest): Promise<SignUpResponse> => {
  try {
    const res = await api.post<SignUpResponse>(`/auth/signup`, data, {
      headers: { "Content-Type": "application/json" },
    });

    return res.data;
  } catch (error: any) {
    throw error;
  }
};
