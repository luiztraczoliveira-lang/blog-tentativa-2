document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DO BOTÃO DE CURTIDA ---
    const likeBtn = document.getElementById('likeBtn');
    const likeCountSpan = document.getElementById('likeCount');
    const likeText = document.getElementById('likeText');

    // Recupera dados salvos do navegador ou define valores iniciais
    let likesCount = localStorage.getItem('blog_likes') ? parseInt(localStorage.getItem('blog_likes')) : 12;
    let isLiked = localStorage.getItem('blog_is_liked') === 'true';

    // Estado inicial visual
    likeCountSpan.textContent = likesCount;
    if (isLiked) {
        likeBtn.classList.add('liked');
        likeText.textContent = 'Curtido';
    }

    likeBtn.addEventListener('click', () => {
        if (!isLiked) {
            likesCount++;
            isLiked = true;
            likeBtn.classList.add('liked');
            likeText.textContent = 'Curtido';
        } else {
            likesCount--;
            isLiked = false;
            likeBtn.classList.remove('liked');
            likeText.textContent = 'Curtir';
        }

        // Atualiza a interface e salva no localStorage
        likeCountSpan.textContent = likesCount;
        localStorage.setItem('blog_likes', likesCount);
        localStorage.setItem('blog_is_liked', isLiked);
    });

    // --- LÓGICA DO MODO CLARO / ESCURO ---
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');

    // Verifica se o usuário já havia escolhido um tema anteriormente
    const savedTheme = localStorage.getItem('blog_theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.textContent = '🌙';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            themeIcon.textContent = '🌙';
            localStorage.setItem('blog_theme', 'light');
        } else {
            themeIcon.textContent = '☀️';
            localStorage.setItem('blog_theme', 'dark');
        }
    });
});