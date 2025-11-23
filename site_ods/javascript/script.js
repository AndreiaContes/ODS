/* -------------------------------------------
              JAVASCRIPT UNIFICADO
     - Funciona para as páginas ODS 11 e ODS 17
     - Todas as funções comentadas
--------------------------------------------- */

/*--------------------------------------------
 FUNÇÃO: ANIMAÇÃO AO SCROLL
 Detecta quando elementos entram na viewport
e aplica animação de entrada
--------------------------------------------*/
function animateOnScroll() {
    // Seleciona todos os elementos com a classe 'animate-on-scroll. Ativa a animação de entrada dos 
    // elementos quando eles entram na viewport (a área visível da tela).

    const elements = document.querySelectorAll('.animate-on-scroll');
    //Seleciona todos os elementos do HTML que têm a classe animate-on-scroll.
    //Esses são os elementos que receberão a animação ao aparecer na tela.

    
    // Cria um Intersection Observer, que é uma API moderna do JavaScript para detectar 
    // quando um elemento entra ou sai da viewport.
    const observer = new IntersectionObserver((entries) => {
    
        entries.forEach(entry => {
            // O callback (entries) => { ... } é chamado sempre que algum dos elementos observados entra ou sai da tela.
            if (entry.isIntersecting) {
                // Torna visível e aplica animação
                entry.target.style.opacity = '1'; //garante que o elemento fique visível.
                entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
                //aplica a animação CSS fadeIn, que faz o elemento deslizar de baixo para cima e aparecer gradualmente.
            }
        });
    }, {
        threshold: 0.1 // significa que a animação começa quando pelo menos 10% do elemento está visível.
    });
    
    // Observa cada elemento
    elements.forEach(element => {
        observer.observe(element);
    });
}

// -----------------------------------------
// FUNÇÃO: CONTADOR ANIMADO
// Anima números de 0 até o valor final
// Usado nas estatísticas da ODS 17
// -----------------------------------------
function animateCounters() {
    // Ela é responsável por animar todos os números da seção de estatísticas.

    const counters = document.querySelectorAll('.stat-number');
    //Seleciona todos os elementos HTML com a classe .stat-number.
    //Esses elementos contêm os números que serão animados.
    
    //Para cada contador, o script define como ele vai aumentar gradualmente até o valor final
    counters.forEach(counter => {
        
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // Duração da animação: 2 segundos
        const increment = target / (duration / 16); // Incremento a cada frame (60 FPS)
        let current = 0; // Valor atual do contador
        
        // Função que atualiza o contador
        const updateCounter = () => {
            current += increment; // Incrementa
            if (current < target) {
                // Se ainda não chegou no valor final
                counter.textContent = Math.floor(current); // Atualiza texto
                requestAnimationFrame(updateCounter); // Chama próximo frame
            } else {
                
                counter.textContent = target;
            }
        };
        
        // Cria observador para iniciar contador quando visível
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter(); // Inicia contagem
                    observer.unobserve(entry.target); // Para de observar
                }
            });
        });
        
        // Observa o contador
        observer.observe(counter);
    });
}

// -------------------------------------------
// FUNÇÃO: ANIMAÇÃO DE PROGRESS BARS
// Preenche barras de progresso com animação
// Usado nas metas da ODS 17
// ------------------------------------------
function animateProgressBars() {
    // Seleciona todas as barras de progresso
    const progressBars = document.querySelectorAll('.progress-fill');
    
    // Cria observador para animar quando visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Pega valor de progresso do atributo data-progress
                const progress = entry.target.getAttribute('data-progress');
                // Define largura da barra (com transição CSS)
                entry.target.style.width = progress + '%';
                // Para de observar
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5 // Inicia quando 50% da barra está visível
    });
    
    // Observa cada barra
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// -----------------------------------------------------------
// FUNÇÃO: EXPANSÃO DOS CARDS
// Abre e fecha conteúdo expandido dos cards
// Funciona para ODS 17 (e pode ser adaptado para ODS 11)
// -----------------------------------------------------------

