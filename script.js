/* =========================================
1. BASE DE DADOS DOS EQUIPAMENTOS (PLANTA)
========================================= */

const equipamentos = [
    {
        codigo: "R-01",
        nome: "Robô Solda Ponto KUKA KR-210",
        fabricante: "KUKA Robotics",
        modelo: "KR-210 R2700 Extra",
        setor: "Solda Ponto",
        estado: "Falha",
        temperatura: 94,
        oee: 61.5,
        vibracao: 4.2,
        corrente: 148.6,
        ciclos: 482310,
        ultimaManutencao: "18/10/2026",
        descricao: "Sobreaquecimento crítico no transformador de solda (94°C). Bloqueio automático acionado.",
        historico: [
            { data: "30/11/2026 19:42", tipo: "Falha", evento: "Bloqueio térmico automático acionado (94°C no transformador)." },
            { data: "30/11/2026 18:15", tipo: "Atenção", evento: "Pico de corrente elétrica acima de 140A durante solda de longarina." },
            { data: "25/11/2026 14:00", tipo: "OK", evento: "Inspeção de rotina dos eletrodos concluída sem anomalias." }
        ]
    },
    {
        codigo: "R-02",
        nome: "Robô Solda MIG ABB IRB-2600",
        fabricante: "ABB Robotics",
        modelo: "IRB 2600-20/1.65",
        setor: "Solda MIG",
        estado: "Atenção",
        temperatura: 76,
        oee: 85.0,
        vibracao: 3.1,
        corrente: 96.4,
        ciclos: 319450,
        ultimaManutencao: "02/11/2026",
        descricao: "Oscilação na vazão do gás de proteção e proximidade do limite térmico (76°C).",
        historico: [
            { data: "30/11/2026 19:10", tipo: "Atenção", evento: "Vazão de argônio oscilando entre 11 e 16 L/min." },
            { data: "29/11/2026 22:30", tipo: "Atenção", evento: "Temperatura da tocha se aproximando da faixa de alerta (76°C)." },
            { data: "20/11/2026 09:20", tipo: "OK", evento: "Troca preventiva de bico de contato realizada." }
        ]
    },
    {
        codigo: "P-04",
        nome: "Prensa Hidráulica Schuler 800T",
        fabricante: "Schuler Pressen",
        modelo: "HPD 800-3200",
        setor: "Estamparia",
        estado: "Falha",
        temperatura: 88,
        oee: 54.0,
        vibracao: 6.8,
        corrente: 215.0,
        ciclos: 612890,
        ultimaManutencao: "11/10/2026",
        descricao: "Queda abrupta de pressão no circuito hidráulico aguardando avaliação.",
        historico: [
            { data: "30/11/2026 19:25", tipo: "Falha", evento: "Pressão principal caiu abaixo de 120 bar; prensa parada por segurança." },
            { data: "30/11/2026 17:40", tipo: "Atenção", evento: "Vibração elevada detectada na unidade hidráulica (6.8 mm/s)." },
            { data: "15/11/2026 11:00", tipo: "OK", evento: "Análise de viscosidade do óleo hidráulico aprovada." }
        ]
    },
    {
        codigo: "R-05",
        nome: "Robô Solda Ponto FANUC R-2000iC",
        fabricante: "FANUC",
        modelo: "R-2000iC/210F",
        setor: "Solda Ponto",
        estado: "OK",
        temperatura: 58,
        oee: 94.8,
        vibracao: 1.4,
        corrente: 82.1,
        ciclos: 274120,
        ultimaManutencao: "14/11/2026",
        descricao: "Operando dentro dos parâmetros ideais.",
        historico: [
            { data: "30/11/2026 18:00", tipo: "OK", evento: "Check-up automático de telemetria dentro da meta de OEE." },
            { data: "14/11/2026 15:30", tipo: "OK", evento: "Lubrificação dos eixos 1 a 6 finalizada." }
        ]
    },
    {
        codigo: "PT-02",
        nome: "Cabine Pintura Eletrostática Dürr",
        fabricante: "Dürr Systems",
        modelo: "EcoPaint Booth Pro",
        setor: "Pintura",
        estado: "OK",
        temperatura: 26,
        oee: 91.5,
        vibracao: 0.9,
        corrente: 64.5,
        ciclos: 198600,
        ultimaManutencao: "21/11/2026",
        descricao: "Pressão positiva de cabine e exaustão estabilizadas.",
        historico: [
            { data: "30/11/2026 16:45", tipo: "OK", evento: "Filtros de exaustão com diferencial de pressão normal." },
            { data: "21/11/2026 10:15", tipo: "OK", evento: "Calibração dos atomizadores eletrostáticos concluída." }
        ]
    },
    {
        codigo: "R-08",
        nome: "Robô Solda MIG Yaskawa Motoman",
        fabricante: "Yaskawa Motoman",
        modelo: "AR2010",
        setor: "Solda MIG",
        estado: "Atenção",
        temperatura: 71,
        oee: 85.4,
        vibracao: 2.7,
        corrente: 91.8,
        ciclos: 493000,
        ultimaManutencao: "28/10/2026",
        descricao: "Contador atingiu 98,6% da vida útil preventiva do redutor do eixo 3.",
        historico: [
            { data: "30/11/2026 18:50", tipo: "Atenção", evento: "Alerta preditivo: restam 7.000 ciclos para revisão do eixo 3." },
            { data: "24/11/2026 13:10", tipo: "OK", evento: "Verificação de folga mecânica sem desgaste crítico." }
        ]
    }
];


