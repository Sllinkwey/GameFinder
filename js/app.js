
// ESTADO PRINCIPAL
const CHAVE_FAVORITOS = "gamefinder_favoritos";
let jogosAtuais = [];
let jogosExibidos = [];
let mostrarFavoritos = false;


// ICONES MODERNOS DO GAMEFINDER
function icone(nome, classe = "") {
    const desenhos = {
        busca: `
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
        `,
        surpresa: `
            <path d="m18 14 4 4-4 4"/>
            <path d="m18 2 4 4-4 4"/>
            <path d="M2 18h2.5a5 5 0 0 0 4-2l7-10a5 5 0 0 1 4-2H22"/>
            <path d="M2 6h2.5a5 5 0 0 1 4 2l1 1.5"/>
            <path d="m14 16.5 1.5 2a5 5 0 0 0 4 1.5H22"/>
        `,
        coracao: `
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>
        `,
        tag: `
            <path d="M20.59 13.41 13.4 20.6a2 2 0 0 1-2.83 0L3.4 13.4a2 2 0 0 1 0-2.82L10.6 3.4a2 2 0 0 1 2.82 0l7.18 7.18a2 2 0 0 1 0 2.83Z"/>
            <circle cx="7.5" cy="7.5" r=".5"/>
        `,
        plataforma: `
            <rect x="3" y="4" width="18" height="13" rx="2"/>
            <path d="M8 21h8"/>
            <path d="M12 17v4"/>
        `,
        compatibilidade: `
            <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>
        `,
        modo: `
            <path d="M6 11h4"/>
            <path d="M8 9v4"/>
            <path d="M15 12h.01"/>
            <path d="M18 10h.01"/>
            <path d="M7 6h10a5 5 0 0 1 4.9 4l1 5a3 3 0 0 1-5 2.8L15 16H9l-2.9 1.8A3 3 0 0 1 1 15l1-5a5 5 0 0 1 5-4Z"/>
        `,
        dificuldade: `
            <path d="M12 3v18"/>
            <path d="M5 8h14"/>
            <path d="m5 8 3-3"/>
            <path d="m5 8 3 3"/>
            <path d="m19 16-3-3"/>
            <path d="m19 16-3 3"/>
        `,
        duracao: `
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
        `,
        classificacao: `
            <path d="M12 3 4 6v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6Z"/>
            <path d="m9 12 2 2 4-4"/>
        `,
        preco: `
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="M3 10h18"/>
            <path d="M7 15h3"/>
        `,
        comparar: `
            <path d="M16 3h5v5"/>
            <path d="M4 20 21 3"/>
            <path d="M21 16v5h-5"/>
            <path d="m15 15 6 6"/>
            <path d="m4 4 5 5"/>
        `,
        semelhante: `
            <path d="M12 3v18"/>
            <path d="M3 7h18"/>
            <path d="M5 7l-2 5h4L5 7Z"/>
            <path d="m19 7-2 5h4l-2-5Z"/>
            <path d="M7 21h10"/>
        `,
        fechar: `
            <path d="m18 6-12 12"/>
            <path d="m6 6 12 12"/>
        `
    };

    const desenho = desenhos[nome];

    if (!desenho) return "";

    return `
        <svg
            class="icone-gf ${classe}"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            ${desenho}
        </svg>
    `;
}


// UTILITARIOS
function formatarTexto(texto) {
    return String(texto || "")
        .replaceAll("_", " ")
        .replace(/\b\w/g, letra => letra.toUpperCase());
}

function nomePlataforma(valor) {
    const nomes = {
        pc: "PC",
        playstation: "PlayStation",
        xbox: "Xbox",
        android: "Android",
        ios: "iOS"
    };

    return nomes[valor] || formatarTexto(valor);
}

function escaparHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

