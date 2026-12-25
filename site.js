const theme = document.querySelector('#theme');
const toolbar = document.querySelector('.toolbar');
const search = document.querySelector('#search-box');
const language = toolbar.querySelector('select');
const types = toolbar.querySelectorAll('[data-type]');
const empty = document.querySelector('#empty');
const result = document.querySelector('#result');

function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', `#${name}`);
    svg.setAttribute('aria-hidden', 'true');
    svg.append(use);
    return svg;
}

function renderGiteeCard(repo) {
    const card = document.createElement('a');
    card.className = 'card glass';
    card.dataset.host = 'gitee';
    card.href = `https://gitee.com/huliapi/${repo.name}`;
    card.target = '_blank';
    card.rel = 'noopener';

    const heading = document.createElement('h2');
    const badge = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    badge.setAttribute('class', 'gitee-icon');
    badge.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(badge.namespaceURI, 'use');
    use.setAttribute('href', '#gitee');
    badge.append(use);
    const name = document.createElement('span');
    name.textContent = repo.name;
    heading.append(badge, name);

    const desc = document.createElement('p');
    desc.textContent = repo.description || 'Gitee 公开仓库';

    const meta = document.createElement('div');
    meta.className = 'meta';
    if (repo.language) {
        const lang = document.createElement('span');
        lang.className = 'lang';
        lang.textContent = repo.language;
        meta.append(lang);
    }
    const stars = document.createElement('span');
    stars.className = 'stars';
    stars.textContent = String(repo.stargazers_count ?? 0);
    meta.append(stars);
    const host = document.createElement('span');
    host.className = 'host';
    host.textContent = 'Gitee';
    meta.append(host);

    card.append(heading, desc, meta);
    card.style.order = '1';
    document.querySelector('.projects').append(card);
}

function init() {
    const projects = Array.from(document.querySelectorAll('.card'), card => {
        const fork = card.querySelector('.fork');
        const host = card.querySelector('.host');
        const stars = card.querySelector('.stars');
        const lang = card.querySelector('.lang').textContent;
        const keywords = [card.querySelector('h2').textContent, card.querySelector('p').textContent, lang];
        if (host) keywords.push(host.textContent);
        card.append(icon('arrow'));
        stars.prepend(icon('star'));
        stars.setAttribute('aria-label', `${stars.textContent} Stars`);
        fork?.prepend(icon('fork'));
        host?.prepend(icon('gitee'));
        return {
            card, lang,
            stars: Number(stars.textContent),
            type: fork ? 'fork' : 'source',
            keywords: keywords.join(' ').toLowerCase()
        };
    });

    const languages = [...new Set(projects.map(project => project.lang))].sort();
    for (const lang of languages) language.add(new Option(lang, lang));
    document.querySelector('#total').textContent = projects.length;
    document.querySelector('#stars').textContent = projects.reduce((sum, project) => sum + project.stars, 0);
    document.querySelector('#languages').textContent = languages.length;

    function filterProjects() {
        const type = toolbar.querySelector('[aria-pressed="true"]').dataset.type;
        const query = search.value.trim().toLowerCase();
        let count = 0;
        for (const project of projects) {
            project.card.hidden = (type !== 'all' && project.type !== type)
                || (language.value !== '' && project.lang !== language.value)
                || !project.keywords.includes(query);
            if (!project.card.hidden) count++;
        }
        empty.hidden = count !== 0;
        result.textContent = `显示 ${count} 个仓库`;
    }

    for (const button of types) {
        const type = button.dataset.type;
        button.querySelector('span').textContent = projects.filter(project => type === 'all' || project.type === type).length;
        button.addEventListener('click', () => {
            for (const item of types) item.setAttribute('aria-pressed', item === button);
            filterProjects();
        });
    }
    search.addEventListener('input', filterProjects);
    language.addEventListener('change', filterProjects);
    window.addEventListener('pageshow', filterProjects);
    document.addEventListener('keydown', event => {
        if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
        if (event.target === search || event.target === language) return;
        event.preventDefault();
        search.focus();
    });
    empty.querySelector('button').addEventListener('click', () => {
        search.value = '';
        language.value = '';
        types[0].click();
        search.focus();
    });
    toolbar.hidden = false;

    theme.addEventListener('click', () => {
        const dark = document.documentElement.classList.toggle('dark');
        theme.setAttribute('aria-pressed', dark);
        theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
    });
    theme.hidden = false;

    const sponsorList = document.querySelector('#sponsors');
    const sponsorNote = document.querySelector('#sponsors-note');

    fetch('sponsors.json')
        .then(response => {
            if (!response.ok) throw new Error(response.status);
            return response.json();
        })
        .then(data => {
            const sponsors = Array.isArray(data.sponsors) ? data.sponsors : [];
            if (!sponsors.length) {
                sponsorNote.textContent = '暂无赞助者';
                return;
            }
            for (const sponsor of sponsors) {
                const item = document.createElement('li');
                const avatar = document.createElement('img');
                avatar.src = sponsor.avatar;
                avatar.alt = '';
                avatar.loading = 'lazy';
                avatar.referrerPolicy = 'no-referrer';
                const link = document.createElement('a');
                link.href = sponsor.url;
                link.target = '_blank';
                link.rel = 'noopener';
                link.textContent = sponsor.name;
                item.append(avatar, link);
                sponsorList.append(item);
            }
            sponsorNote.textContent = '数据每日自动更新';
        })
        .catch(() => {
            sponsorNote.textContent = '前往爱发电查看最新赞助者';
        });
}

fetch('https://gitee.com/api/v5/users/huliapi/repos?per_page=100')
    .then(response => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })
    .then(repos => {
        for (const card of document.querySelectorAll('.card[data-host="gitee"]')) card.remove();
        for (const repo of repos) {
            if (!repo.fork) renderGiteeCard(repo);
        }
    })
    .catch(() => {})
    .finally(init);
