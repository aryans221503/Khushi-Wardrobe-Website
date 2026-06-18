// ===== ACCORDION INTERACTION =====
document.addEventListener('DOMContentLoaded', () => {
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const parentItem = header.closest('.accordion-item');
      const isActive = parentItem.classList.contains('active');

      // Close all items
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });

      // If it wasn't active, open it
      if (!isActive) {
        parentItem.classList.add('active');
      }
    });
  });
});
