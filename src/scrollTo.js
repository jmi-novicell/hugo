function scrollToId(id, offset = 0) {
    const el = document.getElementById(id);
    if (!el) return;
  
    const rect = el.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
    // posición del elemento menos el offset
    const top = rect.top + scrollTop - offset;
  
    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  }
  
  // Atajo: buscar elementos con data-scroll
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-scroll]");
    if (!trigger) return;
  
    e.preventDefault();
  
    const targetId = trigger.getAttribute("data-scroll");
    const offset = parseInt(trigger.getAttribute("data-offset") || "0", 10);
  
    scrollToId(targetId, offset);
  });
  
  export { scrollToId };
  