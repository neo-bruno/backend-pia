require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const routes = require("./routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

const origenesPermitidos = [
  "http://localhost:5173",       // Vue en desarrollo
  "https://pia-test.emsofe.com", // Web publicada
  "https://localhost",           // App Android con Capacitor
];

app.use(
  cors({
    origin: origenesPermitidos,
  }),
);

app.use(express.json());

// Archivos estáticos
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api", routes);

app.use(errorMiddleware);

module.exports = app;