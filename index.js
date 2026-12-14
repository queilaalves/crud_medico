import express from "express";
import medicoRouter from "./src/routes/medico.routes.js";

const app = express();

app.use(express.json());
app.use(medicoRouter);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000...");
});