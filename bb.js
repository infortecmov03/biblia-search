class BibleJFA {
    constructor() {
        this.versions = {};
        this.currentVersion = 'acf';
        this.currentBook = 'genesis';
        this.currentChapter = 1;
        this.init();
    }

    async init() {
        await this.loadVersions();
        this.createInterface();
        this.loadInitialData();
    }

    async loadVersions() {
        // Versões da Bíblia (estrutura básica - você pode expandir)
        this.versions = {
            'acf': {
                name: 'Almeida Corrigida Fiel',
                books: this.getBibleStructure()
            },
            'nvi': {
                name: 'Nova Versão Internacional',
                books: this.getBibleStructure()
            },
            'ara': {
                name: 'Almeida Revista e Atualizada',
                books: this.getBibleStructure()
            }
        };

        // Carregar dados iniciais (Gênesis 1 em diferentes versões)
        this.loadSampleData();
    }

    getBibleStructure() {
        return {
            "genesis": { "name": "Gênesis", "chapters": 50 },
            "exodus": { "name": "Êxodo", "chapters": 40 },
            "leviticus": { "name": "Levítico", "chapters": 27 },
            "numbers": { "name": "Números", "chapters": 36 },
            "deuteronomy": { "name": "Deuteronômio", "chapters": 34 },
            "joshua": { "name": "Josué", "chapters": 24 },
            "judges": { "name": "Juízes", "chapters": 21 },
            "ruth": { "name": "Rute", "chapters": 4 },
            "1samuel": { "name": "1 Samuel", "chapters": 31 },
            "2samuel": { "name": "2 Samuel", "chapters": 24 },
            "1kings": { "name": "1 Reis", "chapters": 22 },
            "2kings": { "name": "2 Reis", "chapters": 25 },
            "1chronicles": { "name": "1 Crônicas", "chapters": 29 },
            "2chronicles": { "name": "2 Crônicas", "chapters": 36 },
            "ezra": { "name": "Esdras", "chapters": 10 },
            "nehemiah": { "name": "Neemias", "chapters": 13 },
            "esther": { "name": "Ester", "chapters": 10 },
            "job": { "name": "Jó", "chapters": 42 },
            "psalms": { "name": "Salmos", "chapters": 150 },
            "proverbs": { "name": "Provérbios", "chapters": 31 },
            "ecclesiastes": { "name": "Eclesiastes", "chapters": 12 },
            "song": { "name": "Cânticos", "chapters": 8 },
            "isaiah": { "name": "Isaías", "chapters": 66 },
            "jeremiah": { "name": "Jeremias", "chapters": 52 },
            "lamentations": { "name": "Lamentações", "chapters": 5 },
            "ezekiel": { "name": "Ezequiel", "chapters": 48 },
            "daniel": { "name": "Daniel", "chapters": 12 },
            "hosea": { "name": "Oséias", "chapters": 14 },
            "joel": { "name": "Joel", "chapters": 3 },
            "amos": { "name": "Amós", "chapters": 9 },
            "obadiah": { "name": "Obadias", "chapters": 1 },
            "jonah": { "name": "Jonas", "chapters": 4 },
            "micah": { "name": "Miquéias", "chapters": 7 },
            "nahum": { "name": "Naum", "chapters": 3 },
            "habakkuk": { "name": "Habacuque", "chapters": 3 },
            "zephaniah": { "name": "Sofonias", "chapters": 3 },
            "haggai": { "name": "Ageu", "chapters": 2 },
            "zechariah": { "name": "Zacarias", "chapters": 14 },
            "malachi": { "name": "Malaquias", "chapters": 4 },
            "matthew": { "name": "Mateus", "chapters": 28 },
            "mark": { "name": "Marcos", "chapters": 16 },
            "luke": { "name": "Lucas", "chapters": 24 },
            "john": { "name": "João", "chapters": 21 },
            "acts": { "name": "Atos", "chapters": 28 },
            "romans": { "name": "Romanos", "chapters": 16 },
            "1corinthians": { "name": "1 Coríntios", "chapters": 16 },
            "2corinthians": { "name": "2 Coríntios", "chapters": 13 },
            "galatians": { "name": "Gálatas", "chapters": 6 },
            "ephesians": { "name": "Efésios", "chapters": 6 },
            "philippians": { "name": "Filipenses", "chapters": 4 },
            "colossians": { "name": "Colossenses", "chapters": 4 },
            "1thessalonians": { "name": "1 Tessalonicenses", "chapters": 5 },
            "2thessalonians": { "name": "2 Tessalonicenses", "chapters": 3 },
            "1timothy": { "name": "1 Timóteo", "chapters": 6 },
            "2timothy": { "name": "2 Timóteo", "chapters": 4 },
            "titus": { "name": "Tito", "chapters": 3 },
            "philemon": { "name": "Filemom", "chapters": 1 },
            "hebrews": { "name": "Hebreus", "chapters": 13 },
            "james": { "name": "Tiago", "chapters": 5 },
            "1peter": { "name": "1 Pedro", "chapters": 5 },
            "2peter": { "name": "2 Pedro", "chapters": 3 },
            "1john": { "name": "1 João", "chapters": 5 },
            "2john": { "name": "2 João", "chapters": 1 },
            "3john": { "name": "3 João", "chapters": 1 },
            "jude": { "name": "Judas", "chapters": 1 },
            "revelation": { "name": "Apocalipse", "chapters": 22 }
        };
    }

    loadSampleData() {
        // Dados de exemplo (Gênesis 1 em diferentes versões)
        const genesis1 = {
            'acf': {
                1: "No princípio, criou Deus os céus e a terra.",
                2: "E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.",
                3: "E disse Deus: Haja luz; e houve luz.",
                4: "E viu Deus que era boa a luz; e fez Deus separação entre a luz e as trevas.",
                5: "E Deus chamou à luz Dia; e às trevas chamou Noite. E foi a tarde e a manhã: o dia primeiro."
            },
            'nvi': {
                1: "No princípio Deus criou os céus e a terra.",
                2: "Era a terra sem forma e vazia; trevas cobriam a face do abismo, e o Espírito de Deus se movia sobre a face das águas.",
                3: "Disse Deus: 'Haja luz', e houve luz.",
                4: "Deus viu que a luz era boa, e separou a luz das trevas.",
                5: "Deus chamou à luz 'dia' e às trevas chamou 'noite'. Passaram-se a tarde e a manhã; esse foi o primeiro dia."
            },
            'ara': {
                1: "No princípio, criou Deus os céus e a terra.",
                2: "A terra, porém, era sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus pairava por sobre as águas.",
                3: "Disse Deus: Haja luz; e houve luz.",
                4: "Viu Deus que a luz era boa; e fez separação entre a luz e as trevas.",
                5: "Chamou Deus à luz Dia e às trevas, Noite. Houve tarde e manhã, o primeiro dia."
            }
        };

        // João 3:16 em diferentes versões
        const john3_16 = {
            'acf': {
                16: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna."
            },
            'nvi': {
                16: "Porque Deus tanto amou o mundo que deu o seu Filho Unigênito, para que todo o que nele crer não pereça, mas tenha a vida eterna."
            },
            'ara': {
                16: "Porque Deus amou ao mundo de tal maneira que deu o seu Filho unigênito, para que todo o que nele crê não pereça, mas tenha a vida eterna."
            }
        };

        // Adicionar aos dados
        this.versions.acf.books.genesis.chapters = { 1: genesis1.acf };
        this.versions.nvi.books.genesis.chapters = { 1: genesis1.nvi };
        this.versions.ara.books.genesis.chapters = { 1: genesis1.ara };

        this.versions.acf.books.john.chapters = { 3: john3_16.acf };
        this.versions.nvi.books.john.chapters = { 3: john3_16.nvi };
        this.versions.ara.books.john.chapters = { 3: john3_16.ara };
    }

    createInterface() {
        const existingInterface = document.getElementById('bible-jfa-interface');
        if (existingInterface) {
            existingInterface.remove();
        }

        const interfaceHTML = `
            <div id="bible-jfa-interface" style="
                font-family: 'Segoe UI', Arial, sans-serif;
                max-width: 1000px;
                margin: 0 auto;
                padding: 0;
                background: white;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                border-radius: 10px;
                overflow: hidden;
            ">
                <!-- Header -->
                <div style="
                    background: linear-gradient(135deg, #2c3e50, #3498db);
                    color: white;
                    padding: 20px;
                    text-align: center;
                ">
                    <h1 style="margin: 0; font-size: 24px;">📖 Bíblia Sagrada</h1>
                    <div style="display: flex; gap: 10px; justify-content: center; margin-top: 15px; flex-wrap: wrap;">
                        <select id="bible-version-select" style="
                            padding: 8px 12px;
                            border: none;
                            border-radius: 20px;
                            background: rgba(255,255,255,0.2);
                            color: white;
                            font-size: 14px;
                        "></select>
                        
                        <select id="bible-book-select" style="
                            padding: 8px 12px;
                            border: none;
                            border-radius: 20px;
                            background: rgba(255,255,255,0.2);
                            color: white;
                            font-size: 14px;
                        "></select>
                        
                        <select id="bible-chapter-select" style="
                            padding: 8px 12px;
                            border: none;
                            border-radius: 20px;
                            background: rgba(255,255,255,0.2);
                            color: white;
                            font-size: 14px;
                        "></select>
                    </div>
                </div>

                <!-- Navigation -->
                <div style="
                    display: flex;
                    justify-content: space-between;
                    padding: 15px 20px;
                    background: #6288aeff;
                    border-bottom: 1px solid #1c334aff;
                ">
                    <button id="prev-chapter" style="
                        padding: 10px 20px;
                        background: #3498db;
                        color: white;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                        font-size: 14px;
                    ">← Capítulo Anterior</button>
                    
                    <button id="next-chapter" style="
                        padding: 10px 20px;
                        background: #3498db;
                        color: white;
                        border: none;
                        border-radius: 5px;
                        cursor: pointer;
                        font-size: 14px;
                    ">Próximo Capítulo →</button>
                </div>

                <!-- Content -->
                <div style="display: flex; height: 600px;">
                    <!-- Bible Text -->
                    <div id="bible-text" style="
                        flex: 1;
                        padding: 25px;
                        overflow-y: auto;
                        line-height: 1.8;
                        font-size: 18px;
                        background: #dcd7d7ff;
                    "></div>

                    <!-- Sidebar -->
                    <div id="bible-sidebar" style="
                        width: 300px;
                        background: #dee5eaff;
                        border-left: 1px solid #414e5bff;
                        padding: 20px;
                        overflow-y: auto;
                    ">
                        <h3 style="margin-top: 0; color: #2c3e50;">🔍 Pesquisa</h3>
                        <input type="text" id="bible-search" placeholder="Buscar na Bíblia..." style="
                            width: 100%;
                            padding: 10px;
                            border: 2px solid #81868bff;
                            border-radius: 5px;
                            margin-bottom: 15px;
                            font-size: 14px;
                        ">
                        <button id="search-btn" style="
                            width: 100%;
                            padding: 10px;
                            background: #27ae60;
                            color: white;
                            border: none;
                            border-radius: 5px;
                            cursor: pointer;
                            font-size: 14px;
                        ">Buscar</button>

                        <div id="search-results" style="margin-top: 20px;"></div>
                    </div>
                </div>

                <!-- Footer -->
                <div style="
                    padding: 15px 20px;
                    background: #2c3e50;
                    color: white;
                    text-align: center;
                    font-size: 12px;
                ">
                    <div id="current-location" style="font-weight: bold;"></div>
                    <div style="margin-top: 5px; opacity: 0.8;">Bíblia Offline - Estilo JFA</div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('afterbegin', interfaceHTML);
        this.setupEventListeners();
        this.populateSelects();
    }

    setupEventListeners() {
        document.getElementById('bible-version-select').addEventListener('change', (e) => {
            this.currentVersion = e.target.value;
            this.displayCurrentChapter();
        });

        document.getElementById('bible-book-select').addEventListener('change', (e) => {
            this.currentBook = e.target.value;
            this.populateChapterSelect();
            this.displayCurrentChapter();
        });

        document.getElementById('bible-chapter-select').addEventListener('change', (e) => {
            this.currentChapter = parseInt(e.target.value);
            this.displayCurrentChapter();
        });

        document.getElementById('prev-chapter').addEventListener('click', () => this.previousChapter());
        document.getElementById('next-chapter').addEventListener('click', () => this.nextChapter());
        document.getElementById('search-btn').addEventListener('click', () => this.search());
        document.getElementById('bible-search').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.search();
        });
    }

    populateSelects() {
        this.populateVersionSelect();
        this.populateBookSelect();
        this.populateChapterSelect();
    }

    populateVersionSelect() {
        const select = document.getElementById('bible-version-select');
        select.innerHTML = '';
        
        Object.keys(this.versions).forEach(versionKey => {
            const option = document.createElement('option');
            option.value = versionKey;
            option.textContent = this.versions[versionKey].name;
            option.selected = versionKey === this.currentVersion;
            select.appendChild(option);
        });
    }

    populateBookSelect() {
        const select = document.getElementById('bible-book-select');
        select.innerHTML = '';
        
        const books = this.versions[this.currentVersion].books;
        Object.keys(books).forEach(bookKey => {
            const option = document.createElement('option');
            option.value = bookKey;
            option.textContent = books[bookKey].name;
            option.selected = bookKey === this.currentBook;
            select.appendChild(option);
        });
    }

    populateChapterSelect() {
        const select = document.getElementById('bible-chapter-select');
        select.innerHTML = '';
        
        const book = this.versions[this.currentVersion].books[this.currentBook];
        const chapterCount = book.chaptersCount || 1;
        
        for (let i = 1; i <= chapterCount; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `Capítulo ${i}`;
            option.selected = i === this.currentChapter;
            select.appendChild(option);
        }
    }

    displayCurrentChapter() {
        const bibleText = document.getElementById('bible-text');
        const currentLocation = document.getElementById('current-location');
        
        const bookName = this.versions[this.currentVersion].books[this.currentBook].name;
        currentLocation.textContent = `${bookName} ${this.currentChapter} - ${this.versions[this.currentVersion].name}`;

        const chapterData = this.versions[this.currentVersion].books[this.currentBook].chapters?.[this.currentChapter];
        
        if (!chapterData) {
            bibleText.innerHTML = `
                <div style="text-align: center; color: #666; padding: 50px;">
                    <h3>Capítulo não disponível</h3>
                    <p>Este capítulo não está disponível na demonstração.</p>
                    <p style="font-size: 14px; margin-top: 20px;">
                        <strong>Capítulos disponíveis:</strong><br>
                        Gênesis 1 e João 3:16
                    </p>
                </div>
            `;
            return;
        }

        let html = `<h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; margin-bottom: 20px;">
            ${bookName} ${this.currentChapter}
        </h2>`;

        Object.keys(chapterData).forEach(verse => {
            html += `
                <div class="bible-verse" style="
                    margin: 15px 0;
                    padding: 10px;
                    border-radius: 5px;
                    transition: background 0.3s;
                " onmouseover="this.style.background='#f8f9fa'" onmouseout="this.style.background='transparent'">
                    <sup style="
                        color: #3498db;
                        font-weight: bold;
                        margin-right: 5px;
                        font-size: 14px;
                    ">${verse}</sup>
                    <span style="font-size: 18px;">${chapterData[verse]}</span>
                </div>
            `;
        });

        bibleText.innerHTML = html;
        this.updateNavigation();
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prev-chapter');
        const nextBtn = document.getElementById('next-chapter');
        
        const books = Object.keys(this.versions[this.currentVersion].books);
        const currentIndex = books.indexOf(this.currentBook);
        const book = this.versions[this.currentVersion].books[this.currentBook];
        const chapterCount = book.chaptersCount || 1;

        // Capítulo anterior
        if (this.currentChapter > 1) {
            prevBtn.disabled = false;
            prevBtn.style.opacity = '1';
        } else if (currentIndex > 0) {
            prevBtn.disabled = false;
            prevBtn.style.opacity = '1';
        } else {
            prevBtn.disabled = true;
            prevBtn.style.opacity = '0.5';
        }

        // Próximo capítulo
        if (this.currentChapter < chapterCount) {
            nextBtn.disabled = false;
            nextBtn.style.opacity = '1';
        } else if (currentIndex < books.length - 1) {
            nextBtn.disabled = false;
            nextBtn.style.opacity = '1';
        } else {
            nextBtn.disabled = true;
            nextBtn.style.opacity = '0.5';
        }
    }

    previousChapter() {
        if (this.currentChapter > 1) {
            this.currentChapter--;
        } else {
            const books = Object.keys(this.versions[this.currentVersion].books);
            const currentIndex = books.indexOf(this.currentBook);
            if (currentIndex > 0) {
                this.currentBook = books[currentIndex - 1];
                const book = this.versions[this.currentVersion].books[this.currentBook];
                this.currentChapter = book.chaptersCount || 1;
            }
        }
        this.populateChapterSelect();
        this.displayCurrentChapter();
    }

    nextChapter() {
        const book = this.versions[this.currentVersion].books[this.currentBook];
        const chapterCount = book.chaptersCount || 1;
        
        if (this.currentChapter < chapterCount) {
            this.currentChapter++;
        } else {
            const books = Object.keys(this.versions[this.currentVersion].books);
            const currentIndex = books.indexOf(this.currentBook);
            if (currentIndex < books.length - 1) {
                this.currentBook = books[currentIndex + 1];
                this.currentChapter = 1;
            }
        }
        this.populateChapterSelect();
        this.displayCurrentChapter();
    }

    search() {
        const query = document.getElementById('bible-search').value.toLowerCase();
        const resultsDiv = document.getElementById('search-results');
        
        if (!query) {
            resultsDiv.innerHTML = '<p style="color: #666;">Digite algo para pesquisar.</p>';
            return;
        }

        const results = [];
        
        Object.keys(this.versions).forEach(versionKey => {
            const version = this.versions[versionKey];
            Object.keys(version.books).forEach(bookKey => {
                const book = version.books[bookKey];
                if (book.chapters) {
                    Object.keys(book.chapters).forEach(chapter => {
                        Object.keys(book.chapters[chapter]).forEach(verse => {
                            const text = book.chapters[chapter][verse].toLowerCase();
                            if (text.includes(query)) {
                                results.push({
                                    version: version.name,
                                    book: book.name,
                                    bookKey: bookKey,
                                    chapter: chapter,
                                    verse: verse,
                                    text: book.chapters[chapter][verse]
                                });
                            }
                        });
                    });
                }
            });
        });

        this.displaySearchResults(results, query);
    }

    displaySearchResults(results, query) {
        const resultsDiv = document.getElementById('search-results');
        
        if (results.length === 0) {
            resultsDiv.innerHTML = `<p style="color: #666;">Nenhum resultado para "${query}"</p>`;
            return;
        }

        let html = `<h4 style="color: #2c3e50; margin-bottom: 15px;">${results.length} resultado(s)</h4>`;
        
        results.slice(0, 10).forEach(result => {
            const highlightedText = this.highlightText(result.text, query);
            html += `
                <div class="search-result" style="
                    margin: 10px 0;
                    padding: 10px;
                    background: white;
                    border: 1px solid #e9ecef;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 14px;
                " onclick="bibleJFA.goToVerse('${result.bookKey}', ${result.chapter}, ${result.verse})">
                    <div style="color: #3498db; font-weight: bold; font-size: 12px;">
                        ${result.book} ${result.chapter}:${result.verse} (${result.version})
                    </div>
                    <div style="margin-top: 5px; color: #555;">${highlightedText}</div>
                </div>
            `;
        });

        if (results.length > 10) {
            html += `<p style="color: #666; font-size: 12px;">+ ${results.length - 10} resultados...</p>`;
        }

        resultsDiv.innerHTML = html;
    }

    highlightText(text, query) {
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark style="background: #ffeb3b; padding: 2px 0;">$1</mark>');
    }

    goToVerse(bookKey, chapter, verse) {
        this.currentBook = bookKey;
        this.currentChapter = parseInt(chapter);
        this.populateBookSelect();
        this.populateChapterSelect();
        this.displayCurrentChapter();
        
        // Rolagem para o versículo
        setTimeout(() => {
            const verseElement = document.querySelector(`.bible-verse sup[style*="${verse}"]`);
            if (verseElement) {
                verseElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                verseElement.parentElement.style.background = '#e8f4fc';
                setTimeout(() => {
                    verseElement.parentElement.style.background = 'transparent';
                }, 2000);
            }
        }, 100);
    }

    loadInitialData() {
        this.displayCurrentChapter();
    }
}

// Instância global
const bibleJFA = new BibleJFA();