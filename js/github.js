async function carregarRepositorios() {
    const lista = document.getElementById('github-repos');
    const mensagem = document.getElementById('github-status');
    const url = 'https://api.github.com/users/kallianaa/repos?sort=pushed&direction=desc&per_page=3';
    const formatoData = new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'medium',
        timeZone: 'America/Sao_Paulo'
    });

    mensagem.textContent = 'Carregando repositórios…';

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error('GitHub indisponível');

        const repositorios = await resposta.json();

        if (repositorios.length === 0) {
            mensagem.textContent = 'Nenhum repositório público encontrado.';
            return;
        }

        const itens = repositorios.map((repositorio) => {
            const item = document.createElement('li');
            const link = document.createElement('a');
            const nome = document.createElement('strong');

            link.className = 'github-repo';
            link.href = repositorio.html_url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            nome.textContent = repositorio.name;
            link.append(nome);

            if (repositorio.pushed_at) {
                const data = document.createElement('time');
                data.dateTime = repositorio.pushed_at;
                data.textContent = 'Último envio em ' + formatoData.format(new Date(data.dateTime));
                link.append(data);
            }

            item.append(link);
            return item;
        });

        lista.replaceChildren(...itens);
        mensagem.textContent = '';
    } catch {
        mensagem.textContent = 'A lista está indisponível no momento.';
    }
}

carregarRepositorios();