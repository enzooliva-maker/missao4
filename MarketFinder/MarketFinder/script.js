// Aguarda o DOM ser totalmente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DADOS DOS SERVIÇOS ---
    // Array de objetos representando cada serviço
    const servicesData = [
        {//Array 1
            id: 1,
            name: "Manicure & Pedicure",
            category: "beleza",
            description: "Cuidados completos para suas unhas, com esmaltação e hidratação.",
            price: 70.00,
            icon: "fa-solid fa-hand-sparkles"
        },
        {//Array 2
            id: 2,
            name: "Reparos Elétricos Residenciais",
            category: "manutencao",
            description: "Instalação de tomadas, troca de disjuntores e reparos em geral.",
            price: 150.00,
            icon: "fa-solid fa-bolt"
        },
        {//Array 3
            id: 3,
            name: "Desenvolvimento de Landing Page",
            category: "tecnologia",
            description: "Criação de páginas de alta conversão para seu negócio ou produto.",
            price: 450.00,
            icon: "fa-solid fa-file-code"
        },
        {//Array 4
            id: 4,
            name: "Aula Particular de Violão",
            category: "aulas",
            description: "Aulas para iniciantes e intermediários, com foco em música popular.",
            price: 80.00,
            icon: "fa-solid fa-guitar"
        },
        {//Array 5
            id: 5,
            name: "Formatação de Computadores",
            category: "tecnologia",
            description: "Limpeza, otimização e instalação de sistema operacional e programas.",
            price: 120.00,
            icon: "fa-solid fa-desktop"
        },
        {//Array 6
            id: 6,
            name: "Design de Sobrancelhas",
            category: "beleza",
            description: "Modelagem e aplicação de henna para um olhar marcante.",
            price: 50.00,
            icon: "fa-solid fa-eye"
        },
        {//Array 7
            id: 7,
            name: "Pequenos Reparos Hidráulicos",
            category: "manutencao",
            description: "Troca de torneiras, reparo de vazamentos e desentupimentos.",
            price: 180.00,
            icon: "fa-solid fa-faucet-drip"
        },
        {//Array 8
            id: 8,
            name: "Aulas de Inglês para Conversação",
            category: "aulas",
            description: "Foque na fluência e perca o medo de falar inglês com aulas dinâmicas.",
            price: 95.00,
            icon: "fa-solid fa-language"
        }
    ];

    // --- 2. SELETORES DO DOM ---
    const catalog = document.getElementById('services-catalog');
    const filterButtonsContainer = document.getElementById('filter-buttons');
    const searchInput = document.getElementById('search-input');
    const clearSearchButton = document.getElementById('clear-search');

    // --- 3. VARIÁVEIS DE ESTADO ---
    let activeCategory = 'todos';
    let searchTerm = '';

    // --- 4. FUNÇÕES ---

    /**
     * Filtra os serviços com base na categoria e termo de pesquisa
     * @returns {Array} Array de serviços filtrados
     */
    const getFilteredServices = () => {
        return servicesData.filter(service => {
            // Filtro por categoria
            const categoryMatch = activeCategory === 'todos' || service.category === activeCategory;
            
            // Filtro por termo de pesquisa
            const searchMatch = searchTerm === '' || 
                service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                service.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            return categoryMatch && searchMatch;
        });
    };

    /**
     * Renderiza os serviços no catálogo.
     * @param {Array} services - O array de serviços a ser exibido.
     */
    const renderServices = (services) => {
        // Limpa o conteúdo atual do catálogo
        catalog.innerHTML = '';

        // Se nenhum serviço for encontrado, exibe uma mensagem
        if (services.length === 0) {
            const noResultsMessage = searchTerm ? 
                `Nenhum serviço encontrado para "${searchTerm}".` : 
                'Nenhum serviço encontrado para esta categoria.';
            catalog.innerHTML = `<p style="text-align: center; color: var(--light-text-color); font-size: 1.1rem; margin: 2rem 0;">${noResultsMessage}</p>`;
            return;
        }

        // Itera sobre o array e cria o HTML para cada card de serviço
        services.forEach(service => {
            const serviceCard = `
                <div class="service-card" data-category="${service.category}">
                    <div class="card-header">
                        <div class="card-icon">
                            <i class="${service.icon}"></i>
                        </div>
                        <span class="service-category">${service.category.charAt(0).toUpperCase() + service.category.slice(1)}</span>
                    </div>
                    <h3>${service.name}</h3>
                    <p class="description">${service.description}</p>
                    <p class="service-price">R$ ${service.price.toFixed(2).replace('.', ',')}</p>
                </div>
            `;
            // Adiciona o novo card ao catálogo
            catalog.innerHTML += serviceCard;
        });
    };

    /**
     * Atualiza a exibição dos serviços com base nos filtros ativos
     */
    const updateServiceDisplay = () => {
        const filteredServices = getFilteredServices();
        renderServices(filteredServices);
    };

    // --- 5. LÓGICA DE FILTRAGEM E EVENTOS ---

    // Adiciona um listener de clique no container dos botões (event delegation)
    filterButtonsContainer.addEventListener('click', (event) => {
        const clickedButton = event.target.closest('.filter-btn');

        if (!clickedButton) return; // Se o clique não foi em um botão, ignora

        // Remove a classe 'active' de todos os botões
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        // Adiciona a classe 'active' ao botão clicado
        clickedButton.classList.add('active');

        // Atualiza a categoria ativa
        activeCategory = clickedButton.dataset.category;

        // Atualiza a exibição
        updateServiceDisplay();
    });

    // Evento de digitação na caixa de pesquisa
    searchInput.addEventListener('input', (event) => {
        searchTerm = event.target.value.trim();
        
        // Mostra/esconde o botão de limpar pesquisa
        if (searchTerm) {
            clearSearchButton.classList.add('visible');
        } else {
            clearSearchButton.classList.remove('visible');
        }

        // Atualiza a exibição
        updateServiceDisplay();
    });

    // Evento para limpar a pesquisa
    clearSearchButton.addEventListener('click', () => {
        searchInput.value = '';
        searchTerm = '';
        clearSearchButton.classList.remove('visible');
        searchInput.focus();
        updateServiceDisplay();
    });

    // Evento para pesquisar ao pressionar Enter
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            searchInput.blur();
        }
    });

    // --- 6. INICIALIZAÇÃO ---
    // Renderiza todos os serviços na primeira carga da página
    updateServiceDisplay();
});