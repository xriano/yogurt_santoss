function showTab(tabId) {
  // Ocultar todas las secciones
  document.querySelectorAll('.hidden-section').forEach(section => {
    section.classList.remove('active');
  });

  // Mostrar solo la sección elegida
  const selected = document.getElementById(tabId);
  if (selected) {
    selected.classList.add('active');
  }
}