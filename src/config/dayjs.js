// padroes de data
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";

// Ativa os plugins
dayjs.extend(utc);
dayjs.extend(timezone);

// Define o fuso padrão para Sao Paulo
dayjs.tz.setDefault("America/Sao_Paulo");

// exporta configurado para usar em qualquer lugar
export default dayjs;
