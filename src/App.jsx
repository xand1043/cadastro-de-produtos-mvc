import React, { useState } from 'react';
import { FormProduto } from './Views/FormProduto';
import { ListaProdutos } from './Views/ListaProdutos';
import { ProdutoController } from './Controller/ProdutoController';

export default function App() {
    const [produtos, setProdutos] = useState(() => {
        const salvos = localStorage.getItem("banco_atacado");
        // Operador ternário
        // salvos=[produto1, produto2]
        console.log("salvos antes do parse:\n"+salvos);
        return salvos ? JSON.parse(salvos) : []; // passa um array vazio de falso
    });
    
    // Função para cadastrar produto chamando o controller
    const handleCadastrar = (novoProduto) => {
        const novaLista = ProdutoController.cadastrar(produtos, novoProduto);
        setProdutos(novaLista);
    };

    const handleDeletar = (id) => {
        const novaLista = ProdutoController.deletar(produtos, id);
        setProdutos(novaLista);
    };

    const handleSalvar = () => {
        ProdutoController.salvarNoBanco(produtos);
    };

    const handleImprimir = () => {
        ProdutoController.imprimirPDF(produtos);
    };

    return (
    <div className="container-app">
        <h1 className="titulo-principal">Padaria do chico  🥖🍞</h1>
        <p className="subtitulo-principal">Cadastro de Produtos</p>

        <FormProduto aoCadastrar={handleCadastrar}/>

        <div className="container-acoes-banco">
            <button onClick={handleSalvar} className='btn-salvar'>
                💾 Salvar no Banco
            </button>
            <button onClick={handleImprimir} className='btn-pdf'>
                📄 Imprimir PDF
            </button>
        </div>

        <h2 className="titulo-secao">Produtos Cadastrados</h2>
        <ListaProdutos produtos={produtos} aoDeletar={handleDeletar}/>
    </div>
);
}