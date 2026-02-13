import http from "k6/http";
import { BASE_URL, HEADERS } from "../config/index.js";

export function login(payload) {
  return http.post(`${BASE_URL}/login`, JSON.stringify(payload), { headers: HEADERS });
}

export function getUsers(extraHeaders = {}) {
  const headers = { ...HEADERS, ...extraHeaders };
  return http.get(`${BASE_URL}/users`, { headers });
}