/* =========================================
2. ESTADO GLOBAL DA APLICAÇÃO
========================================= */

const estadoApp = {
    telaAtual: "monitoramento",
    ativoSelecionado: "R-01",
    filtros: {
        termoBusca: "",
        setor: "todos",
        estado: "todos"
    }
};


/* =========================================
3. REFERÊNCIAS DO DOM
========================================= */

// Navegação e Telas
const botoesMenu = document.querySelectorAll(".item-menu");
const secoesTela = document.querySelectorAll(".tela");

// Tela 1 — Monitoramento
const elGradeEquipamentos = document.getElementById("grade-equipamentos");
const elEstadoVazio = document.getElementById("estado-vazio");
const elTotalEquipamentos = document.getElementById("total-equipamentos");

const elValorOee = document.getElementById("valor-oee");
const elTotalOk = document.getElementById("total-ok");
const elTotalAtencao = document.getElementById("total-atencao");
const elTotalFalha = document.getElementById("total-falha");

const elBannerAlerta = document.getElementById("banner-alerta");
const elAlertaTitulo = document.getElementById("alerta-titulo");
const elAlertaDescricao = document.getElementById("alerta-descricao");
const elBtnAlertaInspecionar = document.getElementById("btn-alerta-inspecionar");
const elBtnAlertaOs = document.getElementById("btn-alerta-os");

const elCampoPesquisa = document.getElementById("campo-pesquisa");
const elFiltroSetor = document.getElementById("filtro-setor");
const elBtnLimparFiltros = document.getElementById("btn-limpar-filtros");
const elBtnRedefinirFiltros = document.getElementById("btn-redefinir-filtros");
const botoesEstado = document.querySelectorAll(".filtro-status");

// Tela 2 — Detalhes do Ativo
const elSeletorAtivoDetalhes = document.getElementById("seletor-ativo-detalhes");
const elBtnVoltarMonitoramento = document.getElementById("btn-voltar-monitoramento");
const elResumoAtivoCard = document.getElementById("resumo-ativo-card");
const elDetalheCodigo = document.getElementById("detalhe-codigo");
const elDetalheBadge = document.getElementById("detalhe-badge");
const elDetalheSetor = document.getElementById("detalhe-setor");
const elDetalheNome = document.getElementById("detalhe-nome");
const elDetalheDescricao = document.getElementById("detalhe-descricao");
const elBtnDetalheAbrirOs = document.getElementById("btn-detalhe-abrir-os");

