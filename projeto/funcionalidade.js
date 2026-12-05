//aqui vai ter as funcionalidades da página inicial que vai se abrir logo

function atualizarTela() {
    const { entradas, saidas, saldo, movimentacoes } = calcularTotais();
    document.getElementById("saldo-atual").textContent = formatarReal(saldo);
    document.getElementById("t-entradas").textContent = formatarReal(entradas);
    document.getElementById("t-saidas").textContent = formatarReal(saidas);

    const lista = document.getElementById("l-movimentacoes");

    lista.innerHTML = ""; //ajuda de IA, pois era necessário apgar o conteúdo antigo e não ficar bagunçado

    if (movimentacoes.length === 0) {
        lista.innerHTML = "<p class='vazio'>Nenhuma movimentação registrada ainda.</p>";
        return;
    }

    const ordenadas = [...movimentacoes].sort((a, b) => b.data.localeCompare(a.data)); //queríamos deixar da mais recente para antiga então tivemos que pesquisar um pouco

    for (const m of ordenadas.slice(0, 5)) {
        const linha = document.createElement("div");
        linha.className = "linha-mov";
        linha.innerHTML = `
            <span>${formatarData(m.data)}</span>
            <span>${m.descricao}</span>
            <span>${m.tipo === "entrada" ? "Entrada" : "Saída"}</span>
            <span class="${m.tipo}">${formatarReal(m.valor)}</span>
        `;

        lista.appendChild(linha);
    }
}

atualizarTela();