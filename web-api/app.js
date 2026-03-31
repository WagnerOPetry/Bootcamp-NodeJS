// Configurações APIs
const OOP_API = 'http://localhost:3000';
const JWT_API = 'http://localhost:3001';
const BROKER_API = 'http://localhost:3002';

const TOKEN_KEY = 'accessToken';

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function isAuthenticated() {
  return !!getToken();
}

// Elementos do DOM
const clienteForm = document.getElementById('clienteForm');
const showForm = document.getElementById('showForm');
const ingressoForm = document.getElementById('ingressoForm');
const produtoForm = document.getElementById('produtoForm');
const usuarioForm = document.getElementById('usuarioForm');

const clienteTableBody = document.getElementById('clienteTableBody');
const showTableBody = document.getElementById('showTableBody');
const produtoTableBody = document.getElementById('produtoTableBody');
const usuarioTableBody = document.getElementById('usuarioTableBody');

const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));
const confirmBtn = document.getElementById('confirmBtn');
const confirmMessage = document.getElementById('confirmMessage');

// Variáveis globais
let deleteAction = null;

// =========== FUNÇÕES AUXILIARES ===========
function showAlert(containerId, message, type = 'success') {
    const alertContainer = document.getElementById(containerId);
    const alertClass = `alert-${type}`;
    const icon = type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle';

    alertContainer.innerHTML = `
        <div class="alert ${alertClass} alert-dismissible fade show d-flex align-items-center" role="alert">
            <i class="bi ${icon} me-2"></i>
            <div>${message}</div>
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    // Auto-remover após 5 segundos
    setTimeout(() => {
        const alert = alertContainer.querySelector('.alert');
        if (alert) {
            alert.remove();
        }
    }, 5000);
}

function showLoading(elementId, show = true) {
    const element = document.getElementById(elementId);
    element.style.display = show ? 'block' : 'none';
}

async function fetchAPI(endpoint, method = 'GET', body = null, apiBase = OOP_API) {
    try {
        const token = getToken();
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (token && apiBase === OOP_API) {
            options.headers.Authorization = `Bearer ${token}`;
        }

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(`${apiBase}${endpoint}`, options);

        let data;
        try {
            data = await response.json();
        } catch (e) {
            data = null;
        }

        if (!response.ok) {
            const errorMessage = data?.message || `Erro ${response.status}`;
            throw new Error(errorMessage);
        }

        return data;
    } catch (error) {
        throw error;
    }
}

async function login(email, password) {
    try {
        const response = await fetch(`${JWT_API}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Erro no login');
        }

        setToken(data.accessToken);
        showAlert('authAlert', 'Login realizado com sucesso!', 'success');
        return data;
    } catch (error) {
        throw error;
    }
}

async function validateToken() {
    const token = getToken();
    if (!token) return false;

    try {
        const response = await fetch(`${JWT_API}/auth/validate`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.ok;
    } catch {
        return false;
    }
}

// =========== OPERAÇÕES COM CLIENTES ===========
async function carregarClientes() {
    showLoading('clienteLoading', true);
    try {
        const clientes = await fetchAPI('/clientes');
        clienteTableBody.innerHTML = '';

        if (!clientes || clientes.length === 0) {
            clienteTableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center text-muted">Nenhum cliente encontrado</td>
                </tr>
            `;
            return;
        }

        clientes.forEach(cliente => {
            const statusClass = cliente.ativo ? 'status-ativo' : 'status-inativo';
            const statusText = cliente.ativo ? 'Ativo' : 'Inativo';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nome}</td>
                <td>${cliente.email}</td>
                <td>${cliente.idade}</td>
                <td>${cliente.cpf}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="editarCliente('${cliente.id}')">
                            <i class="bi bi-pencil"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deletarCliente('${cliente.id}', '${cliente.nome}')">
                            <i class="bi bi-trash"></i> Deletar
                        </button>
                    </div>
                </td>
            `;
            clienteTableBody.appendChild(row);
        });
    } catch (error) {
        showAlert('clienteAlert', `Erro ao carregar clientes: ${error.message}`, 'danger');
        clienteTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">Erro ao carregar clientes</td>
            </tr>
        `;
    } finally {
        showLoading('clienteLoading', false);
    }
}

async function criarOuAtualizarCliente(event) {
    event.preventDefault();

    const clienteId = document.getElementById('clienteId').value;
    const dados = {
        nome: document.getElementById('clienteNome').value,
        email: document.getElementById('clienteEmail').value,
        idade: parseInt(document.getElementById('clienteIdade').value),
        cpf: document.getElementById('clienteCpf').value,
        ativo: document.getElementById('clienteAtivo').value === 'true'
    };

    try {
        if (clienteId) {
            // Atualizar
            await fetchAPI(`/clientes/${clienteId}`, 'PUT', dados);
            showAlert('clienteAlert', 'Cliente atualizado com sucesso!', 'success');
        } else {
            // Criar
            await fetchAPI('/clientes', 'POST', dados);
            showAlert('clienteAlert', 'Cliente criado com sucesso!', 'success');
        }

        // Limpar formulário e recarregar tabela
        clienteForm.reset();
        document.getElementById('clienteId').value = '';
        carregarClientes();
    } catch (error) {
        showAlert('clienteAlert', `Erro: ${error.message}`, 'danger');
    }
}

async function editarCliente(id) {
    try {
        const cliente = await fetchAPI(`/clientes/${id}`);

        document.getElementById('clienteId').value = cliente.id;
        document.getElementById('clienteNome').value = cliente.nome;
        document.getElementById('clienteEmail').value = cliente.email;
        document.getElementById('clienteIdade').value = cliente.idade;
        document.getElementById('clienteCpf').value = cliente.cpf;
        document.getElementById('clienteAtivo').value = cliente.ativo;

        // Scroll para o formulário
        document.getElementById('clienteForm').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        showAlert('clienteAlert', `Erro ao carregar cliente: ${error.message}`, 'danger');
    }
}

async function deletarCliente(id, nome) {
    deleteAction = {
        type: 'cliente',
        id: id
    };
    confirmMessage.textContent = `Tem certeza que deseja deletar o cliente "${nome}"?`;
    confirmModal.show();
}

// =========== OPERAÇÕES COM SHOWS ===========
async function carregarShows() {
    showLoading('showLoading', true);
    try {
        const shows = await fetchAPI('/shows');
        showTableBody.innerHTML = '';

        if (!shows || shows.length === 0) {
            showTableBody.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center text-muted">Nenhum show encontrado</td>
                </tr>
            `;
            return;
        }

        shows.forEach(show => {
            const statusClass = show.ativo ? 'status-ativo' : 'status-inativo';
            const statusText = show.ativo ? 'Ativo' : 'Inativo';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${show.id}</td>
                <td>${show.nomeArtista}</td>
                <td>${show.data}</td>
                <td>${show.local}</td>
                <td>${show.cidade}</td>
                <td>R$ ${parseFloat(show.precoIngresso).toFixed(2)}</td>
                <td>${show.quantidadeIngressos}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-info" onclick="buscarShow('${show.id}')">
                            <i class="bi bi-eye"></i> Ver
                        </button>
                    </div>
                </td>
            `;
            showTableBody.appendChild(row);
        });
    } catch (error) {
        showAlert('showAlert', `Erro ao carregar shows: ${error.message}`, 'danger');
        showTableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-danger">Erro ao carregar shows</td>
            </tr>
        `;
    } finally {
        showLoading('showLoading', false);
    }
}

async function listarShows() {
    await carregarShows();
}

async function listarShowsDisponiveis() {
    showLoading('showLoading', true);
    try {
        const shows = await fetchAPI('/shows/disponiveis');
        showTableBody.innerHTML = '';

        if (!shows || shows.length === 0) {
            showTableBody.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center text-muted">Nenhum show disponível encontrado</td>
                </tr>
            `;
            return;
        }

        shows.forEach(show => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${show.id}</td>
                <td>${show.nomeArtista}</td>
                <td>${show.data}</td>
                <td>${show.local}</td>
                <td>${show.cidade}</td>
                <td>R$ ${parseFloat(show.precoIngresso).toFixed(2)}</td>
                <td>${show.quantidadeIngressos}</td>
                <td><span class="status-badge status-ativo">Disponível</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-info" onclick="buscarShow('${show.id}')">
                            <i class="bi bi-eye"></i> Ver
                        </button>
                    </div>
                </td>
            `;
            showTableBody.appendChild(row);
        });
    } catch (error) {
        showAlert('showAlert', `Erro ao carregar shows disponíveis: ${error.message}`, 'danger');
        showTableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-danger">Erro ao carregar shows disponíveis</td>
            </tr>
        `;
    } finally {
        showLoading('showLoading', false);
    }
}

async function criarOuAtualizarShow(event) {
    event.preventDefault();

    const showId = document.getElementById('showId').value;
    const dados = {
        nomeArtista: document.getElementById('showNomeArtista').value,
        data: document.getElementById('showData').value,
        local: document.getElementById('showLocal').value,
        cidade: document.getElementById('showCidade').value,
        precoIngresso: parseFloat(document.getElementById('showPrecoIngresso').value),
        quantidadeIngressos: parseInt(document.getElementById('showQuantidadeIngressos').value),
        ativo: document.getElementById('showAtivo').value === 'true'
    };

    try {
        if (showId) {
            // Atualizar (se houvesse endpoint)
            showAlert('showAlert', 'Funcionalidade de atualização não implementada', 'warning');
        } else {
            // Criar
            await fetchAPI('/shows', 'POST', dados);
            showAlert('showAlert', 'Show criado com sucesso!', 'success');
        }

        // Limpar formulário e recarregar tabela
        showForm.reset();
        document.getElementById('showId').value = '';
        carregarShows();
    } catch (error) {
        showAlert('showAlert', `Erro: ${error.message}`, 'danger');
    }
}

async function buscarShow(id) {
    try {
        const show = await fetchAPI(`/shows/${id}`);
        alert(`Show: ${show.nomeArtista}\nData: ${show.data}\nLocal: ${show.local}, ${show.cidade}\nPreço: R$ ${show.precoIngresso}\nIngressos disponíveis: ${show.quantidadeIngressos}\nStatus: ${show.ativo ? 'Ativo' : 'Inativo'}`);
    } catch (error) {
        showAlert('showAlert', `Erro ao buscar show: ${error.message}`, 'danger');
    }
}

// =========== OPERAÇÕES COM INGRESSOS ===========
async function comprarIngresso(event) {
    event.preventDefault();

    const dados = {
        clienteId: parseInt(document.getElementById('ingressoClienteId').value),
        showId: parseInt(document.getElementById('ingressoShowId').value)
    };

    try {
        const result = await fetchAPI('/ingressos/comprar', 'POST', dados);
        showAlert('ingressoAlert', result.message, 'success');
        ingressoForm.reset();
        // Recarregar shows para atualizar quantidades
        if (document.getElementById('shows-tab').classList.contains('active')) {
            carregarShows();
        }
    } catch (error) {
        showAlert('ingressoAlert', `Erro: ${error.message}`, 'danger');
    }
}

// =========== OPERAÇÕES COM PRODUTOS ===========
async function carregarProdutos() {
    showLoading('produtoLoading', true);
    try {
        const produtos = await fetchAPI('/produtos');
        produtoTableBody.innerHTML = '';

        if (!produtos || produtos.length === 0) {
            produtoTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-muted">Nenhum produto encontrado</td>
                </tr>
            `;
            return;
        }

        produtos.forEach(produto => {
            const statusClass = produto.ativo ? 'status-ativo' : 'status-inativo';
            const statusText = produto.ativo ? 'Ativo' : 'Inativo';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${produto._id || 'N/A'}</td>
                <td>${produto.nome}</td>
                <td>R$ ${parseFloat(produto.preco).toFixed(2)}</td>
                <td>${produto.estoque}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="editarProduto('${produto._id}')">
                            <i class="bi bi-pencil"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deletarProduto('${produto._id}', '${produto.nome}')">
                            <i class="bi bi-trash"></i> Deletar
                        </button>
                    </div>
                </td>
            `;
            produtoTableBody.appendChild(row);
        });
    } catch (error) {
        showAlert('produtoAlert', `Erro ao carregar produtos: ${error.message}`, 'danger');
        produtoTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">Erro ao carregar produtos</td>
            </tr>
        `;
    } finally {
        showLoading('produtoLoading', false);
    }
}

async function criarOuAtualizarProduto(event) {
    event.preventDefault();

    const produtoId = document.getElementById('produtoId').value;
    const dados = {
        nome: document.getElementById('produtoNome').value,
        descricao: document.getElementById('produtoDescricao').value,
        preco: parseFloat(document.getElementById('produtoPreco').value),
        estoque: parseInt(document.getElementById('produtoEstoque').value),
        ativo: document.getElementById('produtoAtivo').value === 'true'
    };

    try {
        if (produtoId) {
            // Atualizar
            await fetchAPI(`/produtos/${produtoId}`, 'PUT', dados);
            showAlert('produtoAlert', 'Produto atualizado com sucesso!', 'success');
        } else {
            // Criar
            await fetchAPI('/produtos', 'POST', dados);
            showAlert('produtoAlert', 'Produto criado com sucesso!', 'success');
        }

        // Limpar formulário e recarregar tabela
        produtoForm.reset();
        document.getElementById('produtoId').value = '';
        carregarProdutos();
    } catch (error) {
        showAlert('produtoAlert', `Erro: ${error.message}`, 'danger');
    }
}

async function editarProduto(id) {
    try {
        const produto = await fetchAPI(`/produtos/${id}`);

        document.getElementById('produtoId').value = produto._id;
        document.getElementById('produtoNome').value = produto.nome;
        document.getElementById('produtoDescricao').value = produto.descricao;
        document.getElementById('produtoPreco').value = produto.preco;
        document.getElementById('produtoEstoque').value = produto.estoque;
        document.getElementById('produtoAtivo').value = produto.ativo;

        // Scroll para o formulário
        document.getElementById('produtoForm').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        showAlert('produtoAlert', `Erro ao carregar produto: ${error.message}`, 'danger');
    }
}

async function deletarProduto(id, nome) {
    deleteAction = {
        type: 'produto',
        id: id
    };
    confirmMessage.textContent = `Tem certeza que deseja deletar o produto "${nome}"?`;
    confirmModal.show();
}

// =========== OPERAÇÕES COM USUÁRIOS ===========
async function carregarUsuarios() {
    showLoading('usuarioLoading', true);
    try {
        const usuarios = await fetchAPI('/usuarios');
        usuarioTableBody.innerHTML = '';

        if (!usuarios || usuarios.length === 0) {
            usuarioTableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center text-muted">Nenhum usuário encontrado</td>
                </tr>
            `;
            return;
        }

        usuarios.forEach(usuario => {
            const statusClass = usuario.ativo ? 'status-ativo' : 'status-inativo';
            const statusText = usuario.ativo ? 'Ativo' : 'Inativo';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${usuario.id}</td>
                <td>${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="editarUsuario('${usuario.id}')">
                            <i class="bi bi-pencil"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deletarUsuario('${usuario.id}', '${usuario.nome}')">
                            <i class="bi bi-trash"></i> Deletar
                        </button>
                    </div>
                </td>
            `;
            usuarioTableBody.appendChild(row);
        });
    } catch (error) {
        showAlert('usuarioAlert', `Erro ao carregar usuários: ${error.message}`, 'danger');
        usuarioTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">Erro ao carregar usuários</td>
            </tr>
        `;
    } finally {
        showLoading('usuarioLoading', false);
    }
}

async function criarOuAtualizarUsuario(event) {
    event.preventDefault();

    const usuarioId = document.getElementById('usuarioId').value;
    const dados = {
        nome: document.getElementById('usuarioNome').value,
        email: document.getElementById('usuarioEmail').value,
        ativo: document.getElementById('usuarioAtivo').value === 'true'
    };

    try {
        if (usuarioId) {
            // Atualizar
            await fetchAPI(`/usuarios/${usuarioId}`, 'PUT', dados);
            showAlert('usuarioAlert', 'Usuário atualizado com sucesso!', 'success');
        } else {
            // Criar
            await fetchAPI('/usuarios', 'POST', dados);
            showAlert('usuarioAlert', 'Usuário criado com sucesso!', 'success');
        }

        // Limpar formulário e recarregar tabela
        usuarioForm.reset();
        document.getElementById('usuarioId').value = '';
        carregarUsuarios();
    } catch (error) {
        showAlert('usuarioAlert', `Erro: ${error.message}`, 'danger');
    }
}

async function editarUsuario(id) {
    try {
        const usuario = await fetchAPI(`/usuarios/${id}`);

        document.getElementById('usuarioId').value = usuario.id;
        document.getElementById('usuarioNome').value = usuario.nome;
        document.getElementById('usuarioEmail').value = usuario.email;
        document.getElementById('usuarioAtivo').value = usuario.ativo;

        // Scroll para o formulário
        document.getElementById('usuarioForm').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        showAlert('usuarioAlert', `Erro ao carregar usuário: ${error.message}`, 'danger');
    }
}

async function deletarUsuario(id, nome) {
    deleteAction = {
        type: 'usuario',
        id: id
    };
    confirmMessage.textContent = `Tem certeza que deseja deletar o usuário "${nome}"?`;
    confirmModal.show();
}

// =========== CONFIRMAÇÃO DE EXCLUSÃO ===========
confirmBtn.addEventListener('click', async () => {
    if (!deleteAction) return;

    try {
        if (deleteAction.type === 'cliente') {
            await fetchAPI(`/clientes/${deleteAction.id}`, 'DELETE');
            showAlert('clienteAlert', 'Cliente deletado com sucesso!', 'success');
            carregarClientes();
        } else if (deleteAction.type === 'produto') {
            await fetchAPI(`/produtos/${deleteAction.id}`, 'DELETE');
            showAlert('produtoAlert', 'Produto deletado com sucesso!', 'success');
            carregarProdutos();
        } else if (deleteAction.type === 'usuario') {
            await fetchAPI(`/usuarios/${deleteAction.id}`, 'DELETE');
            showAlert('usuarioAlert', 'Usuário deletado com sucesso!', 'success');
            carregarUsuarios();
        }

        confirmModal.hide();
        deleteAction = null;
    } catch (error) {
        showAlert(
            deleteAction.type === 'cliente' ? 'clienteAlert' :
            deleteAction.type === 'produto' ? 'produtoAlert' : 'usuarioAlert',
            `Erro ao deletar: ${error.message}`,
            'danger'
        );
    }
});

// =========== EVENT LISTENERS ===========
clienteForm.addEventListener('submit', criarOuAtualizarCliente);
showForm.addEventListener('submit', criarOuAtualizarShow);
ingressoForm.addEventListener('submit', comprarIngresso);
produtoForm.addEventListener('submit', criarOuAtualizarProduto);
usuarioForm.addEventListener('submit', criarOuAtualizarUsuario);

document.getElementById('clienteLimpar').addEventListener('click', () => {
    clienteForm.reset();
    document.getElementById('clienteId').value = '';
});

document.getElementById('showLimpar').addEventListener('click', () => {
    showForm.reset();
    document.getElementById('showId').value = '';
});

document.getElementById('produtoLimpar').addEventListener('click', () => {
    produtoForm.reset();
    document.getElementById('produtoId').value = '';
});

document.getElementById('usuarioLimpar').addEventListener('click', () => {
    usuarioForm.reset();
    document.getElementById('usuarioId').value = '';
});

// =========== CARREGAR DADOS AO INICIAR ===========
document.addEventListener('DOMContentLoaded', async () => {
    updateAuthStatus();

    carregarClientes();

    // Recarregar dados quando a aba for ativada
    document.getElementById('clientes-tab').addEventListener('shown.bs.tab', carregarClientes);
    document.getElementById('shows-tab').addEventListener('shown.bs.tab', carregarShows);
    document.getElementById('produtos-tab').addEventListener('shown.bs.tab', carregarProdutos);
    document.getElementById('usuarios-tab').addEventListener('shown.bs.tab', carregarUsuarios);
    document.getElementById('auth-tab').addEventListener('shown.bs.tab', updateAuthStatus);
});

// Auth UI handlers
document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('authEmail').value;
    const password = document.getElementById('authPassword').value;
    try {
        await login(email, password);
        updateAuthStatus();
    } catch (error) {
        showAlert('authAlert', error.message, 'danger');
    }
});

document.getElementById('validateBtn').addEventListener('click', async () => {
    const valid = await validateToken();
    showAlert('authAlert', valid ? 'Token válido!' : 'Token inválido ou expirado', valid ? 'success' : 'warning');
});

document.getElementById('logoutBtn').addEventListener('click', () => {
    clearToken();
    updateAuthStatus();
    showAlert('authAlert', 'Logout realizado!', 'info');
});

document.getElementById('clearTokenBtn').addEventListener('click', () => {
    clearToken();
    updateAuthStatus();
});

function updateAuthStatus() {
    const token = getToken();
    const statusEl = document.getElementById('authStatus');
    const logoutBtn = document.getElementById('logoutBtn');
    if (token) {
        statusEl.innerHTML = `Token: ${token.substring(0,20)}... | Status: Autenticado`;
        statusEl.className = 'alert alert-success';
        logoutBtn.style.display = 'inline-block';
    } else {
        statusEl.innerHTML = 'Token: Nenhum | Status: Não autenticado';
        statusEl.className = 'alert alert-warning';
        logoutBtn.style.display = 'none';
    }
}

// Notifications SSE
let eventSource = null;

document.getElementById('connectSSE').addEventListener('click', () => {
    if (eventSource) return;
    eventSource = new EventSource(`${BROKER_API}/events/avisos`);
    const statusEl = document.getElementById('sseStatus');
    statusEl.innerHTML = 'Status: Conectado - Aguardando mensagens...';
    statusEl.className = 'alert alert-success mb-3';
    document.getElementById('connectSSE').style.display = 'none';
    document.getElementById('disconnectSSE').style.display = 'inline-block';

    eventSource.onmessage = (event) => {
        try {
            const data = JSON.parse(event.data);
            const tbody = document.getElementById('notificacoesTableBody');
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${new Date().toLocaleString()}</td>
                <td>${data.titulo || 'Sem título'}</td>
                <td>${data.mensagem || data.message || 'Sem mensagem'}</td>
                <td>${data.autor || 'Sistema'}</td>
            `;
            tbody.insertBefore(row, tbody.firstChild);
            showAlert('notifAlert', 'Nova notificação recebida!', 'success');
        } catch (e) {
            console.error('Erro parse JSON SSE:', e);
        }
    };

    eventSource.onerror = () => {
        statusEl.innerHTML = 'Status: Erro na conexão SSE';
        statusEl.className = 'alert alert-danger mb-3';
    };
});

document.getElementById('disconnectSSE').addEventListener('click', () => {
    if (eventSource) {
        eventSource.close();
        eventSource = null;
    }
    document.getElementById('sseStatus').innerHTML = 'Status: Desconectado';
    document.getElementById('sseStatus').className = 'alert alert-info mb-3';
    document.getElementById('connectSSE').style.display = 'inline-block';
    document.getElementById('disconnectSSE').style.display = 'none';
});
