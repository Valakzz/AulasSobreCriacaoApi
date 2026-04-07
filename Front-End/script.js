
 async function getAlunos(){
    let url = await fetch('http://localhost:8080/alunos')
    const alunos = await url.json()

 const alunoLista = document.getElementById('Alunos')
 for( let aluniss of alunos){
    const li = document.createElement('li')
    li.innerText = `ID: ${aluniss.id}  Nome: ${aluniss.nome}`
    alunoLista.appendChild(li)
    
    
 }

}

 async function cadastrar(){
   const id = document.getElementById('idAluno').value
   const nome = document.getElementById('NomeAluno').value

   let dados ={
      id,
      nome
   }
   let url = "http://localhost:8080/cadastro"
   const response = await fetch(url, {
      method: 'POST',
      headers:{"Content-Type": "application/json"},
      body: JSON.stringfy(dados)
   })
   const data =  await response.json()
   console.log(data)
}
getAlunos()

