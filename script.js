/* =========================================================
   METALÚRGICA DIGITAL — lógica client-side
   Dados demonstrativos em memória + persistência local.
   Conteúdo digitado pelo usuário é inserido com textContent.
   ========================================================= */

'use strict';

const STORAGE = {
  role: 'metalurgica_perfil_v1',
  orders: 'metalurgica_ordens_v1',
  communications: 'metalurgica_comunicados_v1',
  draft: 'metalurgica_rascunho_os_v1'
};

const equipamentos = [
  {
    id: 'ROB-001', nome: 'Robô de solda ponto', setor: 'Soldagem', status: 'Falha', oee: 62,
    descricao: 'Célula robotizada de solda por resistência da linha 01.',
    telemetria: { temperatura: 89, corrente: 18.4, ciclos: 128450, vibracao: 7.8 },
    especificacoes: [ ['Fabricante', 'Industrial Robotics'], ['Modelo', 'IR-2200P'], ['Capacidade de carga', '220 kg'], ['Alcance máximo', '2.650 mm'], ['Tensão nominal', '380 V trifásico'], ['Última manutenção', '12/11/2026'] ],
    historico: [ ['Hoje • 14:25', 'Vibração acima do limite configurado.', 'Falha detectada'], ['Hoje • 13:48', 'Temperatura do redutor em elevação.', 'Alerta'], ['Ontem • 17:10', 'Ciclo de produção concluído.', 'Operação'] ]
  },
  {
    id: 'ROB-002', nome: 'Robô de solda MIG', setor: 'Soldagem', status: 'Ok', oee: 94,
    descricao: 'Robô MIG/MAG utilizado na união de estruturas metálicas.',
    telemetria: { temperatura: 64, corrente: 12.2, ciclos: 98230, vibracao: 1.9 },
    especificacoes: [ ['Fabricante', 'MetalMotion'], ['Modelo', 'MM-MIG-180'], ['Capacidade de carga', '180 kg'], ['Alcance máximo', '2.200 mm'], ['Tensão nominal', '380 V trifásico'], ['Última manutenção', '28/11/2026'] ],
    historico: [ ['Hoje • 14:20', 'Parâmetros de soldagem dentro da faixa.', 'Operação'], ['Hoje • 12:00', 'Inspeção visual concluída.', 'Inspeção'], ['Ontem • 16:30', 'Lubrificação preventiva registrada.', 'Manutenção'] ]
  },
  {
    id: 'PRS-003', nome: 'Prensa hidráulica 400T', setor: 'Estamparia', status: 'Atenção', oee: 78,
    descricao: 'Prensa hidráulica de alta capacidade da célula de estamparia.',
    telemetria: { temperatura: 78, corrente: 16.8, ciclos: 205600, vibracao: 4.9 },
    especificacoes: [ ['Fabricante', 'HidroPress'], ['Modelo', 'HP-400'], ['Força nominal', '400 toneladas'], ['Curso', '850 mm'], ['Pressão de trabalho', '250 bar'], ['Última manutenção', '19/11/2026'] ],
    historico: [ ['Hoje • 13:55', 'Temperatura do óleo próxima ao limite.', 'Atenção'], ['Hoje • 10:15', 'Pressão hidráulica estabilizada.', 'Operação'], ['28/11/2026', 'Filtro hidráulico inspecionado.', 'Manutenção'] ]
  },
  {
    id: 'PRS-004', nome: 'Prensa excêntrica 250T', setor: 'Estamparia', status: 'Ok', oee: 91,
    descricao: 'Prensa excêntrica para conformação de chapas metálicas.',
    telemetria: { temperatura: 61, corrente: 10.6, ciclos: 174320, vibracao: 2.2 },
    especificacoes: [ ['Fabricante', 'EstampoTech'], ['Modelo', 'ET-250E'], ['Força nominal', '250 toneladas'], ['Curso', '620 mm'], ['Rotação', '45 ciclos/min'], ['Última manutenção', '25/11/2026'] ],
    historico: [ ['Hoje • 14:10', 'Produção em ritmo nominal.', 'Operação'], ['Hoje • 08:30', 'Proteções e sensores verificados.', 'Inspeção'], ['26/11/2026', 'Troca de óleo concluída.', 'Manutenção'] ]
  },
  {
    id: 'CAB-005', nome: 'Cabine de pintura automática', setor: 'Pintura', status: 'Atenção', oee: 76,
    descricao: 'Cabine automatizada com controle de exaustão e aplicação.',
    telemetria: { temperatura: 72, corrente: 9.8, ciclos: 76400, vibracao: 3.8 },
    especificacoes: [ ['Fabricante', 'PaintLine'], ['Modelo', 'PL-AUTO-90'], ['Vazão de exaustão', '18.000 m³/h'], ['Pressão de aplicação', '6 bar'], ['Potência instalada', '42 kW'], ['Última manutenção', '17/11/2026'] ],
    historico: [ ['Hoje • 13:30', 'Pressão diferencial do filtro em elevação.', 'Atenção'], ['Hoje • 09:00', 'Sistema de exaustão em operação.', 'Operação'], ['27/11/2026', 'Bicos de aplicação limpos.', 'Manutenção'] ]
  },
  {
    id: 'ROB-006', nome: 'Robô de acabamento', setor: 'Acabamento', status: 'Ok', oee: 88,
    descricao: 'Célula robotizada de rebarbação e acabamento superficial.',
    telemetria: { temperatura: 58, corrente: 8.7, ciclos: 112870, vibracao: 1.6 },
    especificacoes: [ ['Fabricante', 'Finishing Robotics'], ['Modelo', 'FR-800'], ['Capacidade de carga', '80 kg'], ['Alcance máximo', '1.850 mm'], ['Tensão nominal', '220 V trifásico'], ['Última manutenção', '30/11/2026'] ],
    historico: [ ['Hoje • 14:05', 'Célula operando sem desvios.', 'Operação'], ['Hoje • 07:45', 'Rotina de partida aprovada.', 'Inspeção'], ['29/11/2026', 'Ferramenta de acabamento substituída.', 'Manutenção'] ]
  }
];

