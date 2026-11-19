import { api } from "../../utils/axios/ApiReq";

const fetchWorkspaces = async () => {
  const response = api.get("/workspace");
  return response.data;
}
export default {
  fetchWorkspaces
}