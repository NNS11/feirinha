import { db } from './firebaseConfig.js';
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

function getInput(){
    return {
        nome: document.getElementById("nome"),
        preco: document.getElementById("preco"),
        quantidade: document.getElementById("quantidade")
    }
}

function getValores({nome, preco, quantidade}){
    return {
        nome: nome.value.trim(),
        preco: parseInt(preco.value),
        quantidade: parseInt(quantidade. value)
    }
}


document.getElementById("btnEnviar").addEventListener("click", async function (){
    const Inputs = getInput()
    const dados = getValores(Inputs)

    if(!dados.nome || isNaN(dados.preco) || !dados.quantidade){
        alert("Preencha todos os campos corretamente!")
        return
    }

    try{
        const ref = await addDoc(collection(db, "produtos"), dados)
        console.log("ID do documento", ref.id)
        alert("Produto cadastrado com sucesso.")
        Inputs.nome.value = ""
        Inputs.preco.value = ""
        Inputs.quantidade.value = ""
    } catch (e){
        console.log("Erro:", e)
        alert("Erro ao cadastrar produto.")
    }
})