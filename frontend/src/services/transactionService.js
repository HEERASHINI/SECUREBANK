import api from "./api";


export const getTransactions =
  async () => {

    const response =
      await api.get(
        "/transactions"
      );

    return response.data;
  };


export const transferMoney =
  async (data) => {

    const response =
      await api.post(
        "/transactions/transfer",
        data
      );

    return response.data;
  };


export const depositMoney =
  async (amount) => {

    const response =
      await api.post(
        "/transactions/deposit",
        {
          amount
        }
      );

    return response.data;
  };


export const withdrawMoney =
  async (amount) => {

    const response =
      await api.post(
        "/transactions/withdraw",
        {
          amount
        }
      );

    return response.data;
  };