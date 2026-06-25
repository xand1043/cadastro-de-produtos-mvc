import React, {useState} from 'react';
import { ProdutoModel } from '../Models/ProdutoModel';

export function FormProduto({aoCadastrar}){
    const [nome, setNome] = useState('');
    const [marca, setMarca] = useState('');
    const [preco, setPreco] = useState('');

    const enviarFormulario = (e) => {
        e.preventDefault(); //previne que a pag. seja atualizada
    
        if(!nome || !marca || !preco){
            alert("Por favor, digite todos os campos do produto!");
            return;
        }

        const idUnico = Date.now();
        const produtoFormatado = ProdutoModel.criar(idUnico, nome, marca, preco);

        aoCadastrar(produtoFormatado);

        setNome('');
        setMarca('');
        setPreco('');
    };

    


return(
    <form onSubmit={enviarFormulario} className="bloco-formulario">
        <h3>Cadastrar Novo Produto</h3>
        <input type="text"
            placeholder="Nome do produto (ex.: bolinho de chocolate)"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
        />
        <input type="text"
            placeholder="Marca (ex.: Ana Maria)"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
        />
        <input type="number"
            step="0.01"
            placeholder="Preço (R$)"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
        />
        <button type='submit' className='btn-verde'>❇️ Cadastrar produto</button>
    </form>
);
};