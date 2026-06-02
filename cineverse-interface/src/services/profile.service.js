import api from "./api";

export const getProfile =
  async (userId) => {
    const response =
      await api.get(
        `/profile/${userId}`
      );

    return response.data;
  };

export const updateProfile =
  async (
    userId,
    data
  ) => {
    const response =
      await api.put(
        `/profile/${userId}`,
        data
      );

    return response.data;
  };

export const uploadAvatar =
  async (
    userId,
    file
  ) => {
    const formData =
      new FormData();

    formData.append(
      "avatar",
      file
    );

    const response =
      await api.post(
        `/profile/${userId}/avatar`,
        formData
      );

    return response.data;
  };