//Cria a função setupCardExpansion().
//A função adiciona eventos de clique a todos os botões que expandem cards.
//O console.log é apenas para depuração, mostrando que a função foi chamada.
function setupCardExpansion() {
    console.log('🔧 Configurando expansão dos cards...');
    
    // Seleciona todos os botões dos cards (Saiba Mais, Explorar, Ver Impactos)
    const btnCards = document.querySelectorAll('.btn-card');
    
    console.log('📌 Botões encontrados:', btnCards.length);
    
    btnCards.forEach(btn => { 
        btn.addEventListener('click', function(e) {  // Para cada botão adiciona um listener de clique. Basicamente uma função que “escuta” 
                                                  // quando o usuário clica em um elemento da página (como um botão, link, imagem etc.)
                                                   // e executa um código em resposta.
            e.preventDefault(); // Evita comportamento padrão 
            e.stopPropagation(); // Evita propagação do evento
            
            // Pega o tipo do card (importante, cooperacao, impacto)
            const cardType = this.getAttribute('data-card');
            // Encontra a área expandida correspondente
            const expandedSection = document.getElementById(`expandido-${cardType}`);
            // Encontra o card pai. (O <div class="card" ...> é o card pai. Todos os elementos dentro dele — ícone, imagem, título, botão
            //  e área expandida — são filhos desse card.)
            const card = this.closest('.card');
            
            console.log('🖱️ Clicou no card:', cardType);
            console.log('📦 Área expandida encontrada:', expandedSection);
            
            // Se não encontrou a área expandida, mostra erro
            if (!expandedSection) {
                console.error('❌ Área expandida não encontrada para:', cardType);
                return;
            }
            
            // TOGGLE (Alternar): Se já está aberto, fecha. Se está fechado, abre.
            if (expandedSection.classList.contains('ativo')) {
                // FECHA o card
                console.log('🔽 Fechando card...');
                expandedSection.classList.remove('ativo');
                
                // Muda texto do botão de volta
                this.innerHTML = '<i class="fas fa-plus-circle"></i> ' + 
                    (cardType === 'importante' ? 'Saiba Mais' : 
                     cardType === 'cooperacao' ? 'Explorar' : 'Ver Impactos');
            } else {
                // ABRE o card
                console.log('🔼 Abrindo card...');
                
                // Primeiro, fecha todos os outros cards
                document.querySelectorAll('.card-expandido').forEach(section => {
                    section.classList.remove('ativo');
                });
                
                // Reseta texto de todos os botões
                document.querySelectorAll('.btn-card').forEach(b => {
                    const type = b.getAttribute('data-card');
                    b.innerHTML = '<i class="fas fa-plus-circle"></i> ' + 
                        (type === 'importante' ? 'Saiba Mais' : 
                         type === 'cooperacao' ? 'Explorar' : 'Ver Impactos');
                });
                
                // Abre o card clicado
                expandedSection.classList.add('ativo');
                
                // Muda texto do botão para "Recolher"
                this.innerHTML = '<i class="fas fa-minus-circle"></i> Recolher';
                
                // Scroll suave até o card (após pequeno delay)
                setTimeout(() => {
                    card.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest' 
                    });
                }, 100);
            }
        });
    });
    
    // Seleciona todos os botões "Fechar"
    const btnFechar = document.querySelectorAll('.btn-fechar');
    
    console.log('Botões fechar encontrados:', btnFechar.length);
    
    // Para cada botão "Fechar"
    btnFechar.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault(); // Evita comportamento padrão
            e.stopPropagation(); // Evita propagação do evento
            
            // Pega o tipo do card
            const cardType = this.getAttribute('data-card');
            // Encontra a área expandida
            const expandedSection = document.getElementById(`expandido-${cardType}`);
            
            console.log('Fechando card:', cardType);
            
            if (expandedSection) {
                // Remove classe ativo (fecha)
                expandedSection.classList.remove('ativo');
                
                // Reseta o botão correspondente
                const btnCard = document.querySelector(`.btn-card[data-card="${cardType}"]`);
                if (btnCard) {
                    btnCard.innerHTML = '<i class="fas fa-plus-circle"></i> ' + 
                        (cardType === 'importante' ? 'Saiba Mais' : 
                         cardType === 'cooperacao' ? 'Explorar' : 'Ver Impactos');
                }
            }
        });
    });
    
    console.log('Expansão dos cards configurada com sucesso!');
}

// ==========================================
// FUNÇÃO: SCROLL SUAVE
// Clique no indicador de scroll (seta) rola a página
// Usado no banner da ODS 17
// ==========================================
function setupSmoothScroll() {
    // Seleciona o indicador de scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    // Se existe na página
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            // Encontra a seção de estatísticas
            const statsSection = document.querySelector('.stats-section');
            if (statsSection) {
                // Rola suavemente até ela
                statsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// ==========================================
// FUNÇÃO: EFEITO PARALLAX
// Banner se move conforme scroll da página
// Cria efeito de profundidade
// ==========================================
function setupParallax() {
    // Seleciona o banner da ODS 17
    const banner = document.querySelector('.banner-ods17');
    
    // Se existe na página
    if (banner) {
        // Adiciona listener de scroll
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset; // Posição do scroll
            // Move o background mais devagar que o scroll (0.5x)
            banner.style.backgroundPositionY = scrollPosition * 0.5 + 'px';
        });
    }
}

