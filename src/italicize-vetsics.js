function italicizeVetSICSInSelector(selector) {
    document.querySelectorAll(selector).forEach(el => {
      // Evita reemplazar si ya hay un <em> dentro para evitar doble wrap
      if (el.innerHTML.includes('VetSICS')) {
        el.innerHTML = el.innerHTML.replace(/VetSICS/g, '<em class="italic">VetSICS</em>');
      }
    });
}
  
document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los elementos de contenido típicos
    italicizeVetSICSInSelector([
      'h1','h2','h3','h4','h5','h6',
      'p','li','button','a','span','div'
    ].join(','));
});
  