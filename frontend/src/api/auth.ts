import api from "./axios";

export interface RegisterData {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  password: string;
  password_confirm: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  role: "MEMBER" | "GROUP_LEADER" | "ADMIN";
}

export interface LoginResponse {
  message: string;
  access: string;
  refresh: string;
  user: User;
}

export const registerUser = async (data: RegisterData) => {
  const response = await api.post("/auth/register/", data);

  return response.data;
};

export const loginUser = async (
  data: LoginData
): Promise<LoginResponse> => {
  const response = await api.post("/auth/login/", data);

  return response.data;
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get("/auth/me/");

  return response.data;
};

export const logoutUser = async (refresh: string) => {
  const response = await api.post("/auth/logout/", {
    refresh,
  });

  return response.data;
};

export const refreshAccessToken = async (refresh: string) => {
  const response = await api.post("/auth/token/refresh/", {
    refresh,
  });

  return response.data;
};