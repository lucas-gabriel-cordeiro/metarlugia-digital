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
/* =========================================================
   ETAPA 4 — MÓDULO DE ORDENS DE SERVIÇO (OS)
   Validação em tempo real • Rascunho localStorage • Proteção XSS
========================================================= */
(() => {
    const formOs = document.getElementById("form-os");
    if (!formOs) return;

    const CHAVE_RASCUNHO = "metalurgica_os_rascunho_v1";
    const CHAVE_LISTA_OS = "metalurgica_os_lista_v1";

    const el = {
        statusRascunho: document.getElementById("status-rascunho"),
        avisoPreselecao: document.getElementById("os-ativo-preselecionado"),
        feedbackSucesso: document.getElementById("feedback-os-sucesso"),
        equipamento: document.getElementById("os-equipamento"),
        prioridade: document.getElementById("os-prioridade"),
        solicitante: document.getElementById("os-solicitante"),
        tipo: document.getElementById("os-tipo"),
        email: document.getElementById("os-email"),
        telefone: document.getElementById("os-telefone"),
        diagnostico: document.getElementById("os-diagnostico"),
        contadorDiag: document.getElementById("contador-diagnostico"),
        btnLimpar: document.getElementById("btn-limpar-os"),
        contadorLista: document.getElementById("contador-lista-os"),
        listaVazia: document.getElementById("lista-os-vazia"),
        listaOs: document.getElementById("lista-os")
    };

    const ATIVOS_FALLBACK = [
        { id: "R-01", label: "R-01 — Robô Solda Ponto KUKA KR-210" },
        { id: "R-02", label: "R-02 — Robô Solda MIG ABB IRB-2600" },
        { id: "P-04", label: "P-04 — Prensa Hidráulica Schuler 800T" },
        { id: "R-05", label: "R-05 — Robô Solda Ponto FANUC R-2000iC" },
        { id: "PT-02", label: "PT-02 — Cabine Pintura Eletrostática Dürr" },
        { id: "R-08", label: "R-08 — Robô Solda MIG Yaskawa Motoman" }
    ];

    function sanitizar(valor) {
        return String(valor || "")
            .replace(/[<>]/g, "")
            .trim();
    }

    function lerLocal(chave, padrao) {
        try {
            const dado = localStorage.getItem(chave);
            return dado ? JSON.parse(dado) : padrao;
        } catch {
            return padrao;
        }
    }

    function salvarLocal(chave, valor) {
        try {
            localStorage.setItem(chave, JSON.stringify(valor));
        } catch {
            // Ignora caso o navegador bloqueie storage
        }
    }

    function dataHoraAtual() {
        const agora = new Date();
        return `${agora.toLocaleDateString("pt-BR")} às ${agora.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit"
        })}`;
    }

    /* 1. Popula o select de equipamentos reaproveitando a Tela 2 */
    function preencherSelectEquipamentos() {
        const seletorDetalhes = document.getElementById("seletor-ativo-detalhes");
        const opcoesOrigem = seletorDetalhes && seletorDetalhes.options.length > 0
            ? Array.from(seletorDetalhes.options).map((opt) => ({
                id: opt.value,
                label: opt.textContent
            }))
            : ATIVOS_FALLBACK;

        el.equipamento.replaceChildren();
        const padrao = document.createElement("option");
        padrao.value = "";
        padrao.textContent = "Selecione um equipamento...";
        el.equipamento.appendChild(padrao);

        opcoesOrigem.forEach((item) => {
            if (!item.id) return;
            const opt = document.createElement("option");
            opt.value = item.id;
            opt.textContent = item.label;
            el.equipamento.appendChild(opt);
        });
    }

    /* 2. Pré-seleção automática ao clicar em "Abrir OS" nas Telas 1 e 2 */
    function selecionarEquipamentoNaOs(codigo, prioridadeSugerida) {
        if (!codigo) return;
        const existe = Array.from(el.equipamento.options).some((o) => o.value === codigo);
        if (existe) {
            el.equipamento.value = codigo;
            validarCampo(el.equipamento);
        }
        if (prioridadeSugerida) {
            el.prioridade.value = prioridadeSugerida;
        }
        if (el.avisoPreselecao) {
            const textoAtivo = el.equipamento.selectedOptions[0]?.textContent || codigo;
            el.avisoPreselecao.textContent = `Equipamento selecionado para chamado: ${textoAtivo}`;
        }
        salvarRascunho();
    }

    const btnAlertaOs = document.getElementById("btn-alerta-os");
    if (btnAlertaOs) {
        btnAlertaOs.addEventListener("click", () => {
            selecionarEquipamentoNaOs(btnAlertaOs.dataset.ativo, "Crítica");
        });
    }

    const btnDetalheOs = document.getElementById("btn-detalhe-abrir-os");
    if (btnDetalheOs) {
        btnDetalheOs.addEventListener("click", () => {
            const codigoDetalhe = document.getElementById("detalhe-codigo")?.textContent?.trim();
            selecionarEquipamentoNaOs(btnDetalheOs.dataset.ativo || codigoDetalhe);
        });
    }

    const gradeEquipamentos = document.getElementById("grade-equipamentos");
    if (gradeEquipamentos) {
        gradeEquipamentos.addEventListener("click", (e) => {
            const botao = e.target.closest("button");
            if (!botao) return;
            const textoBtn = (botao.textContent || "").toLowerCase();
            if (textoBtn.includes("os")) {
                const codigo = botao.dataset.ativo || botao.dataset.id || botao.dataset.codigo;
                selecionarEquipamentoNaOs(codigo);
            }
        });
    }

    /* 3. Validação em tempo real */
    function marcarEstadoCampo(campo, idErro, mensagem) {
        const spanErro = document.getElementById(idErro);
        if (spanErro) spanErro.textContent = mensagem;

        const invalido = Boolean(mensagem);
        campo.setAttribute("aria-invalid", String(invalido));
        campo.classList.toggle("campo-invalido", invalido);
        campo.classList.toggle("campo-valido", !invalido && sanitizar(campo.value) !== "");
    }

    function atualizarContadorDiagnostico() {
        const qtd = sanitizar(el.diagnostico.value).length;
        el.contadorDiag.textContent = `${qtd} / 15 caracteres mínimos`;
        el.contadorDiag.style.color = qtd >= 15 ? "#15803d" : "#64748b";
    }

    function validarCampo(campo) {
        const valor = sanitizar(campo.value);

        switch (campo.id) {
            case "os-equipamento": {
                const erro = valor ? "" : "Selecione o equipamento afetado.";
                marcarEstadoCampo(campo, "erro-os-equipamento", erro);
                return !erro;
            }
            case "os-prioridade": {
                const erro = valor ? "" : "Defina a prioridade do atendimento.";
                marcarEstadoCampo(campo, "erro-os-prioridade", erro);
                return !erro;
            }
            case "os-solicitante": {
                const erro = valor.length >= 3 ? "" : "Informe o nome do solicitante (mínimo 3 caracteres).";
                marcarEstadoCampo(campo, "erro-os-solicitante", erro);
                return !erro;
            }
            case "os-email": {
                const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
                const erro = !valor
                    ? "Informe um e-mail para notificação."
                    : !regexEmail.test(valor)
                        ? "Digite um e-mail válido (ex: tecnico@metalurgica.com.br)."
                        : "";
                marcarEstadoCampo(campo, "erro-os-email", erro);
                return !erro;
            }
            case "os-telefone": {
                const apenasDigitos = valor.replace(/\D/g, "");
                const erro = !valor
                    ? "Informe um telefone ou WhatsApp com DDD."
                    : apenasDigitos.length < 10
                        ? "O telefone deve conter pelo menos 10 dígitos (DDD + número)."
                        : "";
                marcarEstadoCampo(campo, "erro-os-telefone", erro);
                return !erro;
            }
            case "os-diagnostico": {
                atualizarContadorDiagnostico();
                const erro = !valor
                    ? "Descreva o diagnóstico preliminar da ocorrência."
                    : valor.length < 15
                        ? `Diagnóstico muito curto (faltam ${15 - valor.length} caracteres).`
                        : "";
                marcarEstadoCampo(campo, "erro-os-diagnostico", erro);
                return !erro;
            }
            default:
                return true;
        }
    }

    /* 4. Rascunho automático no localStorage */
    function salvarRascunho() {
        const rascunho = {
            equipamento: el.equipamento.value,
            prioridade: el.prioridade.value,
            solicitante: el.solicitante.value,
            tipo: el.tipo.value,
            email: el.email.value,
            telefone: el.telefone.value,
            diagnostico: el.diagnostico.value
        };

        const temConteudo = Object.values(rascunho).some((v) => sanitizar(v) !== "" && v !== "Média" && v !== "Corretiva");
        if (temConteudo) {
            salvarLocal(CHAVE_RASCUNHO, rascunho);
            el.statusRascunho.hidden = false;
        }
    }

    function restaurarRascunho() {
        const rascunho = lerLocal(CHAVE_RASCUNHO, null);
        if (!rascunho) return;

        el.equipamento.value = rascunho.equipamento || "";
        el.prioridade.value = rascunho.prioridade || "Média";
        el.solicitante.value = rascunho.solicitante || "";
        el.tipo.value = rascunho.tipo || "Corretiva";
        el.email.value = rascunho.email || "";
        el.telefone.value = rascunho.telefone || "";
        el.diagnostico.value = rascunho.diagnostico || "";
        el.statusRascunho.hidden = false;
        atualizarContadorDiagnostico();
    }

    function limparFormularioERascunho() {
        formOs.reset();
        localStorage.removeItem(CHAVE_RASCUNHO);
        el.statusRascunho.hidden = true;
        atualizarContadorDiagnostico();

        [el.equipamento, el.prioridade, el.solicitante, el.email, el.telefone, el.diagnostico].forEach((c) => {
            c.classList.remove("campo-invalido", "campo-valido");
            c.setAttribute("aria-invalid", "false");
        });
        formOs.querySelectorAll(".mensagem-erro").forEach((span) => {
            span.textContent = "";
        });
    }

    /* 5. Renderização segura da lista de OS (sem innerHTML) */
    let listaOrdens = lerLocal(CHAVE_LISTA_OS, []);

    function classePrioridade(prioridade) {
        const mapa = {
            "Crítica": { card: "prioridade-critica", badge: "critica" },
            "Alta": { card: "prioridade-alta", badge: "alta" },
            "Média": { card: "", badge: "media" },
            "Baixa": { card: "", badge: "baixa" }
        };
        return mapa[prioridade] || { card: "", badge: "media" };
    }

    function renderizarOrdens() {
        const total = listaOrdens.length;
        el.contadorLista.textContent = total === 1 ? "1 OS registrada" : `${total} OS registradas`;
        el.listaVazia.hidden = total > 0;
        el.listaOs.replaceChildren();

        if (total === 0) return;

        const frag = document.createDocumentFragment();

        listaOrdens.forEach((os) => {
            const estilo = classePrioridade(os.prioridade);

            const li = document.createElement("li");
            li.className = `card-os ${estilo.card}`.trim();

            const topo = document.createElement("div");
            topo.className = "card-os-topo";

            const protocolo = document.createElement("span");
            protocolo.className = "card-os-protocolo";
            protocolo.textContent = `${os.protocolo} • ${os.tipo}`;

            const badge = document.createElement("span");
            badge.className = `badge-prioridade ${estilo.badge}`;
            badge.textContent = os.prioridade;

            topo.append(protocolo, badge);

            const ativo = document.createElement("h4");
            ativo.className = "card-os-ativo";
            ativo.textContent = os.equipamentoLabel;

            const diag = document.createElement("p");
            diag.className = "card-os-diagnostico";
            diag.textContent = os.diagnostico;

            const meta = document.createElement("div");
            meta.className = "card-os-meta";

            const sSolicitante = document.createElement("span");
            sSolicitante.textContent = `Solicitante: ${os.solicitante}`;

            const sContato = document.createElement("span");
            sContato.textContent = `Contato: ${os.telefone} (${os.email})`;

            const sData = document.createElement("span");
            sData.textContent = `Aberta em: ${os.dataHora}`;

            meta.append(sSolicitante, sContato, sData);
            li.append(topo, ativo, diag, meta);
            frag.appendChild(li);
        });

        el.listaOs.appendChild(frag);
    }

    /* 6. Eventos do formulário */
    const camposValidaveis = [
        el.equipamento,
        el.prioridade,
        el.solicitante,
        el.email,
        el.telefone,
        el.diagnostico
    ];

    camposValidaveis.forEach((campo) => {
        const evento = campo.tagName === "SELECT" ? "change" : "input";
        campo.addEventListener(evento, () => {
            validarCampo(campo);
            salvarRascunho();
        });
        campo.addEventListener("blur", () => validarCampo(campo));
    });

    el.tipo.addEventListener("change", salvarRascunho);

    el.btnLimpar.addEventListener("click", () => {
        limparFormularioERascunho();
        el.feedbackSucesso.hidden = true;
    });

    formOs.addEventListener("submit", (e) => {
        e.preventDefault();
        el.feedbackSucesso.hidden = true;

        const validacoes = camposValidaveis.map((campo) => validarCampo(campo));
        if (validacoes.includes(false)) {
            const primeiroErro = camposValidaveis.find((c) => c.getAttribute("aria-invalid") === "true");
            if (primeiroErro) primeiroErro.focus();
            return;
        }

        const sequencia = String(listaOrdens.length + 1).padStart(4, "0");
        const novaOs = {
            protocolo: `OS-2026-${sequencia}`,
            equipamentoId: sanitizar(el.equipamento.value),
            equipamentoLabel: sanitizar(el.equipamento.selectedOptions[0]?.textContent || el.equipamento.value),
            prioridade: sanitizar(el.prioridade.value),
            tipo: sanitizar(el.tipo.value),
            solicitante: sanitizar(el.solicitante.value),
            email: sanitizar(el.email.value),
            telefone: sanitizar(el.telefone.value),
            diagnostico: sanitizar(el.diagnostico.value),
            dataHora: dataHoraAtual()
        };

        listaOrdens.unshift(novaOs);
        salvarLocal(CHAVE_LISTA_OS, listaOrdens);
        renderizarOrdens();
        limparFormularioERascunho();

        el.feedbackSucesso.textContent = `Ordem de Serviço ${novaOs.protocolo} emitida com sucesso.`;
        el.feedbackSucesso.hidden = false;
    });

    /* Inicialização */
    preencherSelectEquipamentos();
    restaurarRascunho();
    atualizarContadorDiagnostico();
    renderizarOrdens();
})();
/* =========================================================
   ETAPA 5 — MÓDULO DE COMUNICADOS E DECISÕES
   Filtros por categoria • Ciência de leitura • localStorage
========================================================= */
(() => {
    const formCom = document.getElementById("form-comunicado");
    if (!formCom) return;

    const CHAVE_COMUNICADOS = "metalurgica_comunicados_v1";

    const el = {
        lista: document.getElementById("lista-comunicados"),
        vazia: document.getElementById("lista-comunicados-vazia"),
        contador: document.getElementById("contador-comunicados"),
        filtros: document.querySelectorAll(".filtro-cat"),
        feedback: document.getElementById("feedback-comunicado-sucesso"),
        categoria: document.getElementById("com-categoria"),
        titulo: document.getElementById("com-titulo"),
        autor: document.getElementById("com-autor"),
        turno: document.getElementById("com-turno"),
        mensagem: document.getElementById("com-mensagem"),
        fixar: document.getElementById("com-fixar")
    };

    const COMUNICADOS_INICIAIS = [
        {
            id: "COM-001",
            categoria: "Segurança NR-12",
            titulo: "Bloqueio obrigatório (LOTO) na Célula de Solda 02",
            autor: "SESMT / Eng. Segurança",
            turno: "Todos os Turnos",
            mensagem: "Antes de acessar o perímetro do robô R-05 para inspeção do cabeçote, aplicar cadeado de bloqueio no seccionador principal e confirmar pressão zero na linha pneumática.",
            dataHora: "Hoje às 07:15",
            fixado: true,
            lido: false
        },
        {
            id: "COM-002",
            categoria: "Engenharia",
            titulo: "Ajuste de parâmetro de corrente na solda ponto",
            autor: "Eng. Mariana Costa",
            turno: "1º Turno (06h–14h)",
            mensagem: "Reduzida a janela de pico em 4% nos lotes de chapa 1,5 mm para conter o aquecimento dos eletrodos. Monitorar temperatura nas próximas 4 horas.",
            dataHora: "Hoje às 10:40",
            fixado: false,
            lido: false
        },
        {
            id: "COM-003",
            categoria: "Passagem de Turno",
            titulo: "Pendência de lubrificação preventiva na Prensa P-04",
            autor: "Carlos Eduardo (Manutenção)",
            turno: "2º Turno (14h–22h)",
            mensagem: "Prensa operando normalmente, porém o reservatório auxiliar da unidade hidráulica está em 35%. Reabastecer na janela programada das 18h.",
            dataHora: "Hoje às 13:55",
            fixado: false,
            lido: false
        }
    ];

    let categoriaAtiva = "Todas";
    let comunicados = lerComunicados();

    function sanitizar(valor) {
        return String(valor || "").replace(/[<>]/g, "").trim();
    }

    function lerComunicados() {
        try {
            const salvo = localStorage.getItem(CHAVE_COMUNICADOS);
            if (!salvo) return [...COMUNICADOS_INICIAIS];
            const parsed = JSON.parse(salvo);
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...COMUNICADOS_INICIAIS];
        } catch {
            return [...COMUNICADOS_INICIAIS];
        }
    }

    function salvarComunicados() {
        try {
            localStorage.setItem(CHAVE_COMUNICADOS, JSON.stringify(comunicados));
        } catch {
            // Ignora caso o navegador bloqueie storage
        }
    }

    function classeCategoria(cat) {
        if (cat === "Segurança NR-12") return "cat-nr12";
        if (cat === "Engenharia") return "cat-engenharia";
        return "cat-turno";
    }

    function dataHoraAtual() {
        const agora = new Date();
        return `${agora.toLocaleDateString("pt-BR")} às ${agora.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit"
        })}`;
    }

    function renderizarComunicados() {
        const filtrados = comunicados
            .filter((item) => categoriaAtiva === "Todas" || item.categoria === categoriaAtiva)
            .sort((a, b) => Number(b.fixado) - Number(a.fixado));

        const total = filtrados.length;
        el.contador.textContent = total === 1 ? "1 comunicado" : `${total} comunicados`;
        el.vazia.hidden = total > 0;
        el.lista.replaceChildren();

        if (total === 0) return;

        const frag = document.createDocumentFragment();

        filtrados.forEach((item) => {
            const catClass = classeCategoria(item.categoria);

            const li = document.createElement("li");
            li.className = `card-comunicado ${catClass}${item.lido ? " lido" : ""}`;

            const topo = document.createElement("div");
            topo.className = "card-comunicado-topo";

            const tags = document.createElement("div");
            tags.className = "card-comunicado-tags";

            const badgeCat = document.createElement("span");
            badgeCat.className = `badge-categoria ${catClass}`;
            badgeCat.textContent = item.categoria;
            tags.appendChild(badgeCat);

            if (item.fixado) {
                const badgeFix = document.createElement("span");
                badgeFix.className = "badge-fixado";
                badgeFix.textContent = "PRIORITÁRIO";
                tags.appendChild(badgeFix);
            }

            const dataSpan = document.createElement("span");
            dataSpan.style.fontSize = "0.78rem";
            dataSpan.style.color = "#64748b";
            dataSpan.textContent = item.dataHora;

            topo.append(tags, dataSpan);

            const titulo = document.createElement("h4");
            titulo.className = "card-comunicado-titulo";
            titulo.textContent = item.titulo;

            const texto = document.createElement("p");
            texto.className = "card-comunicado-texto";
            texto.textContent = item.mensagem;

            const rodape = document.createElement("div");
            rodape.className = "card-comunicado-rodape";

            const meta = document.createElement("span");
            meta.textContent = `${item.autor} • ${item.turno}`;

            const btnCiencia = document.createElement("button");
            btnCiencia.type = "button";
            btnCiencia.className = `botao-ciencia${item.lido ? " confirmado" : ""}`;
            btnCiencia.setAttribute("aria-pressed", String(Boolean(item.lido)));
            btnCiencia.textContent = item.lido ? "✓ Ciência registrada" : "Registrar ciência";
            btnCiencia.addEventListener("click", () => {
                item.lido = !item.lido;
                salvarComunicados();
                renderizarComunicados();
            });

            rodape.append(meta, btnCiencia);
            li.append(topo, titulo, texto, rodape);
            frag.appendChild(li);
        });

        el.lista.appendChild(frag);
    }

    /* Filtros de categoria */
    el.filtros.forEach((btn) => {
        btn.addEventListener("click", () => {
            categoriaAtiva = btn.dataset.categoria || "Todas";
            el.filtros.forEach((b) => {
                const ativo = b === btn;
                b.classList.toggle("ativo", ativo);
                b.setAttribute("aria-pressed", String(ativo));
            });
            renderizarComunicados();
        });
    });

    /* Validação do formulário */
    function marcarErro(campo, idErro, msg) {
        const span = document.getElementById(idErro);
        if (span) span.textContent = msg;
        const invalido = Boolean(msg);
        campo.setAttribute("aria-invalid", String(invalido));
        campo.classList.toggle("campo-invalido", invalido);
        campo.classList.toggle("campo-valido", !invalido && sanitizar(campo.value) !== "");
    }

    function validarCampoCom(campo) {
        const val = sanitizar(campo.value);
        switch (campo.id) {
            case "com-titulo": {
                const err = val.length >= 5 ? "" : "Informe um título com pelo menos 5 caracteres.";
                marcarErro(campo, "erro-com-titulo", err);
                return !err;
            }
            case "com-autor": {
                const err = val.length >= 3 ? "" : "Informe o responsável pela publicação.";
                marcarErro(campo, "erro-com-autor", err);
                return !err;
            }
            case "com-mensagem": {
                const err = val.length >= 12 ? "" : "Descreva o comunicado com pelo menos 12 caracteres.";
                marcarErro(campo, "erro-com-mensagem", err);
                return !err;
            }
            default:
                return true;
        }
    }

    const camposObrigatorios = [el.titulo, el.autor, el.mensagem];
    camposObrigatorios.forEach((c) => {
        c.addEventListener("input", () => validarCampoCom(c));
        c.addEventListener("blur", () => validarCampoCom(c));
    });

    formCom.addEventListener("submit", (e) => {
        e.preventDefault();
        el.feedback.hidden = true;

        const resultados = camposObrigatorios.map((c) => validarCampoCom(c));
        if (resultados.includes(false)) {
            const primeiro = camposObrigatorios.find((c) => c.getAttribute("aria-invalid") === "true");
            if (primeiro) primeiro.focus();
            return;
        }

        const novo = {
            id: `COM-${Date.now()}`,
            categoria: sanitizar(el.categoria.value),
            titulo: sanitizar(el.titulo.value),
            autor: sanitizar(el.autor.value),
            turno: sanitizar(el.turno.value),
            mensagem: sanitizar(el.mensagem.value),
            dataHora: dataHoraAtual(),
            fixado: Boolean(el.fixar.checked),
            lido: false
        };

        comunicados.unshift(novo);
        salvarComunicados();
        renderizarComunicados();

        formCom.reset();
        camposObrigatorios.forEach((c) => {
            c.classList.remove("campo-invalido", "campo-valido");
            c.setAttribute("aria-invalid", "false");
        });

        el.feedback.textContent = `Comunicado "${novo.titulo}" publicado em ${novo.categoria}.`;
        el.feedback.hidden = false;
    });

    renderizarComunicados();
})();