//esse arquivo js armazena informações que vão ser utilizadas tanto na página principal quanto nas movimentações
//é interessante fazer isso para não repetir o código várias vezes e também deixar mais organizado

const CHAVE = "caixa-formatura";

function carregar() {
    const salvo = localStorage.getItem(CHAVE); //o localStorage é para o armazenamento local e o gtItem,
    // como aprendido em outras disciplinas, é para pegar um item
    if (salvo) {
        return JSON.parse(salvo); //uso de IA para essa função JSON.parse que interpreta o texto e transforma em objeto
    } else {
        return [];
    }
}

function salvar(lista) {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
}


function calcularTotais() {
    const movimentacoes = carregar();

    //tem que começar em 0 porque é um caixa especialmente de formatura
    let entradas = 0;
    let saidas = 0;

    for (const m of movimentacoes) {

        if (m.tipo === "entrada") entradas += m.valor;
        else saidas += m.valor;
    }

    return { entradas, saidas, saldo: entradas - saidas, movimentacoes };
}

//uso de IA para aprender a transformar o valor que recebia na forma da moeda brasileira
function formatarReal(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(iso) { //apenas para deixar a data na forma brasileira 
    const [ano, mes, dia] = iso.split("-");
    return `${dia}/${mes}/${ano}`;
}
