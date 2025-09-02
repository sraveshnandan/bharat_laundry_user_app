import { token_storage } from "@/store/storage";
import axios from "axios";
const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL_DEV;
const AuthToken = process.env.EXPO_PUBLIC_API_AUTH_TOKEN;

const api = axios.create({
  baseURL: baseUrl,
  headers: {
    Authorization: "Bearer " + AuthToken,
  },
});

const app_api = axios.create({
  baseURL: "https://api.bharatlaundry.in/api/v1",
  headers: {
    Authorization: "Bearer " + AuthToken,
    access_token: token_storage.getString("access_token") || "",
    refresh_token: token_storage.getString("refresh_token") || "",
  },
});

export { api, app_api };
