 export class Database{
    constructor(){
        this.alunos = [{
            id: 1, nome: 'Marcos' },
            {id: 2, nome: 'Bia' },
            {id: 3, nome: 'Neto'},
            {id: 4, nome: 'Alcindo Dalcons da Rezinha'}]
        this.profs = [
        {id: 11, nome: 'Henrique capoeirista'}
        ,{id: 12, nome: 'Rita Kramer'},
         {id: 13, nome: 'Professor Rafael'}]
        this.tecnicos = [
            {id:44, nome: 'Mara'},
            {id: 55, nome: 'Vander'}
            ,{id: 69, nome: 'joelson'}]

    }



    getProfsById(id){
        for(let prof of this.profs){

            if(prof.id == id){
                return prof
        }
   
                }       
        return 'Professor não encontrado'
    } 



    getAlunoById(id){
        for(let aluno of this.alunos){
            if(aluno.id == id){
                return aluno
            }
        }
        
    }

    
}