const comunicadosIniciais = [
  {
    id: 'COM-DEMO-01', categoria: 'Segurança NR-12', titulo: 'Inspeção das proteções móveis',
    autor: 'Engenharia de Segurança', turno: 'Todos os turnos',
    mensagem: 'Antes de iniciar a operação, confirme o funcionamento dos intertravamentos e mantenha as proteções instaladas. Em caso de irregularidade, interrompa a atividade e registre a ocorrência.',
    fixado: true, lido: false, criadoEm: '07/12/2026 08:00'
  },
  {
    id: 'COM-DEMO-02', categoria: 'Passagem de Turno', titulo: 'Acompanhar temperatura da prensa PRS-003',
    autor: 'Manutenção', turno: '2º turno',
    mensagem: 'A prensa PRS-003 permanece em observação devido à temperatura do óleo. Registrar a leitura no início e no encerramento do turno e comunicar qualquer alteração.',
    fixado: false, lido: false, criadoEm: '07/12/2026 07:20'
  }
];

const state = {
  role: '',
  screen: 'perfil',
  selectedAssetId: equipamentos[0].id,
  alertAssetId: equipamentos.find(item => item.status === 'Falha')?.id || equipamentos[0].id,
  statusFilter: 'Todos',
  categoryFilter: 'Todos',
  orders: [],
  communications: []
};

const $ = (id) => document.getElementById(id);
let draftTimer = null;

