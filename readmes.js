const markdown = window.markdownit?.({ html: false });

if (markdown) {
  for (const panel of document.querySelectorAll('.project-readme')) {
    const folder = panel.closest('details');
    const sourceLink = panel.querySelector('a');
    let pending;

    async function refreshReadme() {
      pending?.abort();
      if (!folder.open) return;

      const request = new AbortController();
      pending = request;

      try {
        const response = await fetch(sourceLink.href, {
          cache: 'no-store',
          signal: request.signal,
        });
        if (!response.ok) throw new Error('Could not load README');

        const text = await response.text();
        const template = document.createElement('template');
        template.innerHTML = markdown.render(text);
        const content = template.content;
        const logo = [...content.querySelectorAll('img')].find(
          image => image.getAttribute('src') === panel.dataset.logo,
        );
        if (logo) {
          const originalParent = logo.parentElement;
          logo.src = new URL(logo.getAttribute('src'), sourceLink.href);
          logo.alt = panel.dataset.logoAlt;
          logo.classList.add('project-readme-logo');
          content.prepend(logo);
          if (originalParent?.matches('p') && !originalParent.textContent.trim() && !originalParent.children.length) {
            originalParent.remove();
          }
        }
        panel.hidden = !content.childElementCount;
        panel.replaceChildren(content);
      } catch {
        if (request.signal.aborted) return;
        panel.replaceChildren(sourceLink);
        panel.hidden = false;
      }
    }

    folder.addEventListener('toggle', refreshReadme);
    if (folder.open) refreshReadme();
  }
}
