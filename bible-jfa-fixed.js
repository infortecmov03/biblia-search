/**
 * BIBLE JFA - Classe principal da aplicação Bíblia
 * Versão responsiva com suporte a múltiplos idiomas
 * @class BibleJFA
 */
class BibleJFA {
    /**
     * Construtor da classe BibleJFA
     * @param {Object} options - Opções de configuração
     */
    constructor(options = {}) {
        // Configurações padrão
        this.defaultOptions = {
            container: null,
            showSearch: true,
            initialVersion: 'acf',
            initialBook: 'genesis',
            initialChapter: 1,
            initialLanguage: 'pt',
            dataUrl: 'bible-data.json'
        };

        // Mescla opções padrão com as fornecidas
        this.options = { ...this.defaultOptions, ...options };
        
        // Dados da Bíblia
        this.versions = {};
        this.books = {};
        this.verses = {};
        this.languages = {};
        
        // Estado atual
        this.currentVersion = this.options.initialVersion;
        this.currentBook = this.options.initialBook;
        this.currentChapter = this.options.initialChapter;
        this.currentLanguage = this.options.initialLanguage;
        
        // Estado da UI
        this.isMenuOpen = false;
        this.isSearchOpen = false;
        
        // Inicializa a aplicação
        this.init();
    }

    /**
     * Inicializa a aplicação
     * @async
     */
    async init() {
        console.log('🚀 BibleJFA iniciando...');
        
        // Carrega dados da Bíblia
        await this.loadBibleData();
        
        // Cria a interface baseada no container
        if (this.options.container) {
            console.log('📦 Criando interface em container:', this.options.container);
            this.createInterface();
        } else {
            console.log('🏠 Criando interface standalone');
            this.createStandaloneInterface();
        }
        
        // Carrega dados iniciais
        this.loadInitialData();
        
        // Configura responsividade
        this.setupResponsive();
        
        console.log('✅ BibleJFA carregado com sucesso!');
    }

    /**
     * Carrega dados da Bíblia do arquivo JSON
     * @async
     */
    async loadBibleData() {
        try {
            const response = await fetch(this.options.dataUrl);
            const bibleData = await response.json();
            
            // Armazena os dados
            this.languages = bibleData.languages;
            this.versions = bibleData.versions;
            this.books = bibleData.books;
            this.verses = bibleData.verses;
            
            console.log(`📚 Carregados ${Object.keys(this.books).length} livros`);
            console.log(`🌐 Idiomas disponíveis: ${Object.keys(this.languages).join(', ')}`);
            
        } catch (error) {
            console.error('❌ Erro ao carregar dados da Bíblia:', error);
            // Fallback para dados mínimos
            this.loadFallbackData();
        }
    }

    /**
     * Carrega dados mínimos em caso de falha
     */
    loadFallbackData() {
        console.log('📖 Carregando dados mínimos...');
        
        this.languages = {
            'pt': 'Português',
            'en': 'English'
        };
        
        this.versions = {
            'acf': { name: 'Almeida Corrigida Fiel', language: 'pt' },
            'nvi': { name: 'Nova Versão Internacional', language: 'pt' },
            'kjv': { name: 'King James Version', language: 'en' }
        };
        
        this.books = {
            "genesis": { "name": "Gênesis", "chapters": 50, "testament": "old" },
            "exodus": { "name": "Êxodo", "chapters": 40, "testament": "old" },
            "john": { "name": "João", "chapters": 21, "testament": "new" },
            "psalms": { "name": "Salmos", "chapters": 150, "testament": "old" },
            "matthew": { "name": "Mateus", "chapters": 28, "testament": "new" }
        };

        this.verses = {
            "genesis": {
                "1": {
                    "acf": {
                        "1": "No princípio, criou Deus os céus e a terra.",
                        "2": "E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.",
                        "3": "E disse Deus: Haja luz; e houve luz."
                    },
                    "nvi": {
                        "1": "No princípio Deus criou os céus e a terra.",
                        "2": "Era a terra sem forma e vazia; trevas cobriam a face do abismo, e o Espírito de Deus se movia sobre a face das águas.",
                        "3": "Disse Deus: 'Haja luz', e houve luz."
                    },
                    "kjv": {
                        "1": "In the beginning God created the heaven and the earth.",
                        "2": "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
                        "3": "And God said, Let there be light: and there was light."
                    }
                }
            },
            "john": {
                "3": {
                    "acf": {
                        "16": "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna."
                    },
                    "nvi": {
                        "16": "Porque Deus tanto amou o mundo que deu o seu Filho Unigênito, para que todo o que nele crer não pereça, mas tenha a vida eterna."
                    },
                    "kjv": {
                        "16": "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."
                    }
                }
            }
        };
    }

