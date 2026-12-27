import dayjs from "../config/dayjs.js";

console.log(
  "Agora (formato DD/MM/YYYY HH:mm:ss):",
  dayjs().format("DD/MM/YYYY HH:mm:ss")
);
console.log("ISO (tz aplicada):", dayjs().toISOString());
console.log(
  "Agora com tz explicit (format):",
  dayjs().tz().format("DD/MM/YYYY HH:mm:ss")
);
