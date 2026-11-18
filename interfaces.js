(() => {
  const website = document.querySelector('.website-demo');
  const viewControls = website?.querySelector('.preview-view-controls');
  const viewButtons = [...(viewControls?.querySelectorAll('button') || [])];
  if (viewControls) viewControls.hidden = false;
  viewButtons.forEach(button => button.addEventListener('click', () => {
    const mobile = button.dataset.previewView === 'mobile';
    website.classList.toggle('is-mobile-view', mobile);
    viewButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));

  const workflow = document.querySelector('.workflow-demo');
  const runButton = workflow?.querySelector('.workflow-run');
  const nodes = [...(workflow?.querySelectorAll('.workflow-node') || [])];
  const links = [...(workflow?.querySelectorAll('.workflow-link') || [])];
  const state = workflow?.querySelector('.workflow-state');
  const outputTitle = workflow?.querySelector('.workflow-output-title');
  const outputDetail = workflow?.querySelector('.workflow-output-detail');
  const runLabel = runButton?.querySelector('span');
  const stepMessages = ['Formulario de ejemplo recibido.', 'Campos revisados correctamente.', 'Registro de ejemplo preparado.', 'Notificación de ejemplo preparada.'];
  const wait = duration => new Promise(resolve => setTimeout(resolve, duration));

  if (runButton) runButton.hidden = false;
  runButton?.addEventListener('click', async () => {
    if (runButton.disabled) return;
    runButton.disabled = true;
    runLabel.textContent = 'Probando…';
    workflow.classList.remove('is-finished');
    state.textContent = 'En ejecución';
    outputTitle.textContent = 'Iniciando flujo de ejemplo…';
    outputDetail.textContent = 'Formulario → validación → registro → notificación.';
    nodes.forEach((node, index) => {
      node.dataset.state = 'idle';
      node.querySelector('.workflow-node-mark').textContent = String(index + 1).padStart(2, '0');
    });
    links.forEach(link => link.classList.remove('is-active', 'is-complete'));
    for (let index = 0; index < nodes.length; index++) {
      nodes[index].dataset.state = 'running';
      if (index > 0) links[index - 1].classList.add('is-active');
      if (document.documentElement.classList.contains('motion-enabled')) await wait(400);
      nodes[index].dataset.state = 'done';
      nodes[index].querySelector('.workflow-node-mark').textContent = '✓';
      if (index > 0) {
        links[index - 1].classList.remove('is-active');
        links[index - 1].classList.add('is-complete');
      }
      outputTitle.textContent = stepMessages[index];
    }
    workflow.classList.add('is-finished');
    state.textContent = '4 pasos completados';
    outputDetail.textContent = 'Demostración completada con datos de ejemplo.';
    runLabel.textContent = 'Probar de nuevo';
    runButton.disabled = false;
  });
})();
