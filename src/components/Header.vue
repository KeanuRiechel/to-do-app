<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <header class="header">
    <h1 class="header-title">The "To-do" App</h1>
    <nav class="buttons">
      <RouterLink to="/home" class="button left-btn">Home</RouterLink>
      <RouterLink to="/To-doApp" class="button right-btn">"To-do" List</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-bottom: 3px solid #ff007f;
  box-shadow: 0 0 15px rgba(255, 0, 127, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.8rem 2rem;
  z-index: 1000;
  font-family: 'Press Start 2P', 'Courier New', monospace;
}

.header-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #00f7ff;
  text-shadow: 0 0 8px #00f7ff, 0 0 12px #ff007f;
  margin: 0 0 0.5rem 0;
  text-align: center;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.buttons {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  max-width: 280px;
}

.button {
  padding: 0.5rem 1.3rem;
  font-size: 0.9rem;
  font-family: 'Press Start 2P', 'Courier New', monospace;
  font-weight: 400;
  border: 2px solid #ff007f;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-decoration: none;
  display: inline-block;
}

.left-btn {
  background-color: #ff2e63;
  color: #ffffff;
  box-shadow: 0 0 10px #ff2e63;
}

.right-btn {
  background-color: #00ff9f;
  color: #1a1a2e;
  box-shadow: 0 0 10px #00ff9f;
}

.button:hover {
  background-color: #ffffff;
  color: #1a1a2e;
  border-color: #00f7ff;
  box-shadow: 0 0 15px #00f7ff;
  transform: scale(1.05);
}

.button:active {
  transform: scale(0.95);
  box-shadow: 0 0 5px currentColor;
}

.button:focus {
  outline: 2px solid #00f7ff;
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .header {
    padding: 0.6rem 1rem;
  }

  .header-title {
    font-size: 1.3rem;
    letter-spacing: 1.5px;
  }

  .buttons {
    max-width: 100%;
    justify-content: center;
    gap: 1rem;
  }

  .button {
    padding: 0.4rem 1rem;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 1.1rem;
    letter-spacing: 1px;
  }

  .button {
    padding: 0.3rem 0.8rem;
    font-size: 0.75rem;
  }
}
</style>