// ==========================================
// FUNÇÃO: ANIMAÇÃO SEQUENCIAL DOS CARDS
// Cards aparecem um após o outro
// Cria efeito visual mais interessante
// ==========================================
function staggerCardAnimation() {
    // Seleciona cards do carrossel
    const cards = document.querySelectorAll('.carousel-container .card');
    
    // Para cada card, define delay de animação
    cards.forEach((card, index) => {
        // Card 1: 0s, Card 2: 0.2s, Card 3: 0.4s
        card.style.animationDelay = `${index * 0.2}s`;
    });
}

// ==========================================
// FUNÇÃO: LAZY LOADING DE IMAGENS
// Carrega imagens apenas quando visíveis
// Melhora performance da página
// ==========================================
function setupLazyLoading() {
    // Seleciona todas as imagens dos cards
    const images = document.querySelectorAll('.card-img');
    
    // Cria observador
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded'); // Adiciona classe
                imageObserver.unobserve(img); // Para de observar
            }
        });
    });
    
    // Observa cada imagem
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// FUNÇÃO: TOOLTIPS PARA ÍCONES
// Mostra dica ao passar mouse sobre ícones
// Usado nos ícones das metas da ODS 17
// ==========================================
function setupTooltips() {
    // Seleciona ícones dentro das metas
    const icons = document.querySelectorAll('.meta-icon i');
    
    // Textos dos tooltips para cada ícone
    const tooltipTexts = {
        'fa-money-bill-wave': 'Recursos Financeiros',
        'fa-handshake': 'Parcerias Estratégicas',
        'fa-balance-scale': 'Equilíbrio e Justiça',
        'fa-building': 'Infraestrutura',
        'fa-microchip': 'Tecnologia Avançada'
    };
    
    // Para cada ícone
    icons.forEach(icon => {
        // Quando mouse entra no ícone
        icon.addEventListener('mouseenter', function(e) {
            // Encontra a classe do ícone Font Awesome
            const iconClass = Array.from(this.classList).find(cls => cls.startsWith('fa-'));
            // Pega texto do tooltip
            const tooltipText = tooltipTexts[iconClass];
            
            // Se existe texto para esse ícone
            if (tooltipText) {
                // Cria elemento do tooltip
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = tooltipText;
                // Estilo inline do tooltip
                tooltip.style.cssText = `
                    position: absolute;
                    background: rgba(0,0,0,0.8);
                    color: white;
                    padding: 8px 12px;
                    border-radius: 6px;
                    font-size: 0.9em;
                    pointer-events: none;
                    z-index: 1000;
                    top: ${e.pageY + 10}px;
                    left: ${e.pageX + 10}px;
                `;
                // Adiciona ao body
                document.body.appendChild(tooltip);
                
                // Quando mouse sai, remove tooltip
                this.addEventListener('mouseleave', () => {
                    tooltip.remove();
                }, { once: true }); // Executa apenas uma vez
            }
        });
    });
}

// ==========================================
// FUNÇÃO: FORMULÁRIO DE CONTATO
// Processa envio do formulário (se existir)
// Mostra mensagem de sucesso
// ==========================================
function setupContactForm() {
    const form = document.getElementById("form-contato");
    
    // Se existe formulário na página
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault(); // Impede recarregar a página
            
            // Mostra mensagem de sucesso
            const mensagem = document.getElementById("mensagem-sucesso");
            if (mensagem) {
                mensagem.style.display = "block";
            }
            
            // Limpa campos do formulário
            this.reset();
        });
    }
}

// ==========================================
// FUNÇÃO: DEBOUNCE
// Otimiza eventos que disparam muitas vezes
// Usado para melhorar performance do scroll
// ==========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==========================================
// INICIALIZAÇÃO
// Executa todas as funções quando página carrega
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada!');
    console.log('Inicializando scripts...');
    
    // Executa todas as funções de inicialização
    animateOnScroll();
    animateCounters();
    animateProgressBars();
    setupCardExpansion(); // FUNÇÃO PRINCIPAL PARA CARDS EXPANSÍVEIS
    setupSmoothScroll();
    setupParallax();
    staggerCardAnimation();
    setupLazyLoading();
    setupTooltips();
    setupContactForm();
    
    console.log('Todas as funções foram inicializadas!');
    console.log('Site pronto para uso!');
});

//------------------------------------------------
// OTIMIZAÇÃO: DEBOUNCE NO SCROLLDebounce é uma técnica
// usada para evitar que uma função seja executada muitas
// vezes seguidas em um curto intervalo de tempo.
// Evita executar código toda vez que scroll muda
//SCROLL é o ato de rolar a página para cima ou para baixo
// -----------------------------------------------
window.addEventListener('scroll', debounce(() => {
    // Código otimizado para scroll
   }, 10)); // Executa no máximo a cada 10ms