function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.warn(`Não foi possível ler ${key} do armazenamento local.`, error);
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Não foi possível salvar ${key}.`, error);
    showToast('O navegador não conseguiu salvar os dados locais.', 'error');
    return false;
  }
}

function safeRemove(key) {
  try { localStorage.removeItem(key); }
  catch (error) { console.warn(`Não foi possível remover ${key}.`, error); }
}

function showToast(message, type = 'info') {
  const container = $('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'error' : type === 'success' ? 'success' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3600);
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = String(text);
  return element;
}

function statusClass(status) {
  if (status === 'Ok') return 'ok';
  if (status === 'Atenção') return 'attention';
  return 'failure';
}

function statusLabel(status) {
  return status === 'Ok' ? 'Normal' : status;
}

function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR').format(value);
}

function getAssetById(id) {
  return equipamentos.find(item => item.id === id) || equipamentos[0];
}

function setActiveScreen(screenName) {
  const validScreens = ['perfil', 'monitoramento', 'detalhes', 'ordens', 'comunicados'];
  const target = validScreens.includes(screenName) ? screenName : 'monitoramento';
  state.screen = target;

  document.querySelectorAll('.screen').forEach(screen => {
    const active = screen.id === `tela-${target}`;
    screen.classList.toggle('is-active', active);
    screen.hidden = !active;
  });

  const nav = $('bottom-nav');
  nav.hidden = target === 'perfil';
  document.querySelectorAll('.dock-item').forEach(button => {
    const current = target === 'detalhes' ? 'monitoramento' : target;
    const active = button.dataset.screen === current;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  if (target === 'monitoramento') renderMonitoring();
  if (target === 'detalhes') renderDetails();
  if (target === 'ordens') renderOrders();
  if (target === 'comunicados') renderCommunications();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setRole(role) {
  if (!['tecnico', 'engenheiro'].includes(role)) return;
  state.role = role;
  try { localStorage.setItem(STORAGE.role, role); }
  catch (error) { console.warn('Não foi possível memorizar o perfil.', error); }
  updateProfileHeader();
  setActiveScreen('monitoramento');
  showToast(role === 'tecnico' ? 'Painel do técnico ativado.' : 'Painel do engenheiro ativado.', 'success');
}

function updateProfileHeader() {
  const isTech = state.role === 'tecnico';
  $('avatar-perfil').textContent = state.role ? (isTech ? 'TM' : 'EP') : '—';
  $('nome-perfil-ativo').textContent = state.role ? (isTech ? 'Técnico' : 'Engenheiro') : 'Selecionar';
  $('mensagem-perfil').textContent = isTech
    ? 'Alertas prioritários e acesso rápido às intervenções de manutenção.'
    : 'Indicadores de eficiência, filtros operacionais e análise integrada dos ativos.';
  $('eyebrow-painel').textContent = isTech ? 'PAINEL DO TÉCNICO • CHÃO DE FÁBRICA' : 'PAINEL DO ENGENHEIRO • SALA DE CONTROLE';
  $('btn-nova-os-topo').textContent = isTech ? 'Abrir OS' : 'Nova OS';
  $('painel-tecnico').hidden = !isTech;
  $('painel-engenheiro').hidden = isTech || !state.role;
  updateRoleInsights();
}

function updateRoleInsights() {
  const sorted = [...equipamentos].sort((a, b) => b.oee - a.oee);
  $('melhor-oee').textContent = sorted.length ? `${sorted[0].id} • ${sorted[0].oee}%` : '—';
  $('menor-oee').textContent = sorted.length ? `${sorted[sorted.length - 1].id} • ${sorted[sorted.length - 1].oee}%` : '—';
  $('ativos-nao-normais').textContent = String(equipamentos.filter(item => item.status !== 'Ok').length);
}

function updateMetrics() {
  const counts = {
    Ok: equipamentos.filter(item => item.status === 'Ok').length,
    'Atenção': equipamentos.filter(item => item.status === 'Atenção').length,
    Falha: equipamentos.filter(item => item.status === 'Falha').length
  };
  const averageOee = Math.round(equipamentos.reduce((total, item) => total + item.oee, 0) / equipamentos.length);
  $('total-equipamentos').textContent = String(equipamentos.length).padStart(2, '0');
  $('valor-oee').textContent = `${averageOee}%`;
  $('total-ok').textContent = String(counts.Ok).padStart(2, '0');
  $('total-atencao').textContent = String(counts['Atenção']).padStart(2, '0');
  $('total-falha').textContent = String(counts.Falha).padStart(2, '0');
  $('data-atual').textContent = `Atualizado • ${new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}`;
}

function renderAlertBanner() {
  const alertAsset = equipamentos.find(item => item.status === 'Falha') || equipamentos.find(item => item.status === 'Atenção');
  const banner = $('banner-alerta');
  const inspectButton = $('btn-alerta-inspecionar');
  const osButton = $('btn-alerta-os');

  if (!alertAsset) {
    banner.className = 'alert-banner is-normal';
    $('alerta-titulo').textContent = 'Operação dentro dos parâmetros';
    $('alerta-descricao').textContent = 'Nenhum ativo apresenta falha ou alerta no momento.';
    $('alerta-titulo').previousElementSibling.textContent = 'STATUS OPERACIONAL';
    inspectButton.disabled = true;
    osButton.disabled = true;
    state.alertAssetId = equipamentos[0].id;
    return;
  }

  state.alertAssetId = alertAsset.id;
  banner.className = alertAsset.status === 'Falha' ? 'alert-banner' : 'alert-banner is-attention';
  $('alerta-titulo').textContent = alertAsset.status === 'Falha'
    ? `Falha detectada • ${alertAsset.id}`
    : `Acompanhamento necessário • ${alertAsset.id}`;
  $('alerta-descricao').textContent = `${alertAsset.nome}: ${alertAsset.status === 'Falha' ? 'vibração de 7,8 mm/s acima da faixa de referência. Priorize a inspeção.' : 'há parâmetros próximos do limite. Acompanhe a telemetria.'}`;
  inspectButton.disabled = false;
  osButton.disabled = false;
}

const ASSET_ICON = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 20h16M6 20V9l6-5 6 5v11M9 20v-6h6v6M9 9h.01M15 9h.01"/>
  </svg>`;

