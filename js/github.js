const USUARIO = 'kallianaa';
const LIMITE = 3;
const CHAVE_STORAGE = 'github_repos_kallianaa';
const TEMPO_LIMITE_MS = 10 * 60 * 1000; // 10 minutos

function lerDadosSalvos() {
    try {
        const salvo = sessionStorage.getItem(CHAVE_STORAGE);
        if (!salvo) return null;

        const { data, repositorios } = JSON.parse(salvo);
        if (!Array.isArray(repositorios) || Date.now() - data > TEMPO_LIMITE_MS) {
            sessionStorage.removeItem(CHAVE_STORAGE);
            return null;
        }

        return repositorios;
    } catch {
        return null;
    }
}

function salvarDados(repositorios) {
    try {
        sessionStorage.setItem(
            CHAVE_STORAGE,
            JSON.stringify({ data: Date.now(), repositorios })
        );
    } catch {
        // Se o navegador bloquear o salvamento, o site continua funcionando normal
    }
}

async function buscarRepositorios() {
    const salvos = lerDadosSalvos();
    if (salvos) return salvos;

    const url = `https://api.github.com/users/${USUARIO}/repos?sort=pushed&direction=desc&per_page=10`;
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error('GitHub indisponível');

    const todos = await resposta.json();
    const filtrados = todos
        .filter((repo) => repo.name.toLowerCase() !== USUARIO && !repo.fork)
        .slice(0, LIMITE);

    salvarDados(filtrados);
    return filtrados;
}

async function carregarRepositorios() {
    const lista = document.getElementById('github-repos');
    const mensagem = document.getElementById('github-status');
    if (!lista || !mensagem) return;

    const formatoData = new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'medium',
        timeZone: 'America/Sao_Paulo'
    });

    mensagem.textContent = 'Carregando repositórios...';

    try {
        const repositorios = await buscarRepositorios();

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

            if (repositorio.description) {
                const descricao = document.createElement('p');
                descricao.className = 'github-repo-desc';
                descricao.textContent = repositorio.description;
                link.append(descricao);
            }

            if (repositorio.language || repositorio.pushed_at) {
                const rodape = document.createElement('div');
                rodape.className = 'github-repo-meta';

                if (repositorio.language) {
                    const linguagem = document.createElement('span');
                    linguagem.className = 'github-repo-lang';
                    linguagem.textContent = repositorio.language;
                    rodape.append(linguagem);
                }

                if (repositorio.pushed_at) {
                    const data = document.createElement('time');
                    data.dateTime = repositorio.pushed_at;
                    data.textContent = 'Atualizado em ' + formatoData.format(new Date(repositorio.pushed_at));
                    rodape.append(data);
                }

                link.append(rodape);
            }

            const aviso = document.createElement('span');
            aviso.className = 'sr-only';
            aviso.textContent = '(abre em nova aba)';
            link.append(aviso);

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