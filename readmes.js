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
        const rendered = markdown.render(text);
        panel.innerHTML = rendered;
        panel.hidden = !rendered.trim();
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
