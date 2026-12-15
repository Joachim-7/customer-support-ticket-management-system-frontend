import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});


export function readError(error) {
  if (error.response) {
    let data = error.response.data;
    if (typeof data === "object" && data !== null) {
      data = data.message || data.error;
    }
    return error.response.status + ": " + data;
  }
  return "Cannot reach the server. Is Spring Boot running?";
}

export default api;