    /**
     * Cria a interface standalone (automática)
     */
    createStandaloneInterface() {
        const interfaceHTML = `
            <div id="bible-jfa-app" class="bible-app">
                <!-- ===== HEADER MOBILE ===== -->
                <div class="bible-header-mobile">
                    <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menu">
                        <span class="menu-icon">☰</span>
                    </button>
                    <div class="header-title">
                        <h1>📖 ${this.getText('bible')}</h1>
                    </div>
                    <button class="search-toggle" id="search-toggle" aria-label="Abrir pesquisa">
                        <span class="search-icon">🔍</span>
                    </button>
                </div>

                <!-- ===== HEADER DESKTOP ===== -->
                <div class="bible-header-desktop">
                    <div class="header-content">
                        <h1>📖 ${this.getText('holy_bible')}</h1>
                        <div class="header-controls">
                            <div class="select-group">
                                <!-- Seletor de Idioma -->
                                <select id="bible-language-select" class="language-select" title="${this.getText('select_language')}">
                                    ${this.getLanguageOptions()}
                                </select>
                                <!-- Seletor de Versão -->
                                <select id="bible-version-select" class="version-select" title="${this.getText('select_version')}"></select>
                                <!-- Seletor de Livro -->
                                <select id="bible-book-select" class="book-select" title="${this.getText('select_book')}"></select>
                                <!-- Seletor de Capítulo -->
                                <select id="bible-chapter-select" class="chapter-select" title="${this.getText('select_chapter')}"></select>
                            </div>
                            <div class="header-actions">
                                <button class="search-btn" id="search-btn-desktop">
                                    🔍 ${this.getText('search')}
                                </button>
                                <button class="theme-toggle" id="theme-toggle" title="${this.getText('toggle_theme')}">
                                    🌙
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ===== MENU MOBILE ===== -->
                <div class="mobile-menu" id="mobile-menu">
                    <div class="menu-header">
                        <h3>${this.getText('menu')}</h3>
                        <button class="menu-close" id="menu-close" aria-label="Fechar menu">
                            <span class="close-icon">✕</span>
                        </button>
                    </div>
                    <div class="menu-content">
                        <!-- Seção Idioma -->
                        <div class="menu-section">
                            <h4>${this.getText('language')}</h4>
                            <select id="bible-language-select-mobile" class="language-select-mobile">
                                ${this.getLanguageOptions()}
                            </select>
                        </div>
                        <!-- Seção Versão -->
                        <div class="menu-section">
                            <h4>${this.getText('version')}</h4>
                            <select id="bible-version-select-mobile" class="version-select-mobile"></select>
                        </div>
                        <!-- Seção Livro -->
                        <div class="menu-section">
                            <h4>${this.getText('book')}</h4>
                            <select id="bible-book-select-mobile" class="book-select-mobile"></select>
                        </div>
                        <!-- Seção Capítulo -->
                        <div class="menu-section">
                            <h4>${this.getText('chapter')}</h4>
                            <select id="bible-chapter-select-mobile" class="chapter-select-mobile"></select>
                        </div>
                        <!-- Ações do Menu -->
                        <div class="menu-section">
                            <h4>${this.getText('actions')}</h4>
                            <button class="menu-action-btn" id="search-btn-mobile">
                                🔍 ${this.getText('search')}
                            </button>
                            <button class="menu-action-btn" id="theme-toggle-mobile">
                                🌙 ${this.getText('dark_mode')}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- ===== PAINEL DE PESQUISA ===== -->
                <div class="search-panel" id="search-panel">
                    <div class="search-header">
                        <h3>🔍 ${this.getText('search_bible')}</h3>
                        <button class="search-close" id="search-close" aria-label="Fechar pesquisa">
                            <span class="close-icon">✕</span>
                        </button>
                    </div>
                    <div class="search-content">
                        <div class="search-controls">
                            <!-- Grupo de entrada de pesquisa -->
                            <div class="search-input-group">
                                <input type="text" id="bible-search" 
                                       placeholder="${this.getText('search_placeholder')}" 
                                       class="search-input">
                                <button id="search-execute" class="search-execute">
                                    ${this.getText('search')}
                                </button>
                            </div>
                            <!-- Opções de pesquisa -->
                            <div class="search-options">
                                <label>${this.getText('version')}:</label>
                                <select id="search-version-select" class="search-version-select">
                                    <option value="">${this.getText('all_versions')}</option>
                                </select>
                            </div>
                        </div>
                        <!-- Resultados da pesquisa -->
                        <div id="search-results" class="search-results"></div>
                    </div>
                </div>

                <!-- ===== CONTEÚDO PRINCIPAL ===== -->
                <div class="bible-main">
                    <!-- Conteúdo da Bíblia -->
                    <div class="bible-content">
                        <div id="bible-text" class="bible-text"></div>
                    </div>

                    <!-- ===== NAVEGAÇÃO INFERIOR ===== -->
                    <div class="bible-navigation-bottom">
                        <div class="nav-bottom-content">
                            <button id="prev-chapter-bottom" class="nav-btn prev-btn">
                                ← ${this.getText('previous_chapter')}
                            </button>
                            <div class="current-location-bottom" id="current-location-bottom"></div>
                            <button id="next-chapter-bottom" class="nav-btn next-btn">
                                ${this.getText('next_chapter')} →
                            </button>
                        </div>
                    </div>
                </div>

                <!-- ===== FOOTER ===== -->
                <div class="bible-footer">
                    <div class="footer-info">
                        <span id="footer-location"></span>
                        <span class="app-info">
                            ${this.getText('app_info', [Object.keys(this.books).length])}
                        </span>
                    </div>
                </div>

                <!-- Overlay para fechar menus -->
                <div class="overlay" id="overlay"></div>
            </div>

            <!-- ===== ESTILOS CSS ===== -->
            <style>
                ${this.getStyles()}
            </style>
        `;

        // Insere a interface no body
        document.body.insertAdjacentHTML('afterbegin', interfaceHTML);
        
        // Configura event listeners
        this.setupEventListeners();
        
        // Preenche os selects
        this.populateSelects();
    }

    /**
     * Retorna opções de idioma em HTML
     * @returns {string} HTML das opções de idioma
     */
    getLanguageOptions() {
        return Object.keys(this.languages).map(lang => 
            `<option value="${lang}" ${lang === this.currentLanguage ? 'selected' : ''}>
                ${this.languages[lang]}
            </option>`
        ).join('');
    }

