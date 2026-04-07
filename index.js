// imoortamos a expresss para criar o servidor.
import express from 'express'
import { getAlunoById, getAlunos, getPadrao} from './endpoints.js'
import { getProfs } from './endpoints.js'
import { getTecnicos } from './endpoints.js'
import {getProfsById} from './endpoints.js'
import cors from 'cors'
import { cadastrarAluno } from './endpoints.js'



// estacioamos o express em uma variavel para usar depois.
const server = express()
// usamos o cors para permitir que o front-end acesse o servidor.
server.use(cors())
server.use(express.json()) // para permitir que o servidor entenda json
// definimos a porta do servidor.
const PORT = 8080

// criamos uma rota para o servidor.
//rotas
server.get('/', getPadrao)
server.get('/alunos', getAlunos)
server.get('/aluno/:id', getAlunoById)
server.get('/profs', getProfs)
server.get('/profs/:id', getProfsById)
server.get('/tecnicos', getTecnicos)
server.post('/cadastro', cadastrarAluno)

server.listen(PORT, () =>{
    // criamos um arrowfunciton para mostrar quando o servidor estiver rodando.
    console.log('Servidor rodando online')
})
 