function aplicarDegrade(imagem, card) {
    function calcularCor() {
        try {
            const canvas = document.createElement("canvas");
            const contexto = canvas.getContext("2d");

            canvas.width = 20;
            canvas.height = 20;

            contexto.drawImage(imagem, 0, 0, 20, 20);

            const dados = contexto.getImageData(0, 0, 20, 20).data;

            let r = 0, g = 0, b = 0, total = 0;

            for (let i = 0; i < dados.length; i += 4) {
                r += dados[i];
                g += dados[i + 1];
                b += dados[i + 2];
                total++;
            }

            const cor = `rgb(${Math.round(r / total)}, ${Math.round(g / total)}, ${Math.round(b / total)})`;

            card.style.background = `linear-gradient(180deg, ${cor} 0%, #202A3B 75%, #080B18 100%)`;

        } catch (erro) {
            card.style.background = "linear-gradient(180deg, #183957 0%, #202A3B 75%, #080B18 100%)";
        }
    }

    if (imagem.complete && imagem.naturalWidth > 0) {
        calcularCor();
    } else {
        imagem.addEventListener("load", calcularCor, { once: true });
    }
}


// FAVORITOS
function carregarFavoritos() {
    try {
        const dados = localStorage.getItem(CHAVE_FAVORITOS);
        return dados ? JSON.parse(dados) : [];
    } catch (erro) {
        console.error("Erro ao carregar favoritos:", erro);
        return [];
    }
}

function salvarFavoritos(favoritos) {
    localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
}

function jogoFavoritado(id) {
    return carregarFavoritos().some(jogo => jogo.id === id);
}

