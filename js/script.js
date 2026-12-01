const API_URL = 'http://localhost:3000'

const btnCadastrar = document.getElementById('btnCadastrar')
const btnCancelar = document.getElementById('btnCancelar')
const modal = document.getElementById('modalCadastro')
const form = document.getElementById('formProduto')
const lista = document.getElementById('listarProdutos')
const mensagemVazia = document.getElementById('mensagemVazia')

let idEditando = null

btnCadastrar.addEventListener('click', () => {
    modal.showModal()
})

btnCancelar.addEventListener('click', () => {
    modal.close()
})

modal.addEventListener('close', () => {
    idEditando = null
    form.reset()
})

async function carregarDisco() {
    try {
        const resposta = await fetch(`${API_URL}/ler`)
        const produtos = await resposta.json()

        lista.innerHTML = ''
        if (!produtos.length) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }
        mensagemVazia.hidden = true

        produtos.forEach(produto => {
            criarCard(produto.nome, produto.fornecedor, produto.descricao, produto.imagem_url, produto.preco, produto.id)
        })
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro)
        alert('Não foi possível conectar ao servidor.')
    }
}


form.addEventListener('submit', async (evento) => {
    evento.preventDefault()
    if(idEditando){
        await atualizarProduto(idEditando)
    }else{
        await cadastrarProduto()
    }
})


async function cadastrarProduto() {

    const novoProduto = {
        nome: document.getElementById('nome').value.trim(),
        fornecedor: document.getElementById('fornecedor').value.trim(),
        descricao: document.getElementById('descricao').value.trim(),
        imagem: document.getElementById('imagem').value.trim(),
        preco: Number(document.getElementById('preco').value)
    }

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novoProduto)
        })
        if (resposta.ok) {
            form.reset()
            modal.close()
            carregarProdutos()
        } else {
            alert('Erro ao salvar produto. Verificar database.')
        }
    } catch (erro) {
        console.error('Erro na requisição:', erro)
        alert('Erro de conexão com o servidor.')
    }
}

async function atualizarProduto (id) {
    const produtoAtualizado = {
        nome: document.getElementById('nome').value.trim(),
        fornecedor: document.getElementById('fornecedor').value.trim(),
        descricao: document.getElementById('descricao').value.trim(),
        imagem: document.getElementById('imagem').value.trim(),
        preco: Number(document.getElementById('preco').value)
    }

    try{
        const resp = await fetch(API_URL + '/atualizar/'+ id, {
            method: 'PUT',
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(produtoAtualizado)
        })

        if(resp.ok){
            modal.close()
            carregarProdutos()
        }else{
            alert("Erro ao atualizar o produto. Verifica o Banco de Dados.")
        }
    }catch(erro){
        console.error('Erro na requisição: '+ erro)
        alert('Erro de Conexão com o servidor.')
    }
}

async function deletarProdutos(id) {
    try{
        const resp = await fetch(API_URL + '/deletar/'+ id, {
            method: 'DELETE'
        })
        if(resp.ok){
            carregarProdutos()
        }else{
            alert("Erro ao deletar o produto. Verifica o Banco de Dados.")
        }
    }catch(erro){
       console.error("Erro na requisição: ", erro)
       alert("Erro de conexão com o servidor.")
    }
}

function criarCard(nome, fornecedor, descricao, imagem, preco, id) {

    const card = document.createElement('article')
    card.classList.add('card-disco')

    const capa = document.createElement('div')
    capa.classList.add('capa')

    const imagemCapa = document.createElement('img')
    imagemCapa.src = imagem
    capa.appendChild(imagemCapa)

    const info = document.createElement('div')
    info.classList.add('info-disco')

    const titulo = document.createElement('h3')
    titulo.textContent = nome

    const nomeFornecedor = document.createElement('p')
    nomeFornecedor.textContent = "Fornecedor: " + fornecedor

    const nomeDescricao = document.createElement('p')
    nomeDescricao.textContent = "Descrição: " + descricao

    const valor = document.createElement('strong')
    valor.classList.add("preco")
    valor.textContent = preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

    const acoesCard = document.createElement('div')
    acoesCard.classList.add('acoes-card')

    const btnEditar = document.createElement('button')
    btnEditar.type = 'button'
    btnEditar.classList.add('btn-editar')
    btnEditar.textContent = 'Editar'

    btnEditar.addEventListener('click', () => {
        idEditando = id
        document.getElementById('nome').value = nome
        document.getElementById('fornecedor').value = fornecedor
        document.getElementById('descricao').value = descricao
        document.getElementById('imagem').value = imagem
        document.getElementById('preco').value = preco
        modal.showModal()
    })

    const btnExcluir = document.createElement('button')
    btnExcluir.type = 'button'
    btnExcluir.classList.add('btn-excluir')
    btnExcluir.textContent = 'Excluir'

    btnExcluir.addEventListener('click', () => deletarProdutos(id))

    acoesCard.append(btnEditar, btnExcluir)
    info.append(titulo, nomeFornecedor, nomeDescricao, valor, acoesCard)
    card.append(capa, info)
    lista.append(card)
}

carregarProdutos()