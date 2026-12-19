for (const image of document.querySelectorAll('.portrait img, .techs img')) {
    image.addEventListener('error', () => {
        image.hidden = true;
    });
    if (image.complete && image.naturalWidth === 0) {
        image.hidden = true;
    }
}

const anoAtual = document.getElementById('ano-atual');
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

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