    /**
     * Retorna texto traduzido baseado no idioma atual
     * @param {string} key - Chave do texto
     * @param {Array} params - Parâmetros para substituição
     * @returns {string} Texto traduzido
     */
    getText(key, params = []) {
        const translations = {
            // Português
            'pt': {
                'bible': 'Bíblia',
                'holy_bible': 'Bíblia Sagrada',
                'select_language': 'Selecionar idioma',
                'select_version': 'Selecionar versão',
                'select_book': 'Selecionar livro',
                'select_chapter': 'Selecionar capítulo',
                'search': 'Pesquisar',
                'toggle_theme': 'Alternar tema',
                'menu': 'Menu',
                'language': 'Idioma',
                'version': 'Versão',
                'book': 'Livro',
                'chapter': 'Capítulo',
                'actions': 'Ações',
                'dark_mode': 'Modo Escuro',
                'search_bible': 'Pesquisar na Bíblia',
                'search_placeholder': 'Digite sua pesquisa...',
                'all_versions': 'Todas as versões',
                'previous_chapter': 'Capítulo Anterior',
                'next_chapter': 'Próximo Capítulo',
                'app_info': 'Bíblia JFA - {{0}} livros'
            },
            // Inglês
            'en': {
                'bible': 'Bible',
                'holy_bible': 'Holy Bible',
                'select_language': 'Select language',
                'select_version': 'Select version',
                'select_book': 'Select book',
                'select_chapter': 'Select chapter',
                'search': 'Search',
                'toggle_theme': 'Toggle theme',
                'menu': 'Menu',
                'language': 'Language',
                'version': 'Version',
                'book': 'Book',
                'chapter': 'Chapter',
                'actions': 'Actions',
                'dark_mode': 'Dark Mode',
                'search_bible': 'Search Bible',
                'search_placeholder': 'Enter your search...',
                'all_versions': 'All versions',
                'previous_chapter': 'Previous Chapter',
                'next_chapter': 'Next Chapter',
                'app_info': 'Bible JFA - {{0}} books'
            },
            // Espanhol
            'es': {
                'bible': 'Biblia',
                'holy_bible': 'Santa Biblia',
                'select_language': 'Seleccionar idioma',
                'select_version': 'Seleccionar versión',
                'select_book': 'Seleccionar libro',
                'select_chapter': 'Seleccionar capítulo',
                'search': 'Buscar',
                'toggle_theme': 'Cambiar tema',
                'menu': 'Menú',
                'language': 'Idioma',
                'version': 'Versión',
                'book': 'Libro',
                'chapter': 'Capítulo',
                'actions': 'Acciones',
                'dark_mode': 'Modo Oscuro',
                'search_bible': 'Buscar en la Biblia',
                'search_placeholder': 'Ingresa tu búsqueda...',
                'all_versions': 'Todas las versiones',
                'previous_chapter': 'Capítulo Anterior',
                'next_chapter': 'Próximo Capítulo',
                'app_info': 'Biblia JFA - {{0}} libros'
            }
        };

        let text = translations[this.currentLanguage]?.[key] || translations['pt'][key] || key;
        
        // Substitui parâmetros
        params.forEach((param, index) => {
            text = text.replace(`{{${index}}}`, param);
        });
        
        return text;
    }

