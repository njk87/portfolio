const boards = document.querySelectorAll('.board');

for (const board of boards) {
  const viewer = board.querySelector('model-viewer');
  const status = board.querySelector('.board-status');
  const reset = board.querySelector('.reset-view');
  const initialOrbit = viewer.getAttribute('camera-orbit');

  viewer.addEventListener('load', () => {
    status.hidden = true;
    reset.hidden = false;
  });

  viewer.addEventListener('error', () => {
    status.textContent = 'The PCB model could not load. Reload the page to try again.';
    status.hidden = false;
    reset.hidden = true;
  });

  reset.addEventListener('click', () => {
    viewer.cameraOrbit = initialOrbit;
    viewer.cameraTarget = 'auto auto auto';
    viewer.fieldOfView = 'auto';
    viewer.jumpCameraToGoal();
  });
}

try {
  await import('./assets/vendor/model-viewer.min.js');
} catch (error) {
  for (const board of boards) {
    board.querySelector('.board-status').textContent = 'The 3D viewer could not start.';
  }
  console.error(error);
}
