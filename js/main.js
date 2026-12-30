// Esconde imagens quebradas na foto de perfil e na lista de tecnologias
for (const image of document.querySelectorAll('.portrait img, .techs img')) {
    image.addEventListener('error', () => {
        image.hidden = true;
    });
    if (image.complete && image.naturalWidth === 0) {
        image.hidden = true;
    }
}

// Permite ocultar a animação do Pac-Man
const botaoPacman = document.getElementById('alternar-pacman');
const caixaPacman = document.getElementById('pacman');

if (botaoPacman && caixaPacman) {
    const mostrarPacman = (mostrar) => {
        caixaPacman.hidden = !mostrar;
        botaoPacman.setAttribute('aria-expanded', String(mostrar));
        botaoPacman.textContent = mostrar ? 'Ocultar animação' : 'Mostrar animação';
    };

    botaoPacman.addEventListener('click', () => mostrarPacman(caixaPacman.hidden));

    // Quem pede menos movimento no sistema começa com a animação oculta
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mostrarPacman(false);
    }
}

// Atualiza o ano no rodapé automaticamente
const anoAtual = document.getElementById('ano-atual');
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

// Botão para copiar o e-mail
const botaoCopiar = document.getElementById('copiar-email');
const statusEmail = document.getElementById('email-status');

if (botaoCopiar && statusEmail) {
    botaoCopiar.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText('kalliana.glaeser@gmail.com');
            statusEmail.textContent = 'E-mail copiado para a área de transferência.';
            setTimeout(() => {
                statusEmail.textContent = '';
            }, 3000);
        } catch {
            statusEmail.textContent = 'Não foi possível copiar automaticamente. E-mail: kalliana.glaeser@gmail.com';
        }
    });
}