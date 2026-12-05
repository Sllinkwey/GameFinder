let session = pl.create();
let carregamentoProlog = null;


// CARREGA O BANCO DE DADOS PROLOG
function carregarProlog() {

    if (carregamentoProlog) {
        return carregamentoProlog;
    }

    carregamentoProlog = new Promise((resolve, reject) => {

        session.consult("prolog/gamefinder.pl", {
            success: function () {
                console.log("Banco de dados Prolog carregado!");
                resolve();
            },
            error: function (erro) {
                console.error("Erro ao carregar Prolog:", erro);
                reject(erro);
            }
        });

    }).catch(function (erro) {
        carregamentoProlog = null;
        throw erro;
    });

    return carregamentoProlog;
}


// EXECUTA UMA CONSULTA E REÚNE TODOS OS RESULTADOS
async function executarConsulta(consulta) {

    await carregarProlog();

    return new Promise((resolve, reject) => {

        const resultados = [];

        session.query(consulta, {
            success: function () {

                function buscarProximo() {
                    session.answer({
                        success: function (resposta) {
                            resultados.push(resposta);
                            buscarProximo();
                        },
                        fail: function () {
                            resolve(resultados);
                        },
                        error: function (erro) {
                            reject(erro);
                        },
                        limit: function () {
                            reject(new Error("Limite de busca atingido."));
                        }
                    });
                }

                buscarProximo();
            },
            error: function (erro) {
                reject(erro);
            }
        });
    });
}


// BUSCA JOGOS COM PONTUACAO E FILTROS COMPLETOS

async function buscarJogos(genero, plataforma, preco, modo,
                           dificuldade, duracao, classificacao) {

    const consulta = `
        recomendar_completo(
            ${genero},
            ${plataforma},
            ${preco},
            ${modo},
            ${dificuldade},
            ${duracao},
            ${classificacao},
            ID,
            Nome,
            Generos,
            Motivos,
            Pontuacao
        ).
    `;

    const respostas = await executarConsulta(consulta);

    const jogosUnicos = new Map();

    respostas.forEach(function (resposta) {

        const jogo = {
            id: resposta.lookup("ID").toString(),
            nome: resposta.lookup("Nome").toString(),
            generos: resposta.lookup("Generos").toString(),
            motivos: resposta.lookup("Motivos").toString(),
            pontuacao: Number(resposta.lookup("Pontuacao").toString()),
            plataforma: plataforma,
            generoSolicitado: genero
        };

        const jogoExistente = jogosUnicos.get(jogo.id);

        if (!jogoExistente || jogo.pontuacao > jogoExistente.pontuacao) {
            jogosUnicos.set(jogo.id, jogo);
        }

    });

    return Array.from(jogosUnicos.values());

}

// BUSCA JOGOS SEMELHANTES NO PROLOG
async function buscarJogosSemelhantes(id) {

    const consulta = `
        jogos_semelhantes(${id}, OutroID, Nome, Pontos).
    `;

    const respostas = await executarConsulta(consulta);

    return respostas.map(function (resposta) {
        return {
            id: resposta.lookup("OutroID").toString(),
            nome: resposta.lookup("Nome").toString(),
            pontos: Number(resposta.lookup("Pontos").toString())
        };
    }).sort(function (a, b) {
        return b.pontos - a.pontos;
    }).slice(0, 5);
}


// BUSCA OS GENEROS CADASTRADOS DE UM JOGO
async function buscarGenerosJogo(id) {
    const respostas = await executarConsulta(`generos_do_jogo(${id}, Generos).`);
    return respostas.length ? respostas[0].lookup("Generos").toString() : "[]";
}


// BUSCA OS DETALHES COMPLETOS DE UM JOGO
async function buscarDetalhesJogo(id) {

    const consulta = `
        detalhes_jogo(
            ${id},
            Dificuldade,
            Duracao,
            Classificacao,
            Modos,
            Precos
        ).
    `;

    const respostas = await executarConsulta(consulta);

    if (respostas.length === 0) {
        return null;
    }

    const resposta = respostas[0];
    const modos = resposta.lookup("Modos").toString();
    const precos = resposta.lookup("Precos").toString();

    const precosLista = [...precos.matchAll(/-\(([^,]+),([^)]+)\)/g)]
        .map(function (item) {
            return {
                plataforma: item[1].trim(),
                preco: item[2].trim()
            };
        });

    return {
        modos: modos,
        precos: precos,
        precosLista: precosLista,
        dificuldade: resposta.lookup("Dificuldade").toString(),
        duracao: resposta.lookup("Duracao").toString(),
        classificacao: resposta.lookup("Classificacao").toString()
    };
}
