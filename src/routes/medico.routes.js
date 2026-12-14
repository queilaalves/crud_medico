import medicoController from '../controller/medico.controller.js';
import {Router} from "express"; 

const medicoRouter = Router();
medicoRouter.post("/medicos", medicoController.createMedicoController);

medicoRouter.get("/medicos", medicoController.readAllMedicosController);

medicoRouter.delete("/medicos/:id", medicoController.deleteMedicoController);

medicoRouter.put("/medicos/:id", medicoController.updateMedicoController);

export default medicoRouter;