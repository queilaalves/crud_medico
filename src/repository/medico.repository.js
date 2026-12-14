import db from "../config/database.js";

db.run(`
    CREATE TABLE IF NOT EXISTS medico (
        id_medico INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        especialidade TEXT NOT NULL,
        agenda TEXT NOT NULL,
        horario TEXT NOT NULL
    )
`);
function createMedicoRepository(novoMedico) {
    return new Promise((resolve, reject) => {
        const { 
            nome,
            especialidade,
            agenda,
            horario 
            } = novoMedico;

        db.run(
            `INSERT INTO medico (nome, especialidade, agenda, horario)
             VALUES (?,?,?,?)`,
            [nome, especialidade, agenda, horario],
            error => {
                if (error) {
                    reject(error);
                } else {
                    resolve(novoMedico);
                }     
            }
        )
    });

}

function readAllMedicoRepository() {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM medico`, 
            [],
            (error, rows) => {
                if (error) {
                   reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}

function deleteMedicoRepository(id_medico) {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM medico WHERE id_medico = ?`,
            [id_medico],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        message:"Medico excluido com sucesso!"
                    });
                }
            }
        );
    });
}

function updateMedicoRepository(id, medicoAlterado) {
    return new Promise((resolve, reject) => {
        const { 
            nome,
            especialidade,
            agenda,
            horario 
        } = medicoAlterado;

        db.run(
            `UPDATE medico 
            SET nome = ?,
             especialidade = ?, 
             agenda = ?, 
             horario = ?
              WHERE id_medico = ?`,
            [nome, especialidade, agenda, horario, id],
            (error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(medicoAlterado);     
                }
            }  
        );
   });
}

export default {
    createMedicoRepository,
    readAllMedicoRepository, 
    deleteMedicoRepository,
    updateMedicoRepository
};