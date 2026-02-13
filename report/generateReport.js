import { htmlReport } from "../dist/bundle.js";
import { textSummary } from "../dist/index.js";

export function handleSummary(data) {
  return {
    "report/result.html": htmlReport(data, { title: "belajar-bareng.onrender.com Test" }),
    stdout: textSummary(data, { indent: " ", enableColors: true }),
  };
}
