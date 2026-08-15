import api from "./api";


export const createCard =
  async () => {

    const response =
      await api.post(
        "/cards"
      );

    return response.data;
  };


export const getMyCards =
  async () => {

    const response =
      await api.get(
        "/cards"
      );

    return response.data;
  };


export const blockCard =
  async (id) => {

    const response =
      await api.put(
        `/cards/${id}/block`
      );

    return response.data;
  };


export const unblockCard =
  async (id) => {

    const response =
      await api.put(
        `/cards/${id}/unblock`
      );

    return response.data;
  };