const elDetalheTemp = document.getElementById("detalhe-temp");
const elDetalheOee = document.getElementById("detalhe-oee");
const elDetalheVibracao = document.getElementById("detalhe-vibracao");
const elDetalheCorrente = document.getElementById("detalhe-corrente");
const elDetalheCiclos = document.getElementById("detalhe-ciclos");

const elTabelaFichaTecnica = document.getElementById("tabela-ficha-tecnica");
const elDetalheHistorico = document.getElementById("detalhe-historico");

// Tela 3 — Preview da pré-seleção (será substituído na Etapa 4)
const elOsAtivoPreselecionado = document.getElementById("os-ativo-preselecionado");


/* =========================================
4. FUNÇÕES AUXILIARES
========================================= */

function normalizarTexto(texto) {
    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function obterClasseEstado(estado) {
    if (estado === "Falha") return "falha";
    if (estado === "Atenção") return "atencao";
    return "ok";
}

function formatarPercentual(valor) {
    return `${valor.toFixed(1).replace(".", ",")}%`;
}

function formatarOeeCartao(valor) {
    const texto = Number.isInteger(valor)
        ? String(valor)
        : valor.toFixed(1).replace(".", ",");
    return `${texto}%`;
}

function buscarEquipamentoPorCodigo(codigo) {
    return equipamentos.find((item) => item.codigo === codigo) || equipamentos[0];
}


/* =========================================
5. NAVEGAÇÃO ENTRE TELAS
========================================= */

function navegarParaTela(nomeTela) {
    estadoApp.telaAtual = nomeTela;

    secoesTela.forEach((secao) => {
        const ativa = secao.dataset.tela === nomeTela;
        secao.hidden = !ativa;
    });

    botoesMenu.forEach((botao) => {
        const ativo = botao.dataset.tela === nomeTela;
        botao.classList.toggle("ativo", ativo);
        if (ativo) {
            botao.setAttribute("aria-current", "page");
        } else {
            botao.removeAttribute("aria-current");
        }
    });

    if (nomeTela === "detalhes") {
        renderizarDetalhesAtivo(estadoApp.ativoSelecionado);
    }

    if (nomeTela === "ordens" && elOsAtivoPreselecionado) {
        const ativo = buscarEquipamentoPorCodigo(estadoApp.ativoSelecionado);
        elOsAtivoPreselecionado.textContent =
            `Ativo pronto para abertura de OS: ${ativo.codigo} — ${ativo.nome} (${ativo.setor}).`;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirDetalhesDoAtivo(codigo) {
    estadoApp.ativoSelecionado = codigo;
    navegarParaTela("detalhes");
}

function abrirOsParaAtivo(codigo) {
    estadoApp.ativoSelecionado = codigo;
    navegarParaTela("ordens");
}


/* =========================================
6. TELA 1 — INDICADORES E CARTÕES
========================================= */

function atualizarIndicadores() {
    const total = equipamentos.length;
    const somaOee = equipamentos.reduce((acumulador, item) => acumulador + item.oee, 0);
    const mediaOee = total > 0 ? somaOee / total : 0;

    const qtdOk = equipamentos.filter((item) => item.estado === "OK").length;
    const qtdAtencao = equipamentos.filter((item) => item.estado === "Atenção").length;
    const qtdFalha = equipamentos.filter((item) => item.estado === "Falha").length;

    elValorOee.textContent = formatarPercentual(mediaOee);
    elTotalOk.textContent = String(qtdOk);
    elTotalAtencao.textContent = String(qtdAtencao);
    elTotalFalha.textContent = String(qtdFalha);

    atualizarBannerAlerta();
}

function atualizarBannerAlerta() {
    const ativoCritico = equipamentos.find((item) => item.estado === "Falha");

    if (!ativoCritico) {
        elBannerAlerta.hidden = true;
        elBannerAlerta.style.display = "none";
        return;
    }

    elBannerAlerta.hidden = false;
    elBannerAlerta.style.display = "";
    elAlertaTitulo.textContent = `${ativoCritico.nome} (${ativoCritico.codigo}) — ${ativoCritico.setor}`;
    elAlertaDescricao.textContent = ativoCritico.descricao;
    elBtnAlertaInspecionar.dataset.ativo = ativoCritico.codigo;
    elBtnAlertaOs.dataset.ativo = ativoCritico.codigo;
}

function criarCartaoEquipamento(equipamento) {
    const classeEstado = obterClasseEstado(equipamento.estado);

    const artigo = document.createElement("article");
    artigo.className = `cartao-maquina ${classeEstado}`;
    artigo.dataset.codigo = equipamento.codigo;
    artigo.dataset.setor = equipamento.setor;
    artigo.dataset.estado = equipamento.estado;

    const topo = document.createElement("div");
    topo.className = "topo-maquina";

    const codigo = document.createElement("span");
    codigo.className = "codigo-maquina";
    codigo.textContent = equipamento.codigo;

    const badge = document.createElement("span");
    badge.className = `badge-status ${classeEstado}`;
    badge.textContent = `● ${equipamento.estado.toUpperCase()}`;

    topo.append(codigo, badge);

    const titulo = document.createElement("h3");
    titulo.textContent = equipamento.nome;

    const setor = document.createElement("span");
    setor.className = "setor-maquina";
    setor.textContent = `Setor: ${equipamento.setor}`;

    const descricao = document.createElement("p");
    descricao.className = "descricao-maquina";
    descricao.textContent = equipamento.descricao;

    const dados = document.createElement("div");
    dados.className = "dados-maquina";

    const metricas = [
        { rotulo: "TEMP.", valor: `${equipamento.temperatura}°C`, alerta: equipamento.estado === "Falha" },
        { rotulo: "OEE", valor: formatarOeeCartao(equipamento.oee), alerta: false },
        { rotulo: "VIBRAÇÃO", valor: String(equipamento.vibracao), alerta: false }
    ];

    metricas.forEach((metrica) => {
        const caixa = document.createElement("div");

        const rotulo = document.createElement("span");
        rotulo.textContent = metrica.rotulo;

        const valor = document.createElement("strong");
        valor.textContent = metrica.valor;
        if (metrica.alerta) {
            valor.className = "valor-falha";
        }

        caixa.append(rotulo, valor);
        dados.appendChild(caixa);
    });

    const acoes = document.createElement("div");
    acoes.className = "acoes-maquina";

    const btnDetalhes = document.createElement("button");
    btnDetalhes.type = "button";
    btnDetalhes.className = "botao-detalhes";
    btnDetalhes.dataset.acao = "detalhes";
    btnDetalhes.dataset.ativo = equipamento.codigo;
    btnDetalhes.textContent = "Detalhes";

    const btnAbrirOs = document.createElement("button");
    btnAbrirOs.type = "button";
    btnAbrirOs.className = equipamento.estado === "Falha"
        ? "botao-abrir-os urgente"
        : "botao-abrir-os";
    btnAbrirOs.dataset.acao = "os";
    btnAbrirOs.dataset.ativo = equipamento.codigo;
    btnAbrirOs.textContent = "Abrir OS";

    acoes.append(btnDetalhes, btnAbrirOs);

    artigo.append(topo, titulo, setor, descricao, dados, acoes);
    return artigo;
}

function renderizarEquipamentos() {
    const termo = normalizarTexto(estadoApp.filtros.termoBusca);

    const listaFiltrada = equipamentos.filter((equipamento) => {
        const correspondeSetor =
            estadoApp.filtros.setor === "todos" || equipamento.setor === estadoApp.filtros.setor;

        const correspondeEstado =
            estadoApp.filtros.estado === "todos" || equipamento.estado === estadoApp.filtros.estado;

        const textoPesquisavel = normalizarTexto(
            `${equipamento.codigo} ${equipamento.nome} ${equipamento.setor} ${equipamento.descricao}`
        );
        const correspondeBusca = termo === "" || textoPesquisavel.includes(termo);

        return correspondeSetor && correspondeEstado && correspondeBusca;
    });

    elGradeEquipamentos.replaceChildren();

    const quantidade = listaFiltrada.length;
    elTotalEquipamentos.textContent =
        quantidade === 1 ? "1 ativo encontrado" : `${quantidade} ativos encontrados`;

    if (quantidade === 0) {
        elGradeEquipamentos.hidden = true;
        elGradeEquipamentos.style.display = "none";
        elEstadoVazio.hidden = false;
        return;
    }

    elGradeEquipamentos.hidden = false;
    elGradeEquipamentos.style.display = "";
    elEstadoVazio.hidden = true;

    const fragmento = document.createDocumentFragment();
    listaFiltrada.forEach((equipamento) => {
        fragmento.appendChild(criarCartaoEquipamento(equipamento));
    });

    elGradeEquipamentos.appendChild(fragmento);
}

function atualizarBotoesEstado(estadoAtivo) {
    botoesEstado.forEach((botao) => {
        const selecionado = botao.dataset.estado === estadoAtivo;
        botao.classList.toggle("ativo", selecionado);
        botao.setAttribute("aria-pressed", String(selecionado));
    });
}

function limparFiltros() {
    estadoApp.filtros.termoBusca = "";
    estadoApp.filtros.setor = "todos";
    estadoApp.filtros.estado = "todos";

    elCampoPesquisa.value = "";
    elFiltroSetor.value = "todos";
    atualizarBotoesEstado("todos");

    renderizarEquipamentos();
}


/* =========================================
7. TELA 2 — DETALHES DO ROBÔ / ATIVO
========================================= */

function popularSeletorAtivosDetalhes() {
    elSeletorAtivoDetalhes.replaceChildren();

    equipamentos.forEach((item) => {
        const opcao = document.createElement("option");
        opcao.value = item.codigo;
        opcao.textContent = `${item.codigo} — ${item.nome}`;
        elSeletorAtivoDetalhes.appendChild(opcao);
    });
}

function renderizarDetalhesAtivo(codigo) {
    const ativo = buscarEquipamentoPorCodigo(codigo);
    const classeEstado = obterClasseEstado(ativo.estado);

    estadoApp.ativoSelecionado = ativo.codigo;
    elSeletorAtivoDetalhes.value = ativo.codigo;

    // Resumo principal
    elResumoAtivoCard.className = `resumo-ativo ${classeEstado}`;
    elDetalheCodigo.textContent = ativo.codigo;
    elDetalheBadge.className = `badge-status ${classeEstado}`;
    elDetalheBadge.textContent = `● ${ativo.estado.toUpperCase()}`;
    elDetalheSetor.textContent = `Setor: ${ativo.setor}`;
    elDetalheNome.textContent = ativo.nome;
    elDetalheDescricao.textContent = ativo.descricao;

    elBtnDetalheAbrirOs.className = ativo.estado === "Falha"
        ? "botao-abrir-os urgente"
        : "botao-abrir-os";
    elBtnDetalheAbrirOs.dataset.ativo = ativo.codigo;

    // Telemetria completa (5 cartões)
    elDetalheTemp.textContent = `${ativo.temperatura}°C`;
    elDetalheTemp.className = ativo.estado === "Falha" ? "valor-falha" : "";
    elDetalheOee.textContent = formatarOeeCartao(ativo.oee);
    elDetalheVibracao.textContent = `${ativo.vibracao} mm/s`;
    elDetalheCorrente.textContent = `${ativo.corrente.toFixed(1).replace(".", ",")} A`;
    elDetalheCiclos.textContent = ativo.ciclos.toLocaleString("pt-BR");

    // Tabela semântica da ficha técnica
    const linhasFicha = [
        ["Código IoT", ativo.codigo],
        ["Equipamento", ativo.nome],
        ["Fabricante", ativo.fabricante],
        ["Modelo", ativo.modelo],
        ["Setor da Planta", ativo.setor],
        ["Estado Operacional", ativo.estado],
        ["Última Manutenção", ativo.ultimaManutencao]
    ];

    elTabelaFichaTecnica.replaceChildren();
    const fragTabela = document.createDocumentFragment();

    linhasFicha.forEach(([rotulo, valor]) => {
        const tr = document.createElement("tr");

        const th = document.createElement("th");
        th.scope = "row";
        th.textContent = rotulo;

        const td = document.createElement("td");
        td.textContent = valor;

        tr.append(th, td);
        fragTabela.appendChild(tr);
    });

    elTabelaFichaTecnica.appendChild(fragTabela);

    // Lista de histórico de eventos
    elDetalheHistorico.replaceChildren();
    const fragHistorico = document.createDocumentFragment();

    ativo.historico.forEach((registro) => {
        const classeTipo = obterClasseEstado(registro.tipo);

        const li = document.createElement("li");
        li.className = `item-historico ${classeTipo}`;

        const topo = document.createElement("div");
        topo.className = "historico-topo";

        const badge = document.createElement("span");
        badge.className = `badge-status ${classeTipo}`;
        badge.textContent = `● ${registro.tipo.toUpperCase()}`;

        const data = document.createElement("span");
        data.className = "historico-data";
        data.textContent = registro.data;

        topo.append(badge, data);

        const texto = document.createElement("p");
        texto.textContent = registro.evento;

        li.append(topo, texto);
        fragHistorico.appendChild(li);
    });

    elDetalheHistorico.appendChild(fragHistorico);
}


/* =========================================
8. EVENTOS DA APLICAÇÃO
========================================= */

// Navegação superior
botoesMenu.forEach((botao) => {
    botao.addEventListener("click", () => {
        navegarParaTela(botao.dataset.tela);
    });
});

// Filtros da Tela 1
elCampoPesquisa.addEventListener("input", (evento) => {
    estadoApp.filtros.termoBusca = evento.target.value;
    renderizarEquipamentos();
});

elFiltroSetor.addEventListener("change", (evento) => {
    estadoApp.filtros.setor = evento.target.value;
    renderizarEquipamentos();
});

botoesEstado.forEach((botao) => {
    botao.addEventListener("click", () => {
        estadoApp.filtros.estado = botao.dataset.estado;
        atualizarBotoesEstado(estadoApp.filtros.estado);
        renderizarEquipamentos();
    });
});

elBtnLimparFiltros.addEventListener("click", limparFiltros);
elBtnRedefinirFiltros.addEventListener("click", limparFiltros);

// Ações nos cartões da Tela 1 (delegação de eventos)
elGradeEquipamentos.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const { acao, ativo } = botao.dataset;
    if (acao === "detalhes") {
        abrirDetalhesDoAtivo(ativo);
    } else if (acao === "os") {
        abrirOsParaAtivo(ativo);
    }
});

// Ações no banner de alerta crítico
elBtnAlertaInspecionar.addEventListener("click", () => {
    abrirDetalhesDoAtivo(elBtnAlertaInspecionar.dataset.ativo);
});

elBtnAlertaOs.addEventListener("click", () => {
    abrirOsParaAtivo(elBtnAlertaOs.dataset.ativo);
});

// Controles da Tela 2 (Detalhes)
elSeletorAtivoDetalhes.addEventListener("change", (evento) => {
    renderizarDetalhesAtivo(evento.target.value);
});

elBtnVoltarMonitoramento.addEventListener("click", () => {
    navegarParaTela("monitoramento");
});

elBtnDetalheAbrirOs.addEventListener("click", () => {
    abrirOsParaAtivo(elBtnDetalheAbrirOs.dataset.ativo);
});


/* =========================================
9. INICIALIZAÇÃO
========================================= */

popularSeletorAtivosDetalhes();
atualizarIndicadores();
renderizarEquipamentos();
renderizarDetalhesAtivo(estadoApp.ativoSelecionado);