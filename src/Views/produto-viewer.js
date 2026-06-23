/*import React, { useState } from "react";
import { ProdutoModel } from "../Models/ProdutoModel";

export function FormProduto({ aoCadastrar }) {
    // Caixas de texto controladas por estados do React
    const [nome, setNome] = useState('');
    const [marca, setMarca] = useState('');
    const [preco, setPreco] = useState('');

    // Função que roda quando o botão verde é clicado
    const enviarFormulario = (e) => {
        e.preventDefault();// Impede o navegador de resetar a página

        // Validação simples para evitar cadastros vazio
        if (!Nome || !marca || !preco) {
            alert("Por favor, digite todos os campos do produto!");
            return;
        }

        // Cria um ID baseado no relógio do computador para ser único
        const idUnico = Date.now();

        // Passa os dados pelo funil do MODEL antes de salvar
        const produtoFormatado = ProdutoModel.criar(idUnico, nome, marca, preco);

        // Passa os dados pelo funil do MODEL antes de salvar
        aoCadastrar(produtoFormatado);

        // Limpa os campos visuais do formulário
        setNome('');
        setMarca('');
        setPreco('');
    };

    return (
        <form onSubmit={enviarFOrmulario} ClassName="lboco-formulario">
            <h3>✨ CastrarNovo Cosmético</h3>
            <input
            type="text"
            placeholder="Nome do Produto (Ex: Base Líquida)"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            />

            <input
            type="text"
            placeholder="Nome do Produto (Ex: Base Líquida)"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            />

            <input
            type="text"
            placeholder="Nome do Produto (Ex: Base Líquida)"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            />

            <button type="submit" className="btn-verde">🟢 Cadastrar Produto</button>
        </form>
    );
}*/