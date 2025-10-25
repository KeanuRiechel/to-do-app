<script setup>
</script>

<template>
  <div class="home-container">
    <h2>Welcome to the "To-do" App</h2>
    <h3>Design Your Day</h3>
    <p>
      <ol>
        <li>Type your Task</li>
        <li>Press "+" to add to your list</li>
        <li>Press "X" to remove from your list</li>
        <li>Press "Complete" to check your task as Completed</li>
      </ol>
    </p>
  </div>
</template>

<style scoped>
.home-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.9) 0%, rgba(22, 33, 62, 0.9) 100%);
  border: 2px solid #ff007f;
  border-radius: 8px;
  box-shadow: 0 0 15px rgba(255, 0, 127, 0.5);
  font-family: 'Press Start 2P', 'Courier New', monospace;
  color: #ffffff;
  text-align: center;
}

h2 {
  font-size: 1.8rem;
  color: #00f7ff;
  text-shadow: 0 0 8px #00f7ff, 0 0 12px #ff007f;
  margin-bottom: 1rem;
  letter-spacing: 2px;
  text-transform: uppercase;
}

h3 {
  font-size: 1.4rem;
  color: #00ff9f;
  text-shadow: 0 0 8px #00ff9f;
  margin-bottom: 1.5rem;
  letter-spacing: 1.5px;
}

p {
  font-size: 1rem;
  color: #ffffff;
  text-shadow: 0 0 5px #ffffff;
}

ol {
  list-style-position: inside;
  padding: 0;
  margin: 0;
}

li {
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  color: #ffffff;
  text-shadow: 0 0 5px #ff2e63;
}

@media (max-width: 768px) {
  .home-container {
    padding: 1.5rem;
  }

  h2 {
    font-size: 1.5rem;
    letter-spacing: 1.5px;
  }

  h3 {
    font-size: 1.2rem;
  }

  li {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .home-container {
    padding: 1rem;
  }

  h2 {
    font-size: 1.2rem;
    letter-spacing: 1px;
  }

  h3 {
    font-size: 1rem;
  }

  li {
    font-size: 0.75rem;
  }
}
</style>