    /**
     * Retorna os estilos CSS da aplicação
     * @returns {string} CSS completo
     */
    getStyles() {
        return `
            /* ===== VARIÁVEIS CSS ===== */
            :root {
                /* Cores principais */
                --primary-color: #2c3e50;
                --secondary-color: #3498db;
                --accent-color: #27ae60;
                --background-color: #ffffff;
                --surface-color: #f8f9fa;
                --text-color: #2c3e50;
                --text-light: #6c757d;
                --border-color: #e9ecef;
                
                /* Cores modo escuro */
                --dark-bg: #1a1a1a;
                --dark-surface: #2d2d2d;
                --dark-text: #ffffff;
                --dark-border: #444444;
                
                /* Espaçamentos */
                --spacing-xs: 5px;
                --spacing-sm: 10px;
                --spacing-md: 15px;
                --spacing-lg: 20px;
                --spacing-xl: 30px;
                
                /* Bordas */
                --border-radius: 8px;
                --border-radius-lg: 12px;
                
                /* Sombras */
                --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
                --shadow-md: 0 4px 8px rgba(0,0,0,0.15);
                --shadow-lg: 0 8px 16px rgba(0,0,0,0.2);
                
                /* Transições */
                --transition: all 0.3s ease;
            }

            /* ===== ESTILOS GERAIS ===== */
            .bible-app {
                max-width: 100%;
                margin: 0 auto;
                background: var(--background-color);
                font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
                min-height: 100vh;
                color: var(--text-color);
                transition: var(--transition);
            }

            /* ===== HEADER MOBILE ===== */
            .bible-header-mobile {
                display: none;
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                color: white;
                padding: var(--spacing-md);
                align-items: center;
                justify-content: space-between;
                position: sticky;
                top: 0;
                z-index: 100;
            }

            .menu-toggle, .search-toggle {
                background: none;
                border: none;
                color: white;
                font-size: 1.25rem;
                cursor: pointer;
                padding: var(--spacing-sm);
                border-radius: var(--border-radius);
                transition: var(--transition);
            }

            .menu-toggle:hover, .search-toggle:hover {
                background: rgba(255,255,255,0.1);
            }

            .header-title h1 {
                margin: 0;
                font-size: 1.2rem;
                font-weight: 600;
            }

            /* ===== HEADER DESKTOP ===== */
            .bible-header-desktop {
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                color: white;
                padding: var(--spacing-lg);
                box-shadow: var(--shadow-md);
            }

            .header-content h1 {
                margin: 0 0 var(--spacing-md) 0;
                text-align: center;
                font-size: 1.8rem;
                font-weight: 700;
            }

            .header-controls {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: var(--spacing-md);
            }

            .select-group {
                display: flex;
                gap: var(--spacing-sm);
                flex-wrap: wrap;
            }

            .language-select, .version-select, .book-select, .chapter-select {
                padding: var(--spacing-sm) var(--spacing-md);
                border: none;
                border-radius: 25px;
                background: rgba(255,255,255,0.15);
                color: white;
                font-size: 0.9rem;
                min-width: 150px;
                backdrop-filter: blur(10px);
                transition: var(--transition);
                cursor: pointer;
            }

            .language-select:hover, .version-select:hover, 
            .book-select:hover, .chapter-select:hover {
                background: rgba(255,255,255,0.25);
            }

            .header-actions {
                display: flex;
                gap: var(--spacing-sm);
            }

            .search-btn, .theme-toggle {
                padding: var(--spacing-sm) var(--spacing-md);
                background: rgba(255,255,255,0.2);
                color: white;
                border: none;
                border-radius: 25px;
                cursor: pointer;
                font-size: 0.9rem;
                transition: var(--transition);
            }

            .search-btn:hover, .theme-toggle:hover {
                background: rgba(255,255,255,0.3);
                transform: translateY(-2px);
            }

            /* ===== MENU MOBILE ===== */
            .mobile-menu {
                position: fixed;
                top: 0;
                left: -100%;
                width: 300px;
                height: 100vh;
                background: var(--background-color);
                box-shadow: var(--shadow-lg);
                transition: left 0.3s ease;
                z-index: 1000;
                overflow-y: auto;
            }

            .mobile-menu.open {
                left: 0;
            }

            .menu-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: var(--spacing-lg);
                background: var(--primary-color);
                color: white;
            }

            .menu-header h3 {
                margin: 0;
                font-weight: 600;
            }

            .menu-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.25rem;
                cursor: pointer;
                padding: var(--spacing-xs);
                border-radius: var(--border-radius);
            }

            .menu-content {
                padding: var(--spacing-lg);
            }

            .menu-section {
                margin-bottom: var(--spacing-xl);
            }

            .menu-section h4 {
                margin: 0 0 var(--spacing-sm) 0;
                color: var(--primary-color);
                font-weight: 600;
            }

            .language-select-mobile, .version-select-mobile, 
            .book-select-mobile, .chapter-select-mobile {
                width: 100%;
                padding: var(--spacing-md);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                font-size: 0.9rem;
                background: var(--background-color);
                color: var(--text-color);
            }

            .menu-action-btn {
                width: 100%;
                padding: var(--spacing-md);
                margin: var(--spacing-xs) 0;
                background: var(--secondary-color);
                color: white;
                border: none;
                border-radius: var(--border-radius);
                cursor: pointer;
                text-align: left;
                font-size: 0.9rem;
                transition: var(--transition);
            }

            .menu-action-btn:hover {
                background: #2980b9;
                transform: translateX(5px);
            }

            /* ===== PAINEL DE PESQUISA ===== */
            .search-panel {
                position: fixed;
                top: 0;
                right: -100%;
                width: 400px;
                height: 100vh;
                background: var(--background-color);
                box-shadow: var(--shadow-lg);
                transition: right 0.3s ease;
                z-index: 1000;
                overflow-y: auto;
            }

            .search-panel.open {
                right: 0;
            }

            .search-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: var(--spacing-lg);
                background: var(--accent-color);
                color: white;
            }

            .search-header h3 {
                margin: 0;
                font-weight: 600;
            }

            .search-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.25rem;
                cursor: pointer;
                padding: var(--spacing-xs);
                border-radius: var(--border-radius);
            }

            .search-content {
                padding: var(--spacing-lg);
            }

            .search-input-group {
                display: flex;
                gap: var(--spacing-sm);
                margin-bottom: var(--spacing-md);
            }

            .search-input {
                flex: 1;
                padding: var(--spacing-md);
                border: 2px solid var(--border-color);
                border-radius: var(--border-radius);
                font-size: 0.9rem;
                background: var(--background-color);
                color: var(--text-color);
                transition: var(--transition);
            }

            .search-input:focus {
                border-color: var(--secondary-color);
                outline: none;
            }

            .search-execute {
                padding: var(--spacing-md) var(--spacing-lg);
                background: var(--accent-color);
                color: white;
                border: none;
                border-radius: var(--border-radius);
                cursor: pointer;
                font-weight: 600;
                transition: var(--transition);
            }

            .search-execute:hover {
                background: #219653;
                transform: translateY(-2px);
            }

            .search-options {
                display: flex;
                align-items: center;
                gap: var(--spacing-sm);
                margin-bottom: var(--spacing-lg);
            }

            .search-options label {
                font-weight: 600;
                color: var(--text-color);
            }

            .search-version-select {
                padding: var(--spacing-sm) var(--spacing-md);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                background: var(--background-color);
                color: var(--text-color);
            }

            .search-results {
                max-height: 400px;
                overflow-y: auto;
            }

            .search-result {
                padding: var(--spacing-md);
                margin: var(--spacing-sm) 0;
                background: var(--surface-color);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                cursor: pointer;
                transition: var(--transition);
            }

            .search-result:hover {
                transform: translateX(5px);
                border-color: var(--secondary-color);
                box-shadow: var(--shadow-sm);
            }

            /* ===== CONTEÚDO PRINCIPAL ===== */
            .bible-main {
                padding: var(--spacing-lg);
                max-width: 1200px;
                margin: 0 auto;
                min-height: calc(100vh - 200px);
            }

            .bible-content {
                background: var(--background-color);
                border-radius: var(--border-radius-lg);
                padding: var(--spacing-xl);
                box-shadow: var(--shadow-sm);
                margin-bottom: var(--spacing-lg);
            }

            .bible-text {
                line-height: 1.8;
                font-size: 1.1rem;
                min-height: 400px;
            }

            .bible-verse {
                margin: var(--spacing-lg) 0;
                padding: var(--spacing-md);
                border-radius: var(--border-radius);
                transition: var(--transition);
                border-left: 4px solid transparent;
            }

            .bible-verse:hover {
                background: var(--surface-color);
                border-left-color: var(--secondary-color);
            }

            .verse-number {
                color: var(--secondary-color);
                font-weight: bold;
                font-size: 0.9em;
                margin-right: var(--spacing-sm);
            }

            /* ===== NAVEGAÇÃO INFERIOR ===== */
            .bible-navigation-bottom {
                background: var(--surface-color);
                border-radius: var(--border-radius-lg);
                padding: var(--spacing-lg);
                margin-top: var(--spacing-lg);
            }

            .nav-bottom-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: var(--spacing-md);
            }

            .nav-btn {
                padding: var(--spacing-md) var(--spacing-lg);
                background: var(--secondary-color);
                color: white;
                border: none;
                border-radius: var(--border-radius);
                cursor: pointer;
                font-size: 0.9rem;
                font-weight: 600;
                transition: var(--transition);
                flex: 1;
                min-width: 200px;
                text-align: center;
            }

            .nav-btn:hover:not(:disabled) {
                background: #2980b9;
                transform: translateY(-2px);
                box-shadow: var(--shadow-md);
            }

            .nav-btn:disabled {
                opacity: 0.5;
                cursor: not-allowed;
                transform: none;
            }

            .current-location-bottom {
                font-size: 1.1rem;
                font-weight: bold;
                color: var(--primary-color);
                text-align: center;
                flex: 2;
                padding: 0 var(--spacing-md);
            }

            /* ===== FOOTER ===== */
            .bible-footer {
                background: var(--primary-color);
                color: white;
                padding: var(--spacing-md) var(--spacing-lg);
                margin-top: auto;
            }

            .footer-info {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: var(--spacing-sm);
                max-width: 1200px;
                margin: 0 auto;
            }

            .app-info {
                font-size: 0.8rem;
                opacity: 0.8;
            }

            /* ===== OVERLAY ===== */
            .overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                z-index: 999;
                display: none;
            }

            .overlay.active {
                display: block;
            }

            /* ===== MODO ESCURO ===== */
            .dark-mode {
                --background-color: var(--dark-bg);
                --surface-color: var(--dark-surface);
                --text-color: var(--dark-text);
                --border-color: var(--dark-border);
                --text-light: #aaaaaa;
            }

            /* ===== RESPONSIVIDADE ===== */
            @media (max-width: 768px) {
                .bible-header-desktop {
                    display: none;
                }

                .bible-header-mobile {
                    display: flex;
                }

                .bible-main {
                    padding: var(--spacing-md);
                }

                .bible-content {
                    padding: var(--spacing-lg);
                }

                .bible-text {
                    font-size: 1rem;
                }

                .nav-bottom-content {
                    flex-direction: column;
                    text-align: center;
                }

                .nav-btn {
                    width: 100%;
                    min-width: auto;
                }

                .current-location-bottom {
                    order: -1;
                    width: 100%;
                    margin-bottom: var(--spacing-md);
                }

                .search-panel {
                    width: 100%;
                }

                .mobile-menu {
                    width: 280px;
                }

                .footer-info {
                    flex-direction: column;
                    text-align: center;
                }
            }

            @media (max-width: 480px) {
                .bible-main {
                    padding: var(--spacing-sm);
                }

                .bible-content {
                    padding: var(--spacing-md);
                }

                .bible-text {
                    font-size: 0.95rem;
                }

                .select-group {
                    flex-direction: column;
                    width: 100%;
                }

                .language-select, .version-select, .book-select, .chapter-select {
                    width: 100%;
                    min-width: auto;
                }
            }

            /* ===== ANIMAÇÕES ===== */
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }

            .bible-verse {
                animation: fadeIn 0.3s ease;
            }

            /* ===== SCROLLBAR PERSONALIZADA ===== */
            .search-results::-webkit-scrollbar {
                width: 6px;
            }

            .search-results::-webkit-scrollbar-track {
                background: var(--surface-color);
                border-radius: 3px;
            }

            .search-results::-webkit-scrollbar-thumb {
                background: var(--secondary-color);
                border-radius: 3px;
            }

            .search-results::-webkit-scrollbar-thumb:hover {
                background: #2980b9;
            }
        `;
    }

