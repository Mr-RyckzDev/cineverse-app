import api from "./api";

export const login = async (data) => {
  const response = await api.post(
    "/users/login",
    data
  );

  return response.data;
};