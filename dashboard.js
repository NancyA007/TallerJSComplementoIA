document.addEventListener('DOMContentLoaded', () => {
  // Inicializamos el menú pasando los IDs de nuestro maquetado
  initSidebarToggle({
    sidebarId: 'sidebar',
    toggleBtnId: 'hamburger-btn',
    overlayId: 'sidebar-overlay',
    activeClass: 'sidebar-open'
  });
});

/**
 * Función reutilizable para control de Sidebar / Menú Hamburguesa
 * @param {Object} config - Configuración de selectores e interacciones
 */
function initSidebarToggle(config) {
  const sidebar = document.getElementById(config.sidebarId);
  const toggleBtn = document.getElementById(config.toggleBtnId);
  const overlay = document.getElementById(config.overlayId);
  const activeClass = config.activeClass || 'is-open';

  if (!sidebar || !toggleBtn) return;

  // 1. Toggle Abrir / Cerrar al hacer click en el botón hamburguesa
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = sidebar.classList.contains(activeClass);
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // 2. Cerrar al hacer click en el overlay oscuro
  if (overlay) {
    overlay.addEventListener('click', () => {
      closeMenu();
    });
  }

  // 3. Cerrar al hacer click fuera del sidebar o del botón (click afuera)
  document.addEventListener('click', (e) => {
    if (
      sidebar.classList.contains(activeClass) &&
      !sidebar.contains(e.target) &&
      !toggleBtn.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // 4. Accesibilidad (Cerrar con la tecla Escape)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains(activeClass)) {
      closeMenu();
    }
  });

  // Funciones internas de control de estado
  function openMenu() {
    sidebar.classList.add(activeClass);
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    if (overlay) overlay.classList.add('active');
    
    // Evita el scroll del cuerpo de la página mientras el menú está abierto en móvil
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    sidebar.classList.remove(activeClass);
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.classList.remove('active');
    
    // Restablece el scroll normal
    document.body.style.overflow = '';
  }
}