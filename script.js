// Elementos do DOM
const loginForm = document.getElementById('loginForm');
const cadastroForm = document.getElementById('cadastroForm');
const togglePassword = document.getElementById('togglePassword');
const senhaInput = document.getElementById('senha');
const loginBtn = document.getElementById('loginBtn');
const cadastroModal = document.getElementById('cadastroModal');
const closeModal = document.querySelector('.close-modal');
const signupLink = document.querySelector('.signup-link');

// Mostrar/ocultar senha
togglePassword.addEventListener('click', function() {
    const type = senhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
    senhaInput.setAttribute('type', type);
    this.innerHTML = type === 'password' ? '<i class="uil uil-eye"></i>' : '<i class="uil uil-eye-slash"></i>';
});

// Abrir modal de cadastro
signupLink.addEventListener('click', function(e) {
    e.preventDefault();
    cadastroModal.style.display = 'block';
});

// Fechar modal
closeModal.addEventListener('click', function() {
    cadastroModal.style.display = 'none';
});

// Fechar modal clicando fora
window.addEventListener('click', function(e) {
    if (e.target === cadastroModal) {
        cadastroModal.style.display = 'none';
    }
});

// Login
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    // Validação básica
    if (!email || !senha) {
        showAlert('Por favor, preencha todos os campos.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Por favor, insira um e-mail válido.', 'error');
        return;
    }
    
    // Simular loading
    const btnText = loginBtn.querySelector('.btn-text');
    const spinner = loginBtn.querySelector('.loading-spinner');
    
    btnText.style.opacity = '0';
    spinner.style.display = 'block';
    loginBtn.disabled = true;
    
    // Simular requisição de login
    setTimeout(() => {
        // Credenciais de exemplo (em um sistema real, isso viria de um backend)
        const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
        const usuario = usuarios.find(u => u.email === email && u.senha === senha);
        
        if (usuario || (email === 'demo@revestir.com' && senha === '123456')) {
            // Salvar sessão
            const sessao = {
                logado: true,
                usuario: usuario || { nome: 'Usuário Demo', email: email }
            };
            localStorage.setItem('sessao', JSON.stringify(sessao));
            
            showAlert('Login realizado com sucesso!', 'success');
            
            // Redirecionar para início
            setTimeout(() => {
                window.location.href = 'inicio.html';
            }, 1000);
            
        } else {
            showAlert('E-mail ou senha incorretos.', 'error');
            
            // Resetar botão
            btnText.style.opacity = '1';
            spinner.style.display = 'none';
            loginBtn.disabled = false;
        }
    }, 1500);
});

// Cadastro
cadastroForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nomeCompleto').value;
    const email = document.getElementById('emailCadastro').value;
    const senha = document.getElementById('senhaCadastro').value;
    const confirmarSenha = document.getElementById('confirmarSenha').value;
    
    // Validações
    if (!nome || !email || !senha || !confirmarSenha) {
        showAlert('Por favor, preencha todos os campos.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Por favor, insira um e-mail válido.', 'error');
        return;
    }
    
    if (senha.length < 6) {
        showAlert('A senha deve ter pelo menos 6 caracteres.', 'error');
        return;
    }
    
    if (senha !== confirmarSenha) {
        showAlert('As senhas não coincidem.', 'error');
        return;
    }
    
    // Verificar se usuário já existe
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    if (usuarios.find(u => u.email === email)) {
        showAlert('Este e-mail já está cadastrado.', 'error');
        return;
    }
    
    // Salvar novo usuário
    const novoUsuario = {
        id: Date.now(),
        nome: nome,
        email: email,
        senha: senha,
        dataCadastro: new Date().toISOString()
    };
    
    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    showAlert('Conta criada com sucesso! Faça login para continuar.', 'success');
    
    // Fechar modal e limpar formulário
    setTimeout(() => {
        cadastroModal.style.display = 'none';
        cadastroForm.reset();
    }, 2000);
});

// Login com Google
document.querySelector('.google-btn').addEventListener('click', function() {
    showAlert('Login com Google em desenvolvimento...', 'info');
});

// Login com Facebook
document.querySelector('.facebook-btn').addEventListener('click', function() {
    showAlert('Login com Facebook em desenvolvimento...', 'info');
});

// Funções auxiliares
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showAlert(message, type) {
    // Remover alertas anteriores
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Criar novo alerta
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideDown 0.3s ease;
        max-width: 90%;
        text-align: center;
    `;
    
    // Cores baseadas no tipo
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        info: '#2196F3',
        warning: '#ff9800'
    };
    
    alert.style.background = colors[type] || colors.info;
    
    document.body.appendChild(alert);
    
    // Remover após 3 segundos
    setTimeout(() => {
        alert.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

// Verificar se já está logado
document.addEventListener('DOMContentLoaded', function() {
    const sessao = JSON.parse(localStorage.getItem('sessao') || '{}');
    if (sessao.logado) {
        window.location.href = 'inicio.html';
    }
    
    // Adicionar CSS para animações do alerta
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { transform: translate(-50%, -100%); opacity: 0; }
            to { transform: translate(-50%, 0); opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translate(-50%, 0); opacity: 1; }
            to { transform: translate(-50%, -100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});