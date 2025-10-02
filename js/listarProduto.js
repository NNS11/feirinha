import { db } from "./firebaseConfig.js"
import { getDoc, getDocs, collection, doc, deleteDoc, setDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"

async function buscarProdutos() {
    const dadosBanco = await getDocs(collection(db, "produtos"))
    const produtos = []
    for (const doc of dadosBanco.docs){
        produtos.push({id: doc.id, ...doc.data()})
    }
    return produtos;
}

const listaProdutosDiv = document.getElementById("listar-produtos");

async function carregarListaDeProdutos() {
    listaProdutosDiv.innerHTML = '<p> Carregando Lista de Produtos ... </p>'
    try{
        const produtos = await buscarProdutos()
        console.log(produtos)
        renderizarListaDeProdutos(produtos)
    }catch (error) {
        console.log("Erro ao carregar a lista de produtos: ", error);
        listaProdutosDiv.innerHTML = '<p> Erro ao carregar a lista de produtos </p>'
    }
}

function renderizarListaDeProdutos(produtos){
    listaProdutosDiv.innerHTML = ""

    if(produtos.length === 0){
        listaProdutosDiv.innerHTML = '<p> Nenhum produto cadastrado ainda. </p>'
        return
    }

    for (let produto of produtos){
        const produtoDiv = document.createElement("div");
        produtoDiv.classList.add('produto-item');
        produtoDiv.innerHTML = ` 
        <strong>Nome:</strong> ${produto.nome} <br>
        <strong>Preço:</strong> R$ ${produto.preco} <br>
        <strong>Categoria:</strong> ${produto.quantidade} <br>
        <button class="btn-Excluir" data-id="${produto.id}">Excluir</button>
        <button class="btn-Editar" data-id="${produto.id}">Editar</button>
        `
        listaProdutosDiv.appendChild(produtoDiv)
    } 
    addEventListener();
}

async function excluirProduto(idProduto) {
    try{
        const documentoDeletar = doc(db, "produtos", idProduto);
        await deleteDoc(documentoDeletar)
        console.log("Produto com ID " + idProduto + " foi excluído.")
        return true;
    }catch (erro){
        console.log("Erro ao excluir o produto", erro)
        alert("Ocorreu um erro ao excluir o produto. Tente novamente!")
        return false;
    }
}

let edicao = null;

async function lidarClique(eventoDeClique) {
    const btnExcluir = eventoDeClique.target.closest('.btn-Excluir')
    if(btnExcluir){
        const certeza = confirm("Tem certeza que deseja excluir este produto?")
        if(certeza){
            const idProduto = btnExcluir.dataset.id;
            const exclusaoBemSucedida = await excluirProduto(idProduto)
            if(exclusaoBemSucedida) {
                carregarListaDeProduto();
                alert("Produto excluído com sucesso!")
            } 
        } else {
            alert("Exclusão cancelada")
        }
    }

    
    const btnEditar = eventoDeClique.target.closest('.btn-Editar')
    if (btnEditar){
        const idProduto = btnEditar.dataset.id
        const produto = await buscarProdutoPorId(idProduto)

        edicao = getValoresEditar()

        edicao.editarNome.value = editarNome
        edicao.editarPreco.value = editarPreco
        edicao.editarQuantidade.value = editarQuantidade
        edicao.editarId.value = editarId
        edicao.formularioEdicao.style.display = "block"
    }
}

function getValoresEditar() {
    return {
        editarNome: document.getElementById("editarNome"),
        editarPreco: document.getElementById("editarPreco"),
        editarQuantidade: document.getElementById("editarQuantidade"),
        editarId: document.getElementById("editarId"),
    }
}

async function buscarProdutoPorId(id) {
    try{
        const produtoDoc = doc(db, "produtos", id)
        const dadoAtual = await getDoc(produtoDoc)

        if (dadoAtual.exists()){
            return {id: dadoAtual.id, ...dadoAtual.data()}
        } else {
            console.log("Produto não encontrado com o ID", id);
            return null;
        }
    } catch (erro){
        console.log("Erro ao buscar o produto por ID ", erro)
        alert("Erro ao buscar produto para editar")
        return null
    }
}

document.getElementById("btnSalvarEdicao").addEventListener("click", async () => {
    const id = edicao.editarId.value;
    const novoDados={
        nome: edicao.editarNome.value.trim(),
        preco: parseFloat(edicao.editarPreco.value),
        quantidade: edicao.editarQuantidade.value.trim(),
    }

    try{
        const ref = doc(db, "produtos", id)
        await setDoc(ref, novoDados)
        alert("Produto atualizado com sucesso!")
        edicao.formularioEdicao.style.display = 'none'
        carregarListaDeProdutos();
    } catch (error){
        console.log("Erro ao salvar edição", error);
        alert("Erro ao atualizar produto.")
    }
})

document.getElementById('btnCancelarEdicao').addEventListener('click', () => {
    document.getElementById("formulario-edicao").style.display = 'none'
})

function addEventListener(){
    listaProdutosDiv.addEventListener("click", lidarClique)
}

document.addEventListener("DOMContentLoaded", carregarListaDeProdutos)