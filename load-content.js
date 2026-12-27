const page = window.location.pathname.split('/').pop().replace('.html', '');
const content = document.getElementById('content');
const postStylesheet = document.createElement('link');

postStylesheet.rel = 'stylesheet';
postStylesheet.href = `posts/${page}.css`;
postStylesheet.onerror = () => {
    console.warn(`Optional stylesheet unavailable: ${postStylesheet.href}`);
    postStylesheet.remove();
};
document.head.appendChild(postStylesheet);

fetch(`posts/${page}.html`)
    .then(response => {
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        return response.text();
    })
    .then(html => {
        content.innerHTML = html;
    })
    .catch(error => {
        console.error(`Unable to load post "${page}".`, error);
        content.textContent = 'This post could not be loaded. Please try again later.';
    });