function atualizarContadores() {
    const favoritos = carregarFavoritos();

    document.getElementById("contador-favoritos").textContent =
        `${favoritos.length} ${favoritos.length === 1 ? "favorito" : "favoritos"}`;

    document.getElementById("contador-resultados").textContent =
        `${jogosExibidos.length} ${jogosExibidos.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;
}

function alternarFavorito(jogo) {
    let favoritos = carregarFavoritos();

    if (jogoFavoritado(jogo.id)) {
        favoritos = favoritos.filter(item => item.id !== jogo.id);
    } else {
        favoritos.push(jogo);
    }

    salvarFavoritos(favoritos);
    atualizarContadores();

    renderizarJogos(mostrarFavoritos ? carregarFavoritos() : jogosAtuais);
}


// FILTROS, ORDENACAO E PERFIL
function obterFiltros() {
    return {
        genero: document.getElementById("genero").value,
        plataforma: document.getElementById("plataforma").value,
        preco: document.getElementById("preco").value,
        modo: document.getElementById("modo").value,
        dificuldade: document.getElementById("dificuldade").value,
        duracao: document.getElementById("duracao").value,
        classificacao: document.getElementById("classificacao").value
    };
}

function obterJogosVisiveis(jogos) {
    const busca = document.getElementById("busca-nome").value
        .trim()
        .toLocaleLowerCase("pt-BR");

    const lista = jogos.filter(jogo =>
        !busca || formatarTexto(jogo.nome).toLocaleLowerCase("pt-BR").includes(busca)
    );

    const ordem = document.getElementById("ordenacao").value;

    if (ordem === "az") {
        lista.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    }

    if (ordem === "compatibilidade") {
        lista.sort((a, b) => (b.pontuacao || 0) - (a.pontuacao || 0));
    }

    return lista;
}

function atualizarPerfil(jogos) {
    const filtros = obterFiltros();
    const ativos = [];

    const nomes = {
        genero: "Gênero",
        plataforma: "Plataforma",
        preco: "Preço",
        modo: "Modo",
        dificuldade: "Dificuldade",
        duracao: "Duração",
        classificacao: "Classificação máxima"
    };

    Object.entries(filtros).forEach(([chave, valor]) => {
        if (valor !== "qualquer") {
            let exibicao = valor === "gratuito"
                ? "Gratuito"
                : valor === "pago"
                    ? "Pago"
                    : formatarTexto(valor);

            if (chave === "plataforma") {
                exibicao = nomePlataforma(valor);
            }

            if (chave === "classificacao") {
                exibicao = valor === "livre" ? "Livre" : `${valor} anos`;
            }

            ativos.push(`
                <span class="perfil-tag">
                    <strong>${nomes[chave]}:</strong>
                    ${escaparHTML(exibicao)}
                </span>
            `);
        }
    });

    const perfil = document.getElementById("perfil-conteudo");

    perfil.innerHTML = `
        <div class="perfil-resumo">
            <div>
                <strong>${jogos.length}</strong>
                <span>jogos encontrados</span>
            </div>
            <div>
                <strong>${jogos.length ? Math.round(jogos.reduce((s, j) => s + (j.pontuacao || 0), 0) / jogos.length) : 0}%</strong>
                <span>compatibilidade média</span>
            </div>
        </div>

        <div class="perfil-tags">
            ${ativos.length
                ? ativos.join("")
                : '<span class="perfil-vazio">Nenhuma preferência específica selecionada. Explore todo o catálogo!</span>'
            }
        </div>
    `;
}


// CARDS E RESULTADOS
function exibirMensagem(titulo, mensagem, mostrarBotao) {
    const lista = document.getElementById("lista-resultados");

    lista.innerHTML = `
        <div class="mensagem-inicial mensagem-resultados">
            <span class="icone-inicial">⌕</span>
            <h3>${titulo}</h3>
            <p>${mensagem}</p>
            ${mostrarBotao
                ? `
                    <button class="botao-limpar-mensagem">
                        ${icone("busca")}
                        Limpar filtros
                    </button>
                `
                : ""
            }
        </div>
    `;
}


function renderizarJogos(jogos) {
    const lista = document.getElementById("lista-resultados");

    lista.innerHTML = "";

    const organizados = obterJogosVisiveis(jogos);

    jogosExibidos = organizados;

    atualizarContadores();
    atualizarPerfil(organizados);

    if (!organizados.length) {
        if (mostrarFavoritos) {
            exibirMensagem(
                "Você ainda não tem favoritos.",
                "Clique no coração de um jogo para adicioná-lo à sua lista.",
                false
            );
        } else {
            exibirMensagem(
                "Nenhum jogo encontrado.",
                "Experimente alterar suas preferências ou limpar os filtros.",
                true
            );
        }

        atualizarComparador();
        return;
    }

    organizados.forEach(jogo => {
        const card = document.createElement("article");

        card.className = "card-jogo";
        card.tabIndex = 0;
        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            `Ver detalhes de ${formatarTexto(jogo.nome)}`
        );

        card.addEventListener("click", () => abrirDetalhesJogo(jogo));

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                abrirDetalhesJogo(jogo);
            }
        });

        const nomeArquivo = encodeURIComponent(jogo.nome);
        const caminhoCapa = `assets/capas/${nomeArquivo}.jpg`;

        const generos = String(jogo.generos || "[]")
            .replace(/[\[\]]/g, "")
            .split(",")
            .map(g => g.trim())
            .filter(Boolean);

        const etiquetas = generos.map(g =>
            `<span class="etiqueta-genero">${escaparHTML(formatarTexto(g))}</span>`
        ).join("");

        const favoritado = jogoFavoritado(jogo.id);

        const pontuacao = Number.isFinite(jogo.pontuacao)
            ? `
                <div class="pontuacao-card">
                    <span>
                        ${icone("compatibilidade")}
                        Compatibilidade
                    </span>

                    <strong>${jogo.pontuacao}%</strong>

                    <div class="barra-pontuacao">
                        <i style="width:${jogo.pontuacao}%"></i>
                    </div>
                </div>
            `
            : "";

        card.innerHTML = `
            <div class="imagem-jogo">
                <img
                    src="${caminhoCapa}"
                    alt="Capa de ${escaparHTML(formatarTexto(jogo.nome))}"
                >
            </div>

            <button
                class="botao-favorito ${favoritado ? "favoritado" : ""}"
                aria-label="${favoritado ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
                title="${favoritado ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
            >
                ${icone("coracao")}
            </button>

            <div class="informacoes-card">

                <div class="generos-card">
                    ${icone("tag")}
                    ${etiquetas}
                </div>

                <p class="plataforma-card">
                    <span class="texto-plataforma">
                        ${icone("plataforma")}
                        Plataforma
                    </span>

                    <strong>
                        ${escaparHTML(
                            jogo.plataforma === "qualquer"
                                ? "Todas"
                                : nomePlataforma(jogo.plataforma)
                        )}
                    </strong>
                </p>

                ${pontuacao}

            </div>
        `;

        const imagem = card.querySelector(".imagem-jogo img");

        imagem.addEventListener("error", function () {
            this.style.display = "none";

            this.parentElement.classList.add("capa-indisponivel");

            this.parentElement.innerHTML = `
                <span>${escaparHTML(formatarTexto(jogo.nome))}</span>
            `;
        }, { once: true });

        card.querySelector(".botao-favorito").addEventListener("click", event => {
            event.stopPropagation();
            alternarFavorito(jogo);
        });

        lista.appendChild(card);
    });

    atualizarComparador();
}


// BUSCA PRINCIPAL
async function realizarBusca() {
    const filtros = obterFiltros();

    const lista = document.getElementById("lista-resultados");

    mostrarFavoritos = false;

    document.getElementById("mostrar-favoritos").innerHTML =
        `${icone("coracao")} Ver favoritos`;

    lista.innerHTML = `
        <p class="mensagem-carregando">
            Consultando a inteligência do GameFinder...
        </p>
    `;

    try {
        jogosAtuais = await buscarJogos(
            filtros.genero,
            filtros.plataforma,
            filtros.preco,
            filtros.modo,
            filtros.dificuldade,
            filtros.duracao,
            filtros.classificacao
        );

        document.getElementById("resultados").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        renderizarJogos(jogosAtuais);

    } catch (erro) {
        console.error("Erro ao buscar jogos:", erro);

        lista.innerHTML = `
            <p class="mensagem-carregando">
                Não foi possível consultar o banco Prolog.
                Confira o console para ver o erro.
            </p>
        `;
    }
}

function limparFiltros() {
    [
        "genero",
        "plataforma",
        "preco",
        "modo",
        "dificuldade",
        "duracao",
        "classificacao"
    ].forEach(id => {
        document.getElementById(id).value = "qualquer";
    });

    document.getElementById("busca-nome").value = "";
    document.getElementById("ordenacao").value = "compatibilidade";

    realizarBusca();
}


// SURPREENDA-ME
function surpreender() {
    if (!jogosAtuais.length) {
        alert("Faça uma busca primeiro para que o GameFinder possa escolher entre os jogos compatíveis.");
        return;
    }

    const candidatos = obterJogosVisiveis(jogosAtuais);

    if (!candidatos.length) {
        alert("Nenhum jogo disponível com a busca por nome atual.");
        return;
    }

    const escolhido = candidatos[Math.floor(Math.random() * candidatos.length)];

    abrirDetalhesJogo(escolhido);
}


// COMPARADOR
function atualizarComparador() {
    const selectA = document.getElementById("comparar-a");
    const selectB = document.getElementById("comparar-b");

    if (!selectA || !selectB) return;

    const anteriorA = selectA.value;
    const anteriorB = selectB.value;

    const opcoes = jogosAtuais.map(j =>
        `<option value="${j.id}">${escaparHTML(formatarTexto(j.nome))}</option>`
    ).join("");

    const vazio = '<option value="">Selecione um jogo</option>';

    selectA.innerHTML = vazio + opcoes;
    selectB.innerHTML = vazio + opcoes;

    if (jogosAtuais.some(j => j.id === anteriorA)) {
        selectA.value = anteriorA;
    }

    if (jogosAtuais.some(j => j.id === anteriorB)) {
        selectB.value = anteriorB;
    }
}

async function compararJogos() {
    const idA = document.getElementById("comparar-a").value;
    const idB = document.getElementById("comparar-b").value;

    const resultado = document.getElementById("resultado-comparacao");

    if (!idA || !idB) {
        resultado.innerHTML = "<p>Selecione dois jogos para iniciar a comparação.</p>";
        return;
    }

    if (idA === idB) {
        resultado.innerHTML = "<p>Escolha dois jogos diferentes.</p>";
        return;
    }

    resultado.innerHTML = `
        <p class="mensagem-carregando">
            Comparando jogos...
        </p>
    `;

    try {
        const [a, b] = await Promise.all([
            buscarDetalhesJogo(idA),
            buscarDetalhesJogo(idB)
        ]);

        const jogoA = jogosAtuais.find(j => j.id === idA) ||
            carregarFavoritos().find(j => j.id === idA);

        const jogoB = jogosAtuais.find(j => j.id === idB) ||
            carregarFavoritos().find(j => j.id === idB);

        const campo = (rotulo, valorA, valorB) => `
            <tr>
                <th>${rotulo}</th>
                <td>${escaparHTML(valorA)}</td>
                <td>${escaparHTML(valorB)}</td>
            </tr>
        `;

        resultado.innerHTML = `
            <div class="tabela-comparacao-wrap">
                <table class="tabela-comparacao">
                    <thead>
                        <tr>
                            <th>Característica</th>
                            <th>${escaparHTML(formatarTexto(jogoA?.nome || "Jogo A"))}</th>
                            <th>${escaparHTML(formatarTexto(jogoB?.nome || "Jogo B"))}</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${campo(
                            "Gêneros",
                            (jogoA?.generos || "").replace(/[\[\]]/g, "").replaceAll(",", ", "),
                            (jogoB?.generos || "").replace(/[\[\]]/g, "").replaceAll(",", ", ")
                        )}

                        ${campo(
                            "Modos",
                            a.modos.replace(/[\[\]]/g, "").replaceAll(",", ", "),
                            b.modos.replace(/[\[\]]/g, "").replaceAll(",", ", ")
                        )}

                        ${campo(
                            "Dificuldade",
                            formatarTexto(a.dificuldade),
                            formatarTexto(b.dificuldade)
                        )}

                        ${campo(
                            "Duração",
                            formatarTexto(a.duracao),
                            formatarTexto(b.duracao)
                        )}

                        ${campo(
                            "Classificação",
                            a.classificacao === "livre" ? "Livre" : `${a.classificacao} anos`,
                            b.classificacao === "livre" ? "Livre" : `${b.classificacao} anos`
                        )}

                        ${campo(
                            "Compatibilidade",
                            jogoA?.pontuacao != null ? `${jogoA.pontuacao}%` : "—",
                            jogoB?.pontuacao != null ? `${jogoB.pontuacao}%` : "—"
                        )}
                    </tbody>
                </table>
            </div>
        `;

    } catch (erro) {
        console.error(erro);
        resultado.innerHTML = "<p>Não foi possível comparar os jogos.</p>";
    }
}


// DETALHES, JUSTIFICATIVA E JOGOS SEMELHANTES
function formatarMotivos(motivos, generoSolicitado) {
    if (!motivos || !generoSolicitado || generoSolicitado === "qualquer") {
        return "";
    }

    const nomes = {
        rpg: "RPG",
        mundo_aberto: "Mundo Aberto",
        quebra_cabeca: "Quebra-cabeça",
        roguelike: "Roguelike"
    };

    const encontrados = [...motivos.matchAll(/genero_relacionado\(([^()]+)\)/g)];

    if (!encontrados.length) {
        return "";
    }

    const relacionados = encontrados.map(item =>
        nomes[item[1].trim()] || formatarTexto(item[1].trim())
    );

    const solicitado = nomes[generoSolicitado] || formatarTexto(generoSolicitado);

    const lista = relacionados.length === 1
        ? relacionados[0]
        : relacionados.slice(0, -1).join(", ") + " e " + relacionados.at(-1);

    return `
        <p>
            Você escolheu <strong>${escaparHTML(solicitado)}</strong>,
            mas este jogo apresenta ${escaparHTML(lista)}.
            Esse gênero é relacionado à sua escolha e amplia as possibilidades de descoberta.
        </p>
    `;
}

async function abrirDetalhesJogo(jogo) {
    const modal = document.getElementById("modal-jogo");
    const detalhes = document.getElementById("detalhes-jogo");

    modal.style.display = "flex";

    detalhes.innerHTML = `
        <p>Carregando detalhes...</p>
    `;

    try {
        const dados = await buscarDetalhesJogo(jogo.id);

        if (!dados) {
            detalhes.innerHTML = `
                <p>Não foi possível encontrar os detalhes deste jogo.</p>
            `;
            return;
        }

        const plataforma = jogo.plataforma || "qualquer";

        const nomeArquivo = encodeURIComponent(jogo.nome);

        const caminhoCapa = `assets/capas/${nomeArquivo}.jpg`;
        const caminhoContracapa = `assets/contracapas/${nomeArquivo}.jpg`;

        const precos = plataforma === "qualquer"
            ? dados.precosLista
            : dados.precosLista.filter(p => p.plataforma === plataforma);

        const textoPrecos = precos.length
            ? precos.map(p => `
                <div class="linha-preco">
                    ${icone("preco")}
                    <span>${nomePlataforma(p.plataforma)}</span>
                    <strong>${p.preco === "pago" ? "Pago" : "Gratuito"}</strong>
                </div>
            `).join("")
            : "<p>Preço não informado para esta plataforma.</p>";

        const motivos = formatarMotivos(jogo.motivos, jogo.generoSolicitado);

        let semelhantes = [];

        try {
            semelhantes = await buscarJogosSemelhantes(jogo.id);
        } catch (erro) {
            console.warn("Não foi possível carregar jogos semelhantes:", erro);
        }

        const htmlSemelhantes = semelhantes.length
            ? semelhantes.map(item => {
                const nome = formatarTexto(item.nome);

                return `
                    <button class="jogo-semelhante" data-id="${item.id}">
                        <span>${escaparHTML(nome)}</span>
                        <small>Similaridade: ${item.pontos} pontos</small>
                    </button>
                `;
            }).join("")
            : "<p>Não encontramos outros jogos suficientemente semelhantes.</p>";

        detalhes.innerHTML = `
            <div class="modal-capa">
                <img
                    src="${caminhoContracapa}"
                    alt="Imagem de ${escaparHTML(formatarTexto(jogo.nome))}"
                >
            </div>

            <h2 class="titulo-modal-jogo">
                ${icone("modo")}
                ${escaparHTML(formatarTexto(jogo.nome))}
            </h2>

            <div class="modal-informacoes">

                <p class="modal-info-linha">
                    ${icone("tag")}
                    <strong>Gêneros:</strong>
                    <span>
                        ${escaparHTML(
                            String(jogo.generos || "Não informado")
                                .replace(/[\[\]]/g, "")
                                .replaceAll(",", ", ")
                        )}
                    </span>
                </p>

                <p class="modal-info-linha">
                    ${icone("modo")}
                    <strong>Modos de jogo:</strong>
                    <span>
                        ${escaparHTML(
                            formatarTexto(
                                dados.modos.replace(/[\[\]]/g, "").replaceAll(",", ", ")
                            )
                        )}
                    </span>
                </p>

                <p class="modal-info-linha">
                    ${icone("dificuldade")}
                    <strong>Dificuldade:</strong>
                    <span>${escaparHTML(formatarTexto(dados.dificuldade))}</span>
                </p>

                <p class="modal-info-linha">
                    ${icone("duracao")}
                    <strong>Duração:</strong>
                    <span>${escaparHTML(formatarTexto(dados.duracao))}</span>
                </p>

                <p class="modal-info-linha">
                    ${icone("classificacao")}
                    <strong>Classificação indicativa:</strong>
                    <span>
                        ${dados.classificacao === "livre"
                            ? "Livre"
                            : `${escaparHTML(dados.classificacao)} anos`
                        }
                    </span>
                </p>

            </div>

            ${Number.isFinite(jogo.pontuacao) ? `
                <div class="modal-compatibilidade">
                    <strong>
                        ${icone("compatibilidade")}
                        Compatibilidade: ${jogo.pontuacao}%
                    </strong>

                    <div class="barra-pontuacao">
                        <i style="width:${jogo.pontuacao}%"></i>
                    </div>
                </div>
            ` : ""}

            ${motivos ? `
                <div class="secao-motivos">
                    <h3>
                        ${icone("tag")}
                        Por que este jogo foi recomendado?
                    </h3>

                    ${motivos}
                </div>
            ` : ""}

            <div class="secao-precos">
                <h3>
                    ${icone("preco")}
                    Preços por plataforma
                </h3>

                ${textoPrecos}
            </div>

            <div class="secao-semelhantes">
                <h3>
                    ${icone("semelhante")}
                    Se você gostou deste jogo...
                </h3>

                <div class="lista-semelhantes">
                    ${htmlSemelhantes}
                </div>
            </div>
        `;

        const imagemContracapa = detalhes.querySelector(".modal-capa img");

        imagemContracapa.addEventListener("error", function () {
            if (!this.dataset.tentouCapa) {
                this.dataset.tentouCapa = "sim";
                this.src = caminhoCapa;
            } else {
                this.parentElement.style.display = "none";
            }
        });

        detalhes.querySelectorAll(".jogo-semelhante").forEach(botao => {
            botao.addEventListener("click", () => {
                const semelhante = semelhantes.find(item =>
                    item.id === botao.dataset.id
                );

                if (semelhante) {
                    buscarGenerosJogo(semelhante.id).then(generos => {
                        abrirDetalhesJogo({
                            ...semelhante,
                            generos: generos,
                            motivos: "[]",
                            plataforma: "qualquer",
                            generoSolicitado: "qualquer"
                        });
                    });
                }
            });
        });

    } catch (erro) {
        console.error("Erro ao carregar detalhes:", erro);

        detalhes.innerHTML = `
            <p>Ocorreu um erro ao carregar os detalhes.</p>
        `;
    }
}


// CONFIGURAR ICONES DOS BOTOES
function configurarIconesBotoes() {
    document.getElementById("buscar").innerHTML = `
        ${icone("busca")}
        Encontrar jogos
        <span>→</span>
    `;

    document.getElementById("surpreenda-me").innerHTML = `
        ${icone("surpresa")}
        Surpreenda-me!
    `;

    document.getElementById("limpar-filtros").innerHTML = `
        ${icone("fechar")}
        Limpar filtros
    `;

    document.getElementById("mostrar-favoritos").innerHTML = `
        ${icone("coracao")}
        Ver favoritos
    `;

    document.getElementById("comparar-jogos").innerHTML = `
        ${icone("comparar")}
        Comparar jogos
    `;

    document.getElementById("fechar-modal").innerHTML = icone("fechar");
}


// INICIALIZACAO
document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("buscar");
    const lista = document.getElementById("lista-resultados");
    const modal = document.getElementById("modal-jogo");

    configurarIconesBotoes();

    carregarProlog()
        .then(() => console.log("GameFinder pronto para recomendar jogos!"))
        .catch(erro => console.error("Não foi possível iniciar o GameFinder:", erro));

    atualizarContadores();
    atualizarComparador();

    botao.addEventListener("click", realizarBusca);

    document.getElementById("limpar-filtros")
        .addEventListener("click", limparFiltros);

    document.getElementById("surpreenda-me")
        .addEventListener("click", surpreender);

    document.getElementById("comparar-jogos")
        .addEventListener("click", compararJogos);

    document.getElementById("mostrar-favoritos")
        .addEventListener("click", function () {
            mostrarFavoritos = !mostrarFavoritos;

            this.innerHTML = mostrarFavoritos
                ? `${icone("busca")} Voltar aos resultados`
                : `${icone("coracao")} Ver favoritos`;

            renderizarJogos(
                mostrarFavoritos ? carregarFavoritos() : jogosAtuais
            );
        });

    document.getElementById("ordenacao")
        .addEventListener("change", () => {
            renderizarJogos(
                mostrarFavoritos ? carregarFavoritos() : jogosAtuais
            );
        });

    document.getElementById("busca-nome")
        .addEventListener("input", () => {
            renderizarJogos(
                mostrarFavoritos ? carregarFavoritos() : jogosAtuais
            );
        });

    lista.addEventListener("click", event => {
        if (event.target.closest(".botao-limpar-mensagem")) {
            limparFiltros();
        }
    });

    document.getElementById("fechar-modal")
        .addEventListener("click", () => {
            modal.style.display = "none";
        });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            modal.style.display = "none";
        }
    });
});
