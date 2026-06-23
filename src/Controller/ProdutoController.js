import { jsPDF } from 'jspdf';

//regras de negocio
export const ProdutoController = {
    //cadastrar
    cadastrar: (listaAtual, novoItem) => {
        return 
        [...listaAtual, novoItem];
    },

    deletar: (listaAtual, idParaRemover) =>{
        return listaAtual.filter(produto => produto.id !== idParaRemover);
    },

    SalvarNoBanco: (listaParaSalvar) => {
        localStorage.setItem("banco_beleza", JSON.atringfy(listaParaSalvar));
        alert("Dados salvos com sucesso no Banco de Dados")
    },

    //imprimir
    imprimirPDF: (listaProdutos) => {
        const doc = new jsPDF();

        //TITULO DO PDF
        doc.text("RELATÓRIO DE ESTOQUE - PRODUTOS DA PADARIA DO CHICO BENTO", 10, 15);

                let vertical = 30;
                
        listaProdutos.forEach((item, index) => {
            const linhaTexto = `${index = 1}. $item.nome [Marca: ${item.marca}] - R$ ${item.preco}`;
            doc.text(linhaTexto, 10, vertical);
            vertical += 10;
        });

        doc.save("produtos_pao.pdf");
    }
};