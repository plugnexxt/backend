import { LOGGING_LEVEL, CLOUD_EXECUTION } from "./environment.js";
import pino from "pino";
import fs from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import pinoHttp from "pino-http";
import { CloudWatchLogsClient, PutRetentionPolicyCommand } from "@aws-sdk/client-cloudwatch-logs";

let logTransports = [];
const logGroupNameStr = "/aws/logs/plugbackend";

if (!CLOUD_EXECUTION) {
  const __dirname = dirname(fileURLToPath(import.meta.url));

  const getCurrentDate = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const logsDir = join(__dirname, "logs");
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
  }
  const date = getCurrentDate();
  logTransports.push(
    ...[
      {
        target: "pino/file",
        options: {
          destination: `${logsDir}/${date}.log`
        }
      },
      {
        target: "pino-pretty",
        options: {
          destination: 1,
          ignore:
            "pid,req.headers,req.remoteAddress,req.remotePort,req.query,req.params,res,req.method,req.id,res"
        }
      }
    ]
  );
} else {
  const currentDate = new Date();
  const dateString = currentDate
    .toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    })
    .replace(/ /g, "-");

  const cwClient = new CloudWatchLogsClient({ region: "us-east-1" });
  const retentionCommand = new PutRetentionPolicyCommand({
    logGroupName: logGroupNameStr,
    retentionInDays: 14
  });
  
  cwClient.send(retentionCommand).catch(() => {
      // Ejecución silenciosa: atrapamos el error para que la aplicación 
  });

  // 💡 CONFIGURACIÓN DEL TRANSPORTE
  logTransports.push({
    target: "@serdnam/pino-cloudwatch-transport",
    options: {
      logGroupName: logGroupNameStr,
      logStreamName: dateString,
      awsRegion: "us-east-1"
    }
  });
}

const logTransporter = pino.transport({ targets: logTransports });

const logger = pinoHttp({
  logger: pino(logTransporter),
  useLevel: LOGGING_LEVEL,
  serializers: {
    res(res) {
      return {
        statusCode: res.statusCode
      };
    },
    req(req){
      return {
        url: req.url
      };
    }
  }, 
  autoLogging: {
    ignore: () => true 
  }
});

export default logger;