    /**
     * Configura todos os event listeners
     */
    setupEventListeners() {
        // ===== TOGGLES DE MENU E PESQUISA =====
        document.getElementById('menu-toggle')?.addEventListener('click', () => this.toggleMenu());
        document.getElementById('menu-close')?.addEventListener('click', () => this.toggleMenu());
        document.getElementById('search-toggle')?.addEventListener('click', () => this.toggleSearch());
        document.getElementById('search-btn-desktop')?.addEventListener('click', () => this.toggleSearch());
        document.getElementById('search-btn-mobile')?.addEventListener('click', () => {
            this.toggleMenu();
            setTimeout(() => this.toggleSearch(), 300);
        });
        document.getElementById('search-close')?.addEventListener('click', () => this.toggleSearch());

        // ===== SELECTS DE IDIOMA =====
        document.getElementById('bible-language-select')?.addEventListener('change', (e) => {
            this.changeLanguage(e.target.value);
        });
        document.getElementById('bible-language-select-mobile')?.addEventListener('change', (e) => {
            this.changeLanguage(e.target.value);
        });

        // ===== SELECTS DE VERSÃO =====
        document.getElementById('bible-version-select')?.addEventListener('change', (e) => {
            this.currentVersion = e.target.value;
            this.displayCurrentChapter();
        });
        document.getElementById('bible-version-select-mobile')?.addEventListener('change', (e) => {
            this.currentVersion = e.target.value;
            this.displayCurrentChapter();
        });

        // ===== SELECTS DE LIVRO =====
        document.getElementById('bible-book-select')?.addEventListener('change', (e) => {
            this.currentBook = e.target.value;
            this.populateChapterSelects();
            this.displayCurrentChapter();
        });
        document.getElementById('bible-book-select-mobile')?.addEventListener('change', (e) => {
            this.currentBook = e.target.value;
            this.populateChapterSelects();
            this.displayCurrentChapter();
        });

        // ===== SELECTS DE CAPÍTULO =====
        document.getElementById('bible-chapter-select')?.addEventListener('change', (e) => {
            this.currentChapter = parseInt(e.target.value);
            this.displayCurrentChapter();
        });
        document.getElementById('bible-chapter-select-mobile')?.addEventListener('change', (e) => {
            this.currentChapter = parseInt(e.target.value);
            this.displayCurrentChapter();
        });

        // ===== BOTÕES DE NAVEGAÇÃO =====
        document.getElementById('prev-chapter-bottom')?.addEventListener('click', () => this.previousChapter());
        document.getElementById('next-chapter-bottom')?.addEventListener('click', () => this.nextChapter());

        // ===== PESQUISA =====
        document.getElementById('search-execute')?.addEventListener('click', () => this.search());
        document.getElementById('bible-search')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.search();
        });

        // ===== TOGGLE DE TEMA =====
        document.getElementById('theme-toggle')?.addEventListener('click', () => this.toggleDarkMode());
        document.getElementById('theme-toggle-mobile')?.addEventListener('click', () => this.toggleDarkMode());

        // ===== OVERLAY =====
        document.getElementById('overlay')?.addEventListener('click', () => this.closeAllPanels());
    }

    /**
     * Alterna o menu mobile
     */
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        const menu = document.getElementById('mobile-menu');
        const overlay = document.getElementById('overlay');
        
        if (this.isMenuOpen) {
            menu.classList.add('open');
            overlay.classList.add('active');
            this.isSearchOpen = false;
            document.getElementById('search-panel')?.classList.remove('open');
        } else {
            menu.classList.remove('open');
            overlay.classList.remove('active');
        }
    }

    /**
     * Alterna o painel de pesquisa
     */
    toggleSearch() {
        this.isSearchOpen = !this.isSearchOpen;
        const searchPanel = document.getElementById('search-panel');
        const overlay = document.getElementById('overlay');
        
        if (this.isSearchOpen) {
            searchPanel.classList.add('open');
            overlay.classList.add('active');
            this.isMenuOpen = false;
            document.getElementById('mobile-menu')?.classList.remove('open');
            this.populateSearchVersionSelect();
        } else {
            searchPanel.classList.remove('open');
            overlay.classList.remove('active');
        }
    }

    /**
     * Fecha todos os painéis abertos
     */
    closeAllPanels() {
        this.isMenuOpen = false;
        this.isSearchOpen = false;
        
        document.getElementById('mobile-menu')?.classList.remove('open');
        document.getElementById('search-panel')?.classList.remove('open');
        document.getElementById('overlay')?.classList.remove('active');
    }

    /**
     * Configura a responsividade
     */
    setupResponsive() {
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.closeAllPanels();
            }
        });
    }

    /**
     * Preenche todos os selects
     */
    populateSelects() {
        this.populateVersionSelects();
        this.populateBookSelects();
        this.populateChapterSelects();
    }

    /**
     * Preenche os selects de versão
     */
    populateVersionSelects() {
        const selects = [
            'bible-version-select',
            'bible-version-select-mobile'
        ];

        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (!select) return;
            
            select.innerHTML = '';
            
            // Filtra versões pelo idioma atual
            const filteredVersions = Object.keys(this.versions).filter(versionKey => 
                this.versions[versionKey].language === this.currentLanguage
            );
            
            filteredVersions.forEach(versionKey => {
                const option = document.createElement('option');
                option.value = versionKey;
                option.textContent = this.versions[versionKey].name;
                if (versionKey === this.currentVersion) {
                    option.selected = true;
                }
                select.appendChild(option);
            });
        });
    }

    /**
     * Preenche os selects de livro
     */
    populateBookSelects() {
        const selects = ['bible-book-select', 'bible-book-select-mobile'];

        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (!select) return;
            
            select.innerHTML = '';
            
            // Ordem bíblica dos livros
            const bookOrder = [
                'genesis', 'exodus', 'leviticus', 'numbers', 'deuteronomy', 'joshua', 'judges', 'ruth',
                '1samuel', '2samuel', '1kings', '2kings', '1chronicles', '2chronicles', 'ezra', 'nehemiah',
                'esther', 'job', 'psalms', 'proverbs', 'ecclesiastes', 'song', 'isaiah', 'jeremiah',
                'lamentations', 'ezekiel', 'daniel', 'hosea', 'joel', 'amos', 'obadiah', 'jonah', 'micah',
                'nahum', 'habakkuk', 'zephaniah', 'haggai', 'zechariah', 'malachi', 'matthew', 'mark',
                'luke', 'john', 'acts', 'romans', '1corinthians', '2corinthians', 'galatians', 'ephesians',
                'philippians', 'colossians', '1thessalonians', '2thessalonians', '1timothy', '2timothy',
                'titus', 'philemon', 'hebrews', 'james', '1peter', '2peter', '1john', '2john', '3john',
                'jude', 'revelation'
            ];

            bookOrder.forEach(bookKey => {
                if (this.books[bookKey]) {
                    const option = document.createElement('option');
                    option.value = bookKey;
                    option.textContent = this.books[bookKey].name;
                    if (bookKey === this.currentBook) {
                        option.selected = true;
                    }
                    select.appendChild(option);
                }
            });
        });
    }

    /**
     * Preenche os selects de capítulo
     */
    populateChapterSelects() {
        const selects = ['bible-chapter-select', 'bible-chapter-select-mobile'];

        selects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (!select) return;
            
            select.innerHTML = '';
            const book = this.books[this.currentBook];
            if (book && book.chapters) {
                for (let i = 1; i <= book.chapters; i++) {
                    const option = document.createElement('option');
                    option.value = i;
                    option.textContent = `${this.getText('chapter')} ${i}`;
                    if (i === this.currentChapter) {
                        option.selected = true;
                    }
                    select.appendChild(option);
                }
            }
        });
    }

    /**
     * Preenche o select de versão na pesquisa
     */
    populateSearchVersionSelect() {
        const select = document.getElementById('search-version-select');
        if (!select) return;
        
        select.innerHTML = `<option value="">${this.getText('all_versions')}</option>`;
        
        // Filtra versões pelo idioma atual
        const filteredVersions = Object.keys(this.versions).filter(versionKey => 
            this.versions[versionKey].language === this.currentLanguage
        );
        
        filteredVersions.forEach(versionKey => {
            const option = document.createElement('option');
            option.value = versionKey;
            option.textContent = this.versions[versionKey].name;
            select.appendChild(option);
        });
    }

    /**
     * Altera o idioma da aplicação
     * @param {string} language - Novo idioma
     */
    changeLanguage(language) {
        this.currentLanguage = language;
        
        // Atualiza a versão para uma do novo idioma
        const versionsInLanguage = Object.keys(this.versions).filter(versionKey => 
            this.versions[versionKey].language === language
        );
        
        if (versionsInLanguage.length > 0 && !versionsInLanguage.includes(this.currentVersion)) {
            this.currentVersion = versionsInLanguage[0];
        }
        
        // Recria a interface com o novo idioma
        this.refreshInterface();
    }

    /**
     * Atualiza a interface com novo idioma
     */
    refreshInterface() {
        // Atualiza textos dinâmicos
        this.updateDynamicTexts();
        
        // Recarrega os selects
        this.populateSelects();
        
        // Recarrega o capítulo atual
        this.displayCurrentChapter();
    }

    /**
     * Atualiza textos dinâmicos na interface
     */
    updateDynamicTexts() {
        // Atualiza título mobile
        const mobileTitle = document.querySelector('.bible-header-mobile h1');
        if (mobileTitle) mobileTitle.textContent = `📖 ${this.getText('bible')}`;
        
        // Atualiza título desktop
        const desktopTitle = document.querySelector('.bible-header-desktop h1');
        if (desktopTitle) desktopTitle.textContent = `📖 ${this.getText('holy_bible')}`;
        
        // Atualiza botão de pesquisa desktop
        const searchBtnDesktop = document.getElementById('search-btn-desktop');
        if (searchBtnDesktop) searchBtnDesktop.innerHTML = `🔍 ${this.getText('search')}`;
        
        // Atualiza textos do menu
        this.updateMenuTexts();
        
        // Atualiza textos da pesquisa
        this.updateSearchTexts();
        
        // Atualiza textos da navegação
        this.updateNavigationTexts();
        
        // Atualiza footer
        const appInfo = document.querySelector('.app-info');
        if (appInfo) {
            appInfo.textContent = this.getText('app_info', [Object.keys(this.books).length]);
        }
    }

    /**
     * Atualiza textos do menu mobile
     */
    updateMenuTexts() {
        const menuHeader = document.querySelector('.menu-header h3');
        if (menuHeader) menuHeader.textContent = this.getText('menu');
        
        // Atualiza seções do menu
        const menuSections = document.querySelectorAll('.menu-section h4');
        if (menuSections[0]) menuSections[0].textContent = this.getText('language');
        if (menuSections[1]) menuSections[1].textContent = this.getText('version');
        if (menuSections[2]) menuSections[2].textContent = this.getText('book');
        if (menuSections[3]) menuSections[3].textContent = this.getText('chapter');
        if (menuSections[4]) menuSections[4].textContent = this.getText('actions');
        
        // Atualiza botões do menu
        const searchBtnMobile = document.getElementById('search-btn-mobile');
        if (searchBtnMobile) searchBtnMobile.innerHTML = `🔍 ${this.getText('search')}`;
        
        const themeBtnMobile = document.getElementById('theme-toggle-mobile');
        if (themeBtnMobile) themeBtnMobile.innerHTML = `🌙 ${this.getText('dark_mode')}`;
    }

    /**
     * Atualiza textos do painel de pesquisa
     */
    updateSearchTexts() {
        const searchHeader = document.querySelector('.search-header h3');
        if (searchHeader) searchHeader.textContent = `🔍 ${this.getText('search_bible')}`;
        
        const searchInput = document.getElementById('bible-search');
        if (searchInput) searchInput.placeholder = this.getText('search_placeholder');
        
        const searchExecute = document.getElementById('search-execute');
        if (searchExecute) searchExecute.textContent = this.getText('search');
        
        const searchLabel = document.querySelector('.search-options label');
        if (searchLabel) searchLabel.textContent = this.getText('version');
        
        const allVersionsOption = document.querySelector('.search-version-select option[value=""]');
        if (allVersionsOption) allVersionsOption.textContent = this.getText('all_versions');
    }

    /**
     * Atualiza textos da navegação
     */
    updateNavigationTexts() {
        const prevBtn = document.getElementById('prev-chapter-bottom');
        if (prevBtn) prevBtn.innerHTML = `← ${this.getText('previous_chapter')}`;
        
        const nextBtn = document.getElementById('next-chapter-bottom');
        if (nextBtn) nextBtn.innerHTML = `${this.getText('next_chapter')} →`;
    }

    /**
     * Exibe o capítulo atual
     */
    displayCurrentChapter() {
        const bibleText = document.getElementById('bible-text');
        const currentLocationBottom = document.getElementById('current-location-bottom');
        const footerLocation = document.getElementById('footer-location');
        
        if (!bibleText || !currentLocationBottom) return;

        const book = this.books[this.currentBook];
        if (!book) {
            bibleText.innerHTML = '<p>Livro não encontrado.</p>';
            return;
        }

        const bookName = book.name;
        const locationText = `${bookName} ${this.currentChapter} - ${this.versions[this.currentVersion].name}`;
        
        currentLocationBottom.textContent = locationText;
        if (footerLocation) footerLocation.textContent = locationText;

        const chapterData = this.verses[this.currentBook]?.[this.currentChapter]?.[this.currentVersion];
        
        if (!chapterData) {
            bibleText.innerHTML = `
                <div style="text-align: center; color: var(--text-light); padding: 50px;">
                    <h3>${bookName} ${this.currentChapter}</h3>
                    <p>${this.getText('chapter_not_available')}</p>
                    <p style="font-size: 14px; margin-top: 20px;">
                        <strong>${this.getText('available_chapters')}:</strong><br>
                        Gênesis 1, Salmos 23, João 3:16, Mateus 1
                    </p>
                </div>
            `;
            return;
        }

        let html = `<h2 style="color: var(--primary-color); margin-bottom: 20px;">${bookName} ${this.currentChapter}</h2>`;
        Object.keys(chapterData).forEach(verse => {
            html += `
                <div class="bible-verse">
                    <sup class="verse-number">${verse}</sup>
                    <span class="verse-text">${chapterData[verse]}</span>
                </div>
            `;
        });

        bibleText.innerHTML = html;
        this.updateNavigation();
    }

    /**
     * Atualiza o estado dos botões de navegação
     */
    updateNavigation() {
        const prevBtn = document.getElementById('prev-chapter-bottom');
        const nextBtn = document.getElementById('next-chapter-bottom');
        
        if (!prevBtn || !nextBtn) return;

        const bookKeys = Object.keys(this.books);
        const currentIndex = bookKeys.indexOf(this.currentBook);
        const book = this.books[this.currentBook];

        // Capítulo anterior
        if (this.currentChapter > 1) {
            prevBtn.disabled = false;
        } else if (currentIndex > 0) {
            prevBtn.disabled = false;
        } else {
            prevBtn.disabled = true;
        }

        // Próximo capítulo
        if (this.currentChapter < book.chapters) {
            nextBtn.disabled = false;
        } else if (currentIndex < bookKeys.length - 1) {
            nextBtn.disabled = false;
        } else {
            nextBtn.disabled = true;
        }
    }

    /**
     * Navega para o capítulo anterior
     */
    previousChapter() {
        if (this.currentChapter > 1) {
            this.currentChapter--;
        } else {
            const bookKeys = Object.keys(this.books);
            const currentIndex = bookKeys.indexOf(this.currentBook);
            if (currentIndex > 0) {
                this.currentBook = bookKeys[currentIndex - 1];
                const book = this.books[this.currentBook];
                this.currentChapter = book.chapters;
            }
        }
        this.populateChapterSelects();
        this.displayCurrentChapter();
    }

    /**
     * Navega para o próximo capítulo
     */
    nextChapter() {
        const book = this.books[this.currentBook];
        if (this.currentChapter < book.chapters) {
            this.currentChapter++;
        } else {
            const bookKeys = Object.keys(this.books);
            const currentIndex = bookKeys.indexOf(this.currentBook);
            if (currentIndex < bookKeys.length - 1) {
                this.currentBook = bookKeys[currentIndex + 1];
                this.currentChapter = 1;
            }
        }
        this.populateChapterSelects();
        this.displayCurrentChapter();
    }

    /**
     * Executa a pesquisa
     */
    search() {
        const searchInput = document.getElementById('bible-search');
        const resultsDiv = document.getElementById('search-results');
        const versionSelect = document.getElementById('search-version-select');
        
        if (!searchInput || !resultsDiv) return;

        const query = searchInput.value.toLowerCase();
        const searchVersion = versionSelect?.value || '';
        
        if (!query) {
            resultsDiv.innerHTML = `<p style="padding: 20px; text-align: center; color: var(--text-light);">
                ${this.getText('search_placeholder')}
            </p>`;
            return;
        }

        const results = [];
        
        Object.keys(this.verses).forEach(bookKey => {
            const book = this.books[bookKey];
            Object.keys(this.verses[bookKey]).forEach(chapter => {
                const versionsToSearch = searchVersion ? [searchVersion] : Object.keys(this.versions);
                
                versionsToSearch.forEach(versionKey => {
                    const chapterData = this.verses[bookKey][chapter][versionKey];
                    if (chapterData) {
                        Object.keys(chapterData).forEach(verse => {
                            const text = chapterData[verse].toLowerCase();
                            if (text.includes(query)) {
                                results.push({
                                    version: this.versions[versionKey].name,
                                    book: book.name,
                                    bookKey: bookKey,
                                    chapter: chapter,
                                    verse: verse,
                                    text: chapterData[verse]
                                });
                            }
                        });
                    }
                });
            });
        });

        if (results.length === 0) {
            resultsDiv.innerHTML = `<p style="padding: 20px; text-align: center; color: var(--text-light);">
                ${this.getText('no_results')}
            </p>`;
            return;
        }

        let html = `<p style="margin-bottom: 15px; font-weight: bold; color: var(--primary-color);">
            ${results.length} ${this.getText('results_found')}
        </p>`;
        
        results.slice(0, 10).forEach(result => {
            const highlightedText = this.highlightText(result.text, query);
            html += `
                <div class="search-result" onclick="bibleJFA.goToVerse('${result.bookKey}', ${result.chapter}, ${result.verse})">
                    <div style="color: var(--secondary-color); font-weight: bold; margin-bottom: 5px;">
                        ${result.book} ${result.chapter}:${result.verse} 
                        <small style="color: var(--text-light);">(${result.version})</small>
                    </div>
                    <div>${highlightedText}</div>
                </div>
            `;
        });

        if (results.length > 10) {
            html += `<p style="color: var(--text-light); text-align: center; margin-top: 15px;">
                + ${results.length - 10} ${this.getText('more_results')}
            </p>`;
        }

        resultsDiv.innerHTML = html;
    }

    /**
     * Destaca o texto da pesquisa nos resultados
     * @param {string} text - Texto original
     * @param {string} query - Termo de pesquisa
     * @returns {string} Texto com highlight
     */
    highlightText(text, query) {
        const regex = new RegExp(`(${this.escapeRegExp(query)})`, 'gi');
        return text.replace(regex, '<mark style="background: #ffeb3b; padding: 2px 4px; border-radius: 3px; color: #000;">$1</mark>');
    }

    /**
     * Escapa caracteres especiais para regex
     * @param {string} string - String a ser escapada
     * @returns {string} String escapada
     */
    escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    /**
     * Navega para um versículo específico
     * @param {string} book - Livro
     * @param {string} chapter - Capítulo
     * @param {string} verse - Versículo
     */
    goToVerse(book, chapter, verse) {
        this.currentBook = book;
        this.currentChapter = parseInt(chapter);
        this.populateBookSelects();
        this.populateChapterSelects();
        this.displayCurrentChapter();
        this.closeAllPanels();
        
        // Scroll para o topo
        setTimeout(() => {
            const bibleText = document.getElementById('bible-text');
            if (bibleText) {
                bibleText.scrollTop = 0;
            }
        }, 100);
    }

    /**
     * Alterna o modo escuro
     */
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        
        // Salva preferência no localStorage
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('bible-dark-mode', isDarkMode);
    }

    /**
     * Carrega dados iniciais
     */
    loadInitialData() {
        // Carrega preferência de tema
        const savedDarkMode = localStorage.getItem('bible-dark-mode');
        if (savedDarkMode === 'true') {
            document.body.classList.add('dark-mode');
        }
        
        // Exibe o capítulo atual
        this.displayCurrentChapter();
    }

    /**
     * Cria a interface em container específico
     */
    createInterface() {
        const container = typeof this.options.container === 'string' 
            ? document.querySelector(this.options.container) 
            : this.options.container;

        if (!container) {
            console.error('❌ Container não encontrado:', this.options.container);
            return;
        }

        this.createStandaloneInterface();
    }
}

// ===== INICIALIZAÇÃO AUTOMÁTICA =====
console.log('📖 BibleJFA Final carregado!');
window.bibleJFA = new BibleJFA();