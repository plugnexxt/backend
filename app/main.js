import express from "express";
import morgan from "morgan";
import cors from "cors";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { NODE_ENV, PORT, CORS_ORIGINS, CLOUD_EXECUTION, CSP_POLICY } from "./environment.js";
import logger from "./logger.js";
import { createInternalServerMessage } from "./v1/configurations/messages/error-messages.js";
import router_v1 from "./v1/components/router.js";
import status from "http-status";
import serverless from "serverless-http";

const app = express();

const corsOptions = {
  origin: CORS_ORIGINS,
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key', 'X-Amz-Security-Token']
};

app.use(logger);
app.use(morgan(NODE_ENV));
app.use(express.json());
app.use(cors(corsOptions));

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "PlugNexxt API",
      version: "1.0.0",
      description: "Documentación de la API de PlugNexxt"
    },
    servers: [
      {
        url: "/main"
      }
    ]
  },
  apis: ["./v1/components/**/*.js", './main.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const addSecurityHeaders = (req, res, next) => {
  res.set({
    "Cache-Control": "private, max-age=300, no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    "Strict-Transport-Security": "max-age=31535000; includeSubDomains; preload",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-Powered-By": "false",
    "Server": "false",
    "Content-Type": "application/json",
    "Content-Security-Policy": CSP_POLICY,
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp",
  });
  next();
};

app.use(addSecurityHeaders);

// Error handler
app.use((err, req, res, next) => {
  req.log.error(err);
  res.status(status.INTERNAL_SERVER_ERROR).json({
    statusCode: status.INTERNAL_SERVER_ERROR,
    message: createInternalServerMessage()
  });
  next();
});


app.use("/main/", router_v1);


const handler = CLOUD_EXECUTION
  ? serverless(app)
  : (() => {
      app.listen(PORT, () => {
        logger.logger.info(`Server listening on port: ${PORT}`);
      });
      return app;
    })();

export { handler };



