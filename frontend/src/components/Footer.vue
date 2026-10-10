<template>
  <footer class="footer">
    <p class="footer-text">© Valentina Vladimirova 2025</p>
    <a href="#" class="footer-link">User Agreement</a>
  </footer>
</template>

<!-- простой визуальный футер -->

<style scoped>
.footer {
  padding: 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-top: none;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-text {
  margin: 0;
  color: white;
  font-weight: 500;
}

.footer-link {
  color: white;
  text-decoration: none;
  opacity: 0.9;
  transition: opacity 0.2s;
  font-weight: 500;
}

.footer-link:hover {
  opacity: 1;
  text-decoration: underline;
}

/* 📱 */
@media (max-width: 640px) {
  .footer {
    flex-direction: column;
    text-align: center;
  }
}
</style>
