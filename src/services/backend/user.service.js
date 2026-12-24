import { api } from "../../utils/axios/ApiReq";

const fetchWorkspaces = async () => {
  const response = await api.get("/workspace");
  return response.data;
}

const fetchAWorkspace = async (id) => {
  const response = await api.get(`/workspace/${id}`);
  return response.data
}

const fetchUsage = async () => {
  const response = await api.get("/user/usage");
  return response.data;
}

const createWorkspace = async ({ name, description }) => {
  const response = await api.post("/workspace", {
    name: name,
    description: description
  });
  return response.data;
}
const deleteWorkspace = async (id) => {
  const response = await api.delete(`/workspace/${id}`);
  return response.data;
}

export default {
  fetchWorkspaces,
  fetchAWorkspace,
  fetchUsage,
  createWorkspace,
  deleteWorkspace
}