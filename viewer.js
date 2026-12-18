const boards = document.querySelectorAll('.board');

for (const board of boards) {
  const stage = board.querySelector('.board-stage');
  const viewer = board.querySelector('model-viewer');
  const preview = board.querySelector('.board-preview');
  const status = board.querySelector('.board-status');
  const hint = board.querySelector('.board-hint');
  const reset = board.querySelector('.reset-view');
  const fullSize = board.querySelector('.trace-image');
  const controls = board.querySelector('.board-controls');
  const buttons = controls.querySelectorAll('[data-view]');
  const copperModel = viewer.getAttribute('src');
  let active = buttons[0];

  function applyCamera() {
    viewer.setAttribute('camera-orbit', active.dataset.orbit);
    viewer.setAttribute('camera-target', 'auto auto auto');
    viewer.setAttribute('field-of-view', 'auto');
    if (stage.hasAttribute('data-rendered')) viewer.jumpCameraToGoal();
  }

  viewer.addEventListener('load', () => {
    stage.setAttribute('data-rendered', '');
    viewer.inert = false;
    status.hidden = true;
    hint.hidden = false;
    reset.hidden = false;
    applyCamera();
  });

  viewer.addEventListener('error', () => {
    stage.removeAttribute('data-rendered');
    viewer.inert = true;
    hint.hidden = true;
    reset.hidden = true;
    status.hidden = active.dataset.view !== 'assembly';
    status.textContent = 'The 3D assembly could not load.';
  });

  for (const button of buttons) {
    button.addEventListener('click', () => {
      active.setAttribute('aria-pressed', 'false');
      active = button;
      active.setAttribute('aria-pressed', 'true');

      const view = active.dataset.view;
      const showAssembly = view === 'assembly';
      const model = showAssembly ? board.dataset.assembly : copperModel;
      preview.hidden = showAssembly;
      fullSize.hidden = showAssembly;
      if (!showAssembly) {
        const image = `assets/${board.dataset.board}-${view}-traces.webp`;
        preview.src = image;
        preview.alt = `${active.textContent} on the ${board.dataset.boardName}`;
        fullSize.href = image;
      }

      if (viewer.getAttribute('src') !== model) {
        stage.removeAttribute('data-rendered');
        viewer.inert = true;
        hint.hidden = true;
        reset.hidden = true;
        viewer.setAttribute('src', model);
      }
      status.textContent = 'Loading 3D assembly…';
      status.hidden = !showAssembly || stage.hasAttribute('data-rendered');
      applyCamera();
    });
  }

  reset.addEventListener('click', applyCamera);
  controls.hidden = false;
}

try {
  await import('./assets/vendor/model-viewer.min.js');
} catch (error) {
  for (const board of boards) {
    board.querySelector('[data-view="assembly"]').hidden = true;
  }
  console.error(error);
}
