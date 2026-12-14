import medicoService from '../services/medico.service.js';

async function createMedicoController(request, response) {
    const novoMedico = request.body;

    try {
        const medicoSalvo = await medicoService.createMedicoService(novoMedico);

        response.status(201).send(medicoSalvo);
    } catch (error) {
        response.status(400).send(error.message);      
   }

}
async function readAllMedicosController(request, response) { 
    try {
       const medicos = await medicoService.readAllMedicosService();
    
       response.status(200).send({medicos});
    } catch (error) {
       response.status(404).send(error.message);
    }
}

async function deleteMedicoController(request, response) {
    const { id } = request.params;

    try {
        const retorno = await medicoService.deleteMedicoService(id);
        response.status(200).send(retorno);
    } catch (error) {
        response.status(400).send(error.message);
    }

}
async function updateMedicoController(request, response) {
    const { id } = request.params;
    const medicoAlterado = request.body;

try {
    const medicoRetorno = await medicoService.updateMedicoService(id, medicoAlterado);

    response.status(200).send(medicoRetorno);
} catch (error) {
    response.status(400).send(error.message);    
}
}

export default {
    createMedicoController,
    readAllMedicosController,        
    deleteMedicoController,
    updateMedicoController
}