function createAssetCard(asset) {
  const article = createElement('article', 'asset-card');
  const top = createElement('div', 'asset-card-top');
  const icon = createElement('div', 'asset-icon');
  icon.innerHTML = ASSET_ICON; // SVG estático do próprio projeto; nunca recebe texto externo.
  const badge = createElement('span', `status-badge status-badge-${statusClass(asset.status)}`, statusLabel(asset.status));
  top.append(icon, badge);

  const openButton = createElement('button', 'asset-open');
  openButton.type = 'button';
  openButton.setAttribute('aria-label', `Abrir detalhes de ${asset.nome}, código ${asset.id}`);
  const code = createElement('span', 'asset-code', asset.id);
  const name = createElement('h3', '', asset.nome);
  const description = createElement('p', '', `${asset.setor} • ${asset.descricao}`);
  openButton.append(code, name, description);
  openButton.addEventListener('click', () => openAssetDetails(asset.id));

  const stats = createElement('div', 'asset-stats');
  const temp = createElement('div', 'asset-stat');
  temp.append(createElement('span', '', 'Temperatura'), createElement('strong', '', `${asset.telemetria.temperatura} °C`));
  const oee = createElement('div', 'asset-stat');
  oee.append(createElement('span', '', 'OEE estimado'), createElement('strong', '', `${asset.oee}%`));
  stats.append(temp, oee);

  const actions = createElement('div', 'asset-card-actions');
  const detailButton = createElement('button', 'button button-secondary', 'Ver detalhes');
  detailButton.type = 'button';
  detailButton.addEventListener('click', () => openAssetDetails(asset.id));
  const orderButton = createElement('button', 'button button-primary', 'Abrir OS');
  orderButton.type = 'button';
  orderButton.addEventListener('click', () => openOrderForAsset(asset.id));
  actions.append(detailButton, orderButton);
  article.append(top, openButton, stats, actions);
  return article;
}

function getFilteredAssets() {
  const query = $('campo-pesquisa').value.trim().toLocaleLowerCase('pt-BR');
  const sector = $('filtro-setor').value;
  return equipamentos.filter(asset => {
    const matchesText = !query || `${asset.id} ${asset.nome}`.toLocaleLowerCase('pt-BR').includes(query);
    const matchesSector = sector === 'Todos' || asset.setor === sector;
    const matchesStatus = state.statusFilter === 'Todos' || asset.status === state.statusFilter;
    return matchesText && matchesSector && matchesStatus;
  });
}

function renderMonitoring() {
  updateMetrics();
  updateRoleInsights();
  renderAlertBanner();
  const grid = $('grade-equipamentos');
  const empty = $('estado-vazio');
  const assets = getFilteredAssets();
  grid.replaceChildren();
  assets.forEach(asset => grid.appendChild(createAssetCard(asset)));
  empty.hidden = assets.length !== 0;
  $('contador-resultados').textContent = `${assets.length} ${assets.length === 1 ? 'equipamento' : 'equipamentos'}`;
}

function updateStatusFilterButtons() {
  document.querySelectorAll('.filter-chip[data-status]').forEach(button => {
    const selected = button.dataset.status === state.statusFilter;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function clearFilters() {
  $('campo-pesquisa').value = '';
  $('filtro-setor').value = 'Todos';
  state.statusFilter = 'Todos';
  updateStatusFilterButtons();
  renderMonitoring();
}

function openAssetDetails(assetId) {
  state.selectedAssetId = assetId;
  renderDetails();
  setActiveScreen('detalhes');
}

function renderDetails() {
  const asset = getAssetById(state.selectedAssetId);
  $('detalhe-codigo').textContent = asset.id;
  $('detalhe-nome').textContent = asset.nome;
  $('detalhe-descricao').textContent = asset.descricao;
  $('detalhe-setor').textContent = asset.setor;
  $('detalhe-badge').textContent = statusLabel(asset.status);
  $('detalhe-badge').className = `status-badge status-badge-${statusClass(asset.status)}`;
  $('detalhe-temp').textContent = `${asset.telemetria.temperatura} °C`;
  $('detalhe-corrente').textContent = `${asset.telemetria.corrente.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} A`;
  $('detalhe-ciclos').textContent = formatNumber(asset.telemetria.ciclos);
  $('detalhe-vibracao').textContent = `${asset.telemetria.vibracao.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mm/s`;
  $('detalhe-oee').textContent = `${asset.oee}%`;

  const tableBody = $('tabela-ficha-tecnica');
  tableBody.replaceChildren();
  asset.especificacoes.forEach(([label, value]) => {
    const row = document.createElement('tr');
    row.append(createElement('td', '', label), createElement('td', '', value));
    tableBody.appendChild(row);
  });

  const history = $('detalhe-historico');
  history.replaceChildren();
  asset.historico.forEach(([date, description, type]) => {
    const item = createElement('li', 'event-item');
    item.append(createElement('strong', '', description), createElement('time', '', date), createElement('p', '', type));
    history.appendChild(item);
  });
}

function populateEquipmentSelect() {
  const select = $('os-equipamento');
  const currentValue = select.value;
  select.replaceChildren(new Option('Selecione um equipamento', ''));
  equipamentos.forEach(asset => select.add(new Option(`${asset.id} — ${asset.nome}`, asset.id)));
  if (currentValue && equipamentos.some(asset => asset.id === currentValue)) select.value = currentValue;
}

function openOrderForAsset(assetId) {
  state.selectedAssetId = assetId;
  populateEquipmentSelect();
  $('os-equipamento').value = assetId;
  setActiveScreen('ordens');
  $('os-prioridade').value = getAssetById(assetId).status === 'Falha' ? 'Crítica' : 'Média';
  validateOSForm();
  $('os-solicitante').focus({ preventScroll: true });
}

function getOSFormData() {
  return {
    equipamento: $('os-equipamento').value,
    prioridade: $('os-prioridade').value,
    tipo: $('os-tipo').value,
    solicitante: $('os-solicitante').value,
    email: $('os-email').value,
    telefone: $('os-telefone').value,
    diagnostico: $('os-diagnostico').value
  };
}

function setOSFormData(data) {
  if (!data || typeof data !== 'object') return;
  const fields = ['equipamento', 'prioridade', 'tipo', 'solicitante', 'email', 'telefone', 'diagnostico'];
  const ids = {
    equipamento: 'os-equipamento', prioridade: 'os-prioridade', tipo: 'os-tipo',
    solicitante: 'os-solicitante', email: 'os-email', telefone: 'os-telefone', diagnostico: 'os-diagnostico'
  };
  fields.forEach(field => {
    if (typeof data[field] === 'string' && $(ids[field])) $(ids[field]).value = data[field];
  });
  updateDiagnosisCounter();
  validateOSForm();
}

function validateOSField(fieldName) {
  const fields = {
    equipamento: { id: 'os-equipamento', error: 'erro-os-equipamento', message: 'Selecione um equipamento.' },
    prioridade: { id: 'os-prioridade', error: 'erro-os-prioridade', message: 'Selecione a prioridade.' },
    tipo: { id: 'os-tipo', error: 'erro-os-tipo', message: 'Selecione o tipo de intervenção.' },
    solicitante: { id: 'os-solicitante', error: 'erro-os-solicitante', message: 'Informe o nome do solicitante.' },
    email: { id: 'os-email', error: 'erro-os-email', message: 'Informe um e-mail válido.' },
    telefone: { id: 'os-telefone', error: 'erro-os-telefone', message: 'Informe um telefone com pelo menos 10 dígitos.' },
    diagnostico: { id: 'os-diagnostico', error: 'erro-os-diagnostico', message: 'Descreva o diagnóstico com pelo menos 15 caracteres.' }
  };
  const config = fields[fieldName];
  if (!config) return true;
  const input = $(config.id);
  const value = input.value.trim();
  let valid = value.length > 0;
  let message = valid ? '' : config.message;

  if (valid && fieldName === 'email') {
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (!valid) message = 'Digite um e-mail no formato nome@empresa.com.';
  }
  if (valid && fieldName === 'telefone') {
    valid = value.replace(/\D/g, '').length >= 10;
    if (!valid) message = 'O telefone precisa ter ao menos 10 dígitos.';
  }
  if (valid && fieldName === 'diagnostico') {
    valid = value.length >= 15;
    if (!valid) message = 'O diagnóstico deve ter no mínimo 15 caracteres.';
  }

  input.setAttribute('aria-invalid', String(!valid));
  $(config.error).textContent = message;
  return valid;
}

function validateOSForm() {
  const fields = ['equipamento', 'prioridade', 'tipo', 'solicitante', 'email', 'telefone', 'diagnostico'];
  return fields.map(validateOSField).every(Boolean);
}

function updateDiagnosisCounter() {
  $('contador-diagnostico').textContent = `${$('os-diagnostico').value.length} / 1000`;
}

function scheduleDraftSave() {
  window.clearTimeout(draftTimer);
  draftTimer = window.setTimeout(() => {
    const data = getOSFormData();
    const hasContent = Object.values(data).some(value => value.trim() !== '');
    if (!hasContent) return;
    if (safeWrite(STORAGE.draft, data)) {
      $('status-rascunho').textContent = 'Rascunho atualizado automaticamente neste navegador.';
    }
  }, 450);
}

function saveDraftManually() {
  const data = getOSFormData();
  const hasContent = Object.values(data).some(value => value.trim() !== '');
  if (!hasContent) {
    $('status-rascunho').textContent = 'Preencha ao menos um campo antes de salvar o rascunho.';
    showToast('Não há dados preenchidos para salvar.', 'error');
    return;
  }
  if (safeWrite(STORAGE.draft, data)) {
    $('status-rascunho').textContent = 'Rascunho salvo. Os dados serão recuperados ao recarregar a página.';
    showToast('Rascunho salvo com sucesso.', 'success');
  }
}

function recoverDraft() {
  const draft = safeRead(STORAGE.draft, null);
  if (!draft || typeof draft !== 'object') return;
  setOSFormData(draft);
  $('status-rascunho').textContent = 'Rascunho recuperado automaticamente do navegador.';
}

function clearOSForm() {
  $('form-os').reset();
  safeRemove(STORAGE.draft);
  document.querySelectorAll('#form-os [aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
  document.querySelectorAll('#form-os .field-error').forEach(error => { error.textContent = ''; });
  $('status-rascunho').textContent = 'Rascunho removido. Formulário limpo.';
  $('feedback-os-sucesso').hidden = true;
  updateDiagnosisCounter();
}

function createOrderRecord(order) {
  const card = createElement('article', `record-card priority-${order.prioridade}`);
  const top = createElement('div', 'record-card-top');
  const title = createElement('h3', '', order.id);
  const priority = createElement('span', `status-badge ${order.prioridade === 'Crítica' ? 'status-badge-failure' : order.prioridade === 'Alta' ? 'status-badge-attention' : 'status-badge-ok'}`, order.prioridade);
  top.append(title, priority);
  const asset = getAssetById(order.equipamento);
  card.append(top,
    createElement('div', 'record-meta', `${asset.id} • ${asset.nome}`),
    createElement('div', 'record-meta', `${order.tipo} • ${order.criadaEm}`),
    createElement('div', 'record-meta', `Solicitante: ${order.solicitante} • ${order.email}`),
    createElement('p', 'record-description', order.diagnostico)
  );
  return card;
}

function renderOrders() {
  populateEquipmentSelect();
  const list = $('lista-os');
  list.replaceChildren();
  const sorted = [...state.orders].sort((a, b) => b.timestamp - a.timestamp);
  sorted.forEach(order => list.appendChild(createOrderRecord(order)));
  $('contador-lista-os').textContent = String(state.orders.length);
  $('lista-os-vazia').hidden = state.orders.length > 0;
  $('badge-os').textContent = String(state.orders.length);
  $('badge-os').hidden = state.orders.length === 0;
}

function handleOSSubmit(event) {
  event.preventDefault();
  const valid = validateOSForm();
  if (!valid) {
    const firstInvalid = $('form-os').querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    showToast('Revise os campos destacados antes de emitir a OS.', 'error');
    return;
  }

  const data = getOSFormData();
  const timestamp = Date.now();
  const order = {
    ...data,
    id: `OS-${String(timestamp).slice(-7)}`,
    timestamp,
    criadaEm: new Date(timestamp).toLocaleString('pt-BR')
  };
  state.orders.unshift(order);
  if (!safeWrite(STORAGE.orders, state.orders)) {
    state.orders.shift();
    return;
  }

  $('form-os').reset();
  safeRemove(STORAGE.draft);
  $('status-rascunho').textContent = 'OS emitida. O rascunho anterior foi removido.';
  $('feedback-os-sucesso').textContent = `Ordem ${order.id} emitida com sucesso.`;
  $('feedback-os-sucesso').hidden = false;
  document.querySelectorAll('#form-os [aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
  document.querySelectorAll('#form-os .field-error').forEach(error => { error.textContent = ''; });
  updateDiagnosisCounter();
  renderOrders();
  showToast(`OS ${order.id} emitida.`, 'success');
}

function loadStoredRecords() {
  const orders = safeRead(STORAGE.orders, []);
  state.orders = Array.isArray(orders) ? orders.filter(item => item && typeof item === 'object') : [];
  const communications = safeRead(STORAGE.communications, null);
  state.communications = Array.isArray(communications)
    ? communications.filter(item => item && typeof item === 'object')
    : [...comunicadosIniciais];
}

function createCommunicationCard(communication) {
  const card = createElement('article', `record-card comms-card${communication.fixado ? ' is-pinned' : ''}${communication.lido ? ' is-read' : ''}`);
  card.dataset.category = communication.categoria;
  const top = createElement('div', 'record-card-top');
  const category = createElement('span', 'comms-category', communication.categoria);
  const statusText = communication.lido ? 'Lido' : communication.fixado ? 'Fixado' : 'Novo';
  const status = createElement('span', 'record-meta', statusText);
  top.append(category, status);
  card.append(top,
    createElement('h3', '', communication.titulo),
    createElement('div', 'record-meta', `${communication.autor} • ${communication.criadoEm}`),
    createElement('p', 'record-description', communication.mensagem)
  );
  const labels = createElement('div', 'comms-labels');
  labels.append(createElement('span', '', communication.turno || 'Todos os turnos'));
  if (communication.fixado) labels.append(createElement('span', '', 'No topo do mural'));
  card.append(labels);

  const actions = createElement('div', 'record-actions');
  const readButton = createElement('button', '', communication.lido ? 'Marcar como não lido' : 'Marcar como lido');
  readButton.type = 'button';
  readButton.addEventListener('click', () => {
    communication.lido = !communication.lido;
    safeWrite(STORAGE.communications, state.communications);
    renderCommunications();
  });
  const pinButton = createElement('button', '', communication.fixado ? 'Desafixar' : 'Fixar no topo');
  pinButton.type = 'button';
  pinButton.addEventListener('click', () => {
    communication.fixado = !communication.fixado;
    safeWrite(STORAGE.communications, state.communications);
    renderCommunications();
    showToast(communication.fixado ? 'Comunicado fixado.' : 'Comunicado desafixado.', 'success');
  });
  actions.append(readButton, pinButton);
  card.appendChild(actions);
  return card;
}

function renderCommunications() {
  const list = $('lista-comunicados');
  list.replaceChildren();
  const communications = [...state.communications]
    .filter(item => state.categoryFilter === 'Todos' || item.categoria === state.categoryFilter)
    .sort((a, b) => Number(Boolean(b.fixado)) - Number(Boolean(a.fixado)) || (b.timestamp || 0) - (a.timestamp || 0));
  communications.forEach(item => list.appendChild(createCommunicationCard(item)));
  $('contador-comunicados').textContent = String(state.communications.length);
  $('lista-comunicados-vazia').hidden = communications.length > 0;
}

function updateCategoryFilterButtons() {
  document.querySelectorAll('.filtro-cat').forEach(button => {
    const selected = button.dataset.categoria === state.categoryFilter;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function handleCommunicationSubmit(event) {
  event.preventDefault();
  const category = $('com-categoria').value;
  const title = $('com-titulo').value.trim();
  const author = $('com-autor').value.trim();
  const message = $('com-mensagem').value.trim();
  const requiredFields = [
    ['com-categoria', category], ['com-titulo', title], ['com-autor', author], ['com-mensagem', message]
  ];
  const missing = requiredFields.find(([, value]) => !value);
  if (missing) {
    $(missing[0]).focus();
    showToast('Preencha os campos obrigatórios para publicar.', 'error');
    return;
  }

  const timestamp = Date.now();
  const communication = {
    id: `COM-${String(timestamp).slice(-8)}`,
    categoria: category,
    titulo: title,
    autor: author,
    turno: $('com-turno').value,
    mensagem: message,
    fixado: $('com-fixar').checked,
    lido: false,
    timestamp,
    criadoEm: new Date(timestamp).toLocaleString('pt-BR')
  };
  state.communications.unshift(communication);
  if (!safeWrite(STORAGE.communications, state.communications)) {
    state.communications.shift();
    return;
  }
  $('form-comunicado').reset();
  state.categoryFilter = 'Todos';
  updateCategoryFilterButtons();
  renderCommunications();
  $('feedback-comunicado-sucesso').textContent = 'Comunicado publicado no mural.';
  $('feedback-comunicado-sucesso').hidden = false;
  showToast('Comunicado publicado.', 'success');
}

function setupEvents() {
  $('perfil-tecnico').addEventListener('click', () => setRole('tecnico'));
  $('perfil-engenheiro').addEventListener('click', () => setRole('engenheiro'));
  $('btn-trocar-perfil').addEventListener('click', () => setActiveScreen('perfil'));

  document.querySelectorAll('[data-screen]').forEach(button => {
    button.addEventListener('click', () => setActiveScreen(button.dataset.screen));
  });
  document.querySelectorAll('[data-go-screen]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      setActiveScreen(link.dataset.goScreen);
    });
  });

  $('campo-pesquisa').addEventListener('input', renderMonitoring);
  $('filtro-setor').addEventListener('change', renderMonitoring);
  document.querySelectorAll('.filter-chip[data-status]').forEach(button => {
    button.addEventListener('click', () => {
      state.statusFilter = button.dataset.status;
      updateStatusFilterButtons();
      renderMonitoring();
    });
  });
  $('btn-limpar-filtros').addEventListener('click', clearFilters);
  $('btn-redefinir-filtros').addEventListener('click', clearFilters);
  $('btn-alerta-inspecionar').addEventListener('click', () => openAssetDetails(state.alertAssetId));
  $('btn-alerta-os').addEventListener('click', () => openOrderForAsset(state.alertAssetId));
  $('btn-nova-os-topo').addEventListener('click', () => openOrderForAsset(state.alertAssetId));
  $('btn-os-prioritaria').addEventListener('click', () => openOrderForAsset(state.alertAssetId));
  $('btn-ver-falha').addEventListener('click', () => openAssetDetails(state.alertAssetId));
  $('btn-voltar-monitoramento').addEventListener('click', () => setActiveScreen('monitoramento'));
  $('btn-detalhe-abrir-os').addEventListener('click', () => openOrderForAsset(state.selectedAssetId));

  $('form-os').addEventListener('submit', handleOSSubmit);
  $('btn-salvar-rascunho').addEventListener('click', saveDraftManually);
  $('btn-limpar-os').addEventListener('click', clearOSForm);
  const osFields = ['os-equipamento', 'os-prioridade', 'os-tipo', 'os-solicitante', 'os-email', 'os-telefone', 'os-diagnostico'];
  osFields.forEach(id => {
    const field = $(id);
    field.addEventListener('input', () => {
      validateOSField(id.slice(3));
      if (id === 'os-diagnostico') updateDiagnosisCounter();
      scheduleDraftSave();
    });
    field.addEventListener('change', () => {
      validateOSField(id.replace('os-', ''));
      scheduleDraftSave();
    });
  });

  document.querySelectorAll('.filtro-cat').forEach(button => {
    button.addEventListener('click', () => {
      state.categoryFilter = button.dataset.categoria;
      updateCategoryFilterButtons();
      renderCommunications();
    });
  });
  $('form-comunicado').addEventListener('submit', handleCommunicationSubmit);
}

function init() {
  loadStoredRecords();
  populateEquipmentSelect();
  setupEvents();
  updateProfileHeader();
  updateStatusFilterButtons();
  updateCategoryFilterButtons();
  updateDiagnosisCounter();
  recoverDraft();
  renderMonitoring();
  renderOrders();
  renderCommunications();

  let savedRole = '';
  try { savedRole = localStorage.getItem(STORAGE.role) || ''; }
  catch (error) { console.warn('Não foi possível recuperar o perfil salvo.', error); }
  if (savedRole === 'tecnico' || savedRole === 'engenheiro') {
    state.role = savedRole;
    updateProfileHeader();
    setActiveScreen('monitoramento');
  } else {
    setActiveScreen('perfil');
  }
}

document.addEventListener('DOMContentLoaded', init);
