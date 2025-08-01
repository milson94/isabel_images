document.addEventListener('DOMContentLoaded', () => {
    // Seletores de Elementos
    const galleryContainer = document.getElementById('gallery-container');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeButton = document.getElementById('close-button');
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const totalImages = 138;

    // --- Lógica do Interruptor de Tema (Modo Escuro/Claro) ---
    
    // Função para aplicar o tema
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.checked = true;
        } else {
            body.classList.remove('dark-mode');
            themeToggle.checked = false;
        }
    };

    // Verificar se existe um tema guardado no localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Event Listener para a mudança no interruptor
    themeToggle.addEventListener('change', () => {
        const newTheme = themeToggle.checked ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        applyTheme(newTheme);
    });
    
    // --- Geração Dinâmica da Galeria ---
    for (let i = 1; i <= totalImages; i++) {
        // Formata o número da imagem para ter sempre dois dígitos (ex: 01, 02, 10)
        const imageName = `image_${String(i).padStart(2, '0')}`; 

        const galleryItem = document.createElement('div');
        galleryItem.classList.add('gallery-item');

        const img = document.createElement('img');
        // Usar data-src para o lazy loading. O caminho real da imagem fica aqui.
        img.dataset.src = `images/${imageName}.webp`;
        img.alt = `Imagem ${i}`; // Alt text em Português
        
        galleryItem.appendChild(img);
        galleryContainer.appendChild(galleryItem);
    }


    // --- Lazy Loading com Intersection Observer ---
    const lazyImages = document.querySelectorAll('.gallery-item');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item = entry.target;
                const img = item.querySelector('img');
                
                // Carregar a imagem
                img.src = img.dataset.src;
                
                // Quando a imagem estiver carregada, adicionar a classe para a animação
                img.onload = () => {
                    item.classList.add('loaded');
                };

                // Parar de observar o item uma vez que foi carregado
                observer.unobserve(item);
            }
        });
    }, { rootMargin: "0px 0px 200px 0px" }); // Carregar imagens 200px antes de entrarem na tela

    lazyImages.forEach(item => {
        imageObserver.observe(item);
    });


    // --- Funcionalidade do Lightbox ---
    galleryContainer.addEventListener('click', (e) => {
        // Garantir que o clique foi numa imagem dentro de um item da galeria
        if (e.target.tagName === 'IMG') {
            lightbox.style.display = 'flex';
            lightboxImg.src = e.target.src;
        }
    });

    closeButton.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // Fechar o lightbox ao clicar fora da imagem
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
});