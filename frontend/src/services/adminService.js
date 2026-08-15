import api from "./api";


export const getDashboardStats =
  async () => {

    const response =
      await api.get(
        "/admin/dashboard"
      );

    return response.data;
  };


export const getUsers =
  async () => {

    const response =
      await api.get(
        "/admin/users"
      );

    return response.data;
  };


export const blockUser =
  async (id) => {

    const response =
      await api.put(
        `/admin/users/${id}/block`
      );

    return response.data;
  };


export const unblockUser =
  async (id) => {

    const response =
      await api.put(
        `/admin/users/${id}/unblock`
      );

    return response.data;
  };


export const getAccounts =
  async () => {

    const response =
      await api.get(
        "/admin/accounts"
      );

    return response.data;
  };


export const getAdminLoans =
  async () => {

    const response =
      await api.get(
        "/admin/loans"
      );

    return response.data;
  };


export const approveLoan =
  async (id) => {

    const response =
      await api.put(
        `/admin/loans/${id}/approve`
      );

    return response.data;
  };


export const rejectLoan =
  async (id) => {

    const response =
      await api.put(
        `/admin/loans/${id}/reject`
      );

    return response.data;
  };