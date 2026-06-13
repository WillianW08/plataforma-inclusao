// ==========================================
// PLATAFORMA DE INCLUSÃO DIGITAL
// Script Principal - JavaScript
// ========================================== */

// Estado da aplicação
const app = {
    tutoriais: [],
    completos: [],
    filtroAtual: 'todos',
    
    init() {
        this.carregarTutoriais();
        this.carregarCompletos();
        this.setupEventos();
        this.renderizarTutoriais();
    },
    
    // Carregar tutoriais do JSON
    carregarTutoriais() {
        // Dados de exemplo (substitua com fetch de um arquivo JSON se necessário)
        this.tutoriais = [
            {
                id: 1,
                titulo: 'Iniciando no Computador',
                nivel: 'basico',
                descricao: 'Aprenda os conceitos básicos do computador: mouse, teclado e tela.',
                duracao: '10 min',
                conteudo: `
                    <h4>O que é um Computador?</h4>
                    <p>Um computador é uma máquina que processa informações. Ele possui três partes principais:</p>
                    <ul>
                        <li><strong>Monitor:</strong> A tela onde você vê as imagens</li>
                        <li><strong>Teclado:</strong> Usado para digitar texto</li>
                        <li><strong>Mouse:</strong> Usado para apontar e clicar</li>
                    </ul>
                    <h4>Como Usar o Mouse</h4>
                    <p>O mouse é um dispositivo que controla um apontador na tela:</p>
                    <ul>
                        <li><strong>Clique simples:</strong> Pressione o botão esquerdo uma vez</li>
                        <li><strong>Duplo clique:</strong> Pressione rapidamente duas vezes</li>
                        <li><strong>Clique direito:</strong> Pressione o botão direito para ver opções</li>
                    </ul>
                `
            },
            {
                id: 2,
                titulo: 'Usando a Internet',
                nivel: 'basico',
                descricao: 'Entenda como funciona a internet e como navegar em sites.',
                duracao: '15 min',
                conteudo: `
                    <h4>O que é Internet?</h4>
                    <p>A internet é uma rede global que conecta computadores de todo o mundo, permitindo compartilhar informações instantaneamente.</p>
                    <h4>Navegadores Web</h4>
                    <p>Um navegador é um programa que permite acessar a internet. Os mais conhecidos são:</p>
                    <ul>
                        <li>Google Chrome</li>
                        <li>Mozilla Firefox</li>
                        <li>Microsoft Edge</li>
                    </ul>
                    <h4>Como Buscar Informações</h4>
                    <p>Use sites de busca como Google para encontrar o que você precisa. Digite suas palavras-chave e pressione Enter.</p>
                `
            },
            {
                id: 3,
                titulo: 'Email Básico',
                nivel: 'basico',
                descricao: 'Aprenda a criar e usar email para se comunicar.',
                duracao: '12 min',
                conteudo: `
                    <h4>O que é Email?</h4>
                    <p>Email é um serviço que permite enviar e receber mensagens pela internet. É como o correio, mas muito mais rápido!</p>
                    <h4>Criando um Email</h4>
                    <p>Você pode criar um email gratuitamente em sites como:</p>
                    <ul>
                        <li>Gmail (google.com)</li>
                        <li>Hotmail/Outlook (microsoft.com)</li>
                        <li>Yahoo (yahoo.com)</li>
                    </ul>
                    <h4>Enviando um Email</h4>
                    <p>Após criar sua conta, você pode enviar mensagens clicando em "Novo Email" e digitando o endereço do destinatário.</p>
                `
            },
            {
                id: 4,
                titulo: 'Redes Sociais - Facebook',
                nivel: 'intermediario',
                descricao: 'Conecte-se com amigos e família no Facebook.',
                duracao: '20 min',
                conteudo: `
                    <h4>Sobre o Facebook</h4>
                    <p>Facebook é uma rede social que permite você se conectar com amigos e família de todo o mundo.</p>
                    <h4>Criando sua Conta</h4>
                    <p>Acesse facebook.com e clique em "Criar Nova Conta". Você precisará de:</p>
                    <ul>
                        <li>Nome completo</li>
                        <li>Email ou telefone</li>
                        <li>Data de nascimento</li>
                        <li>Uma senha segura</li>
                    </ul>
                    <h4>Encontrando Amigos</h4>
                    <p>Use a barra de busca para procurar amigos e family. Quando encontrar, clique em "Adicionar como amigo".</p>
                `
            },
            {
                id: 5,
                titulo: 'YouTube - Assistir Vídeos',
                nivel: 'intermediario',
                descricao: 'Aprenda a assistir vídeos e se inscrever em canais no YouTube.',
                duracao: '15 min',
                conteudo: `
                    <h4>O que é YouTube?</h4>
                    <p>YouTube é um site onde você pode assistir a vídeos sobre praticamente qualquer assunto.</p>
                    <h4>Assistindo Vídeos</h4>
                    <p>Abra youtube.com, use a barra de busca para encontrar o tema desejado e clique no vídeo.</p>
                    <h4>Se Inscrevendo em Canais</h4>
                    <p>Encontre um canal que você gosta e clique em "Se Inscrever" para receber notificações de novos vídeos.</p>
                `
            },
            {
                id: 6,
                titulo: 'Segurança Online',
                nivel: 'avancado',
                descricao: 'Proteja-se de fraudes e golpes na internet.',
                duracao: '25 min',
                conteudo: `
                    <h4>Cuidados Essenciais</h4>
                    <p>A internet pode ser insegura. Siga estas regras:</p>
                    <ul>
                        <li>Nunca compartilhe sua senha com ninguém</li>
                        <li>Não clique em links suspeitos</li>
                        <li>Cuidado com emails solicitando informações pessoais</li>
                        <li>Use senhas fortes (letras, números e símbolos)</li>
                    </ul>
                    <h4>Reconhecendo Golpes</h4>
                    <p>Desconfie de mensagens que oferecem prêmios ou pedem dinheiro urgentemente. Isso geralmente é um golpe!</p>
                    <h4>Antivírus</h4>
                    <p>Mantenha seu computador protegido com um antivírus atualizado.</p>
                `
            }
        ];
    },
    
    // Carregar tutoriais completos do localStorage
    carregarCompletos() {
        const salvos = localStorage.getItem('tutoriaisCompletos');
        if (salvos) {
            this.completos = JSON.parse(salvos);
        }
    },
    
    // Salvar tutoriais completos
    salvarCompletos() {
        localStorage.setItem('tutoriaisCompletos', JSON.stringify(this.completos));
    },
    
    // Configurar eventos
    setupEventos() {
        // Filtros
        document.querySelectorAll('.botao-filtro').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.botao-filtro').forEach(b => b.classList.remove('ativo'));
                e.target.classList.add('ativo');
                this.filtroAtual = e.target.dataset.filtro;
                this.renderizarTutoriais();
            });
        });
        
        // Modal
        const modal = document.getElementById('modal-tutorial');
        const btnFechar = document.querySelector('.botao-fechar');
        const btnFecharModal = document.getElementById('btn-fechar-modal');
        
        btnFechar.addEventListener('click', () => this.fecharModal());
        btnFecharModal.addEventListener('click', () => this.fecharModal());
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.fecharModal();
        });
        
        // Botão marcar completo
        document.getElementById('btn-marcar-completo').addEventListener('click', (e) => {
            this.marcarCompleto();
            e.target.textContent = 'Marcado como Completo! ✓';
            e.target.disabled = true;
        });
        
        // Formulário de contato
        document.getElementById('form-contato').addEventListener('submit', (e) => {
            e.preventDefault();
            this.enviarFormulario();
        });
        
        // Menu de navegação
        document.querySelectorAll('.link-menu').forEach(link => {
            link.addEventListener('click', () => {
                document.querySelectorAll('.link-menu').forEach(l => l.classList.remove('ativo'));
                link.classList.add('ativo');
            });
        });
    },
    
    // Renderizar tutoriais
    renderizarTutoriais() {
        const container = document.getElementById('lista-tutoriais');
        container.innerHTML = '';
        
        const filtrados = this.filtroAtual === 'todos' 
            ? this.tutoriais 
            : this.tutoriais.filter(t => t.nivel === this.filtroAtual);
        
        filtrados.forEach(tutorial => {
            const completo = this.completos.includes(tutorial.id);
            const cartao = document.createElement('div');
            cartao.className = 'cartao-tutorial';
            cartao.setAttribute('role', 'button');
            cartao.setAttribute('tabindex', '0');
            
            cartao.innerHTML = `
                <div class="cartao-cabecalho">
                    <h3 class="cartao-titulo">${tutorial.titulo}</h3>
                </div>
                <div class="cartao-corpo">
                    <span class="nivel nivel-${tutorial.nivel}">
                        ${tutorial.nivel.charAt(0).toUpperCase() + tutorial.nivel.slice(1)}
                    </span>
                    ${completo ? '<span class="cartao-completo">✓ Completo</span>' : ''}
                    <p class="cartao-descricao">${tutorial.descricao}</p>
                    <p class="cartao-duracao">⏱️ Tempo: ${tutorial.duracao}</p>
                </div>
            `;
            
            cartao.addEventListener('click', () => this.abrirTutorial(tutorial));
            cartao.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    this.abrirTutorial(tutorial);
                }
            });
            
            container.appendChild(cartao);
        });
        
        this.atualizarProgresso();
    },
    
    // Abrir modal com tutorial
    abrirTutorial(tutorial) {
        const modal = document.getElementById('modal-tutorial');
        document.getElementById('titulo-modal').textContent = tutorial.titulo;
        document.getElementById('corpo-modal').innerHTML = tutorial.conteudo;
        
        const nivelDiv = document.querySelector('.nivel-dificuldade');
        nivelDiv.innerHTML = `<span class="nivel nivel-${tutorial.nivel}">Nível: ${tutorial.nivel.charAt(0).toUpperCase() + tutorial.nivel.slice(1)}</span>`;
        
        const btnMarcar = document.getElementById('btn-marcar-completo');
        if (this.completos.includes(tutorial.id)) {
            btnMarcar.textContent = 'Marcado como Completo! ✓';
            btnMarcar.disabled = true;
        } else {
            btnMarcar.textContent = 'Marcar como Completo';
            btnMarcar.disabled = false;
            btnMarcar.dataset.id = tutorial.id;
        }
        
        modal.removeAttribute('hidden');
        modal.focus();
    },
    
    // Fechar modal
    fecharModal() {
        const modal = document.getElementById('modal-tutorial');
        modal.setAttribute('hidden', '');
    },
    
    // Marcar tutorial como completo
    marcarCompleto() {
        const id = parseInt(document.getElementById('btn-marcar-completo').dataset.id);
        if (!this.completos.includes(id)) {
            this.completos.push(id);
            this.salvarCompletos();
            this.renderizarTutoriais();
        }
    },
    
    // Atualizar barra de progresso
    atualizarProgresso() {
        const total = this.tutoriais.length;
        const completos = this.completos.length;
        const percentual = (completos / total) * 100;
        
        document.getElementById('contador-completos').textContent = completos;
        document.getElementById('progresso-barra').style.width = percentual + '%';
    },
    
    // Enviar formulário de contato
    enviarFormulario() {
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;
        
        // Simulação - em um projeto real, isso seria enviado para um servidor
        alert(`Obrigado, ${nome}!\n\nSua mensagem foi recebida.\nResponderemos em breve no email: ${email}`);
        
        // Limpar formulário
        document.getElementById('form-contato').reset();
    }
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
