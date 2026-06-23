import React from 'react';

export function ListaProdutos({produtos, aoDeletar}){
    if (produtos.length === 0)
        return <p className="text-vazio">Nenhum produto em estoque. Digite um produto acima. 👀</p>

    return(
        <table className="tabela-dados">
            <thead>
                <tr>
                    <th>Nome do produto</th>
                    <th>Marca</th>
                    <th>Preço</th>
                    <th>Ações</th>
                </tr>
                <tbody>
                    {/* Passa por todos os produtos, assim como o for loop */}
                    {produtos.map((prod) =>(
                        <tr key={prod.id}>
                            <td>{prod.name}</td>
                            <td>{prod.marca}</td>
                            <td>R$ {prod.preco.toFixed(2)}</td>
                            <td>
                                <button onClick={() => aoDeletar(prod.id)} className="btn-vermelho">
                                    ❌ Mandar para as cucuias
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </thead>
        </table>
    );
}