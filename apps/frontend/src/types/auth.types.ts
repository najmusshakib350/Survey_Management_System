export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface SignUpResponse {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface SignInResponse {
  access_token: string;
}
