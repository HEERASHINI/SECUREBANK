import api from "./api";


export const applyLoan =
  async (data) => {

    const response =
      await api.post(
        "/loans/apply",
        data
      );

    return response.data;
  };


export const getMyLoans =
  async () => {

    const response =
      await api.get(
        "/loans"
      );

    return response.data;
  };


export const repayLoan =
  async (id, amount) => {

    const response =
      await api.post(
        `/loans/${id}/repay`,
        {
          amount
        }
      );

    return response.data;
  };