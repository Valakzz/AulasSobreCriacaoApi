import { request } from "express";
import { Database } from "./database.js";


const database = new Database()

// criamos um endpoint para o servidor.
export function getAlunos(request, response){
  

    response.json(database.alunos)
}

export function  getProfsById(request, response){
    let id = request.params.id
    response.json(database.getAlunoById(id)) 
}

export function getAlunoById   (request, response){
    let id = request.params.id
    response.json(database.getAlunoById(id)) 
}      
// rota padrão
export function getPadrao(request, response){
    const info  = {
        college: 'IFCE',
        state: 'JGA'
    };

    response.json(info)
}

export function getProfs(request, response){
   
    response.json(database.profs)
}

export function getTecnicos(request, response){
    const gender = request.query.gender
    const cargo = request.query.cargo
   // response.json('O valor requisitado foi: '+ gender + 'e o cargo é ' + cargo)
   response.json(database.tecnicos)
}

export function cadastrarAluno(request, response){
    const data = request.body
    console.log(data)
}