import medicoRepository from '../repository/medico.repository.js';

async function createMedicoService(novoMedico) {
    const medicoSalvo = await medicoRepository.createMedicoRepository(novoMedico);

    if (!medicoSalvo) {
        throw new Error("Erro ao criar novo medico");
    }

    return medicoSalvo;
}

async function readAllMedicosService() {
    const medico = await medicoRepository.readAllMedicoRepository();

    return medico;
}

async function deleteMedicoService(id) {
    const mensagemRetorno    = await medicoRepository.deleteMedicoRepository(id);

if (!mensagemRetorno) {
    throw new Error("Erro ao deletar medico!");
}

return mensagemRetorno;
}

async function updateMedicoService(id, medicoAlterado) {

    const medicoRetorno = await medicoRepository.updateMedicoRepository(id, medicoAlterado);

    if (!medicoRetorno) {
        throw new Error("Erro ao atualizar medico!");
    }   

    return medicoRetorno;
}


export default {
    createMedicoService,
    readAllMedicosService,
    deleteMedicoService,
    updateMedicoService
}