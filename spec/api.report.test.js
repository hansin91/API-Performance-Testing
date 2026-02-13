import { check } from "k6";
import { getUsers, login } from "../helper/index.js";
import { handleSummary } from "../report/generateReport.js";

export { handleSummary };

export const options = {
  stages: [
    { duration: "2s", target: 20 },
    { duration: "2s", target: 50 },
    { duration: "2s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.02"],
    http_req_duration: ["p(95)<1000"],
  },
};

export default function () {
  const payload = { username: "admin", password: "admin" };
  const loginResponse = login(payload);
  check(loginResponse, {
    "status is 200": (r) => r.status === 200,
    "response time < 1000 mili seconds": (r) => r.timings.duration < 1000,
  });

  const token = loginResponse.json().token;

  const TOKEN_HEADER = { Authorization: `Bearer ${token}` };
  const getUsersResponse = getUsers(TOKEN_HEADER);
  check(getUsersResponse, {
    "status is 200": (r) => r.status === 200,
    "response time < 1000 mili seconds": (r) => r.timings.duration < 1000,
  });
}
