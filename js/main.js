// Esconde imagens quebradas na foto de perfil e na lista de tecnologias
for (const image of document.querySelectorAll('.portrait img, .techs img')) {
    image.addEventListener('error', () => {
        image.hidden = true;
    });
    if (image.complete && image.naturalWidth === 0) {
        image.hidden = true;
    }
}

// Esconde a caixa do Pac-Man se a imagem do GitHub falhar ao carregar
// const pacmanImg = document.querySelector('.github-pacman img');
// if (pacmanImg) {
//     const esconderPacman = () => {
//         const caixa = pacmanImg.closest('.github-pacman');
//         if (caixa) {
//             caixa.hidden = true;
//         }
//     };
//
//     pacmanImg.addEventListener('error', esconderPacman);
//     if (pacmanImg.complete && pacmanImg.naturalWidth === 0) {
//         esconderPacman();
//     }
// }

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