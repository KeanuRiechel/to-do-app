<script setup>
import { ref } from 'vue';
import { useTodoStore } from '../stores/todo';

const todoStore = useTodoStore();
const newTodo = ref('');

const addTodo = () => {
  if (newTodo.value.trim()) {
    todoStore.addTodo(newTodo.value);
    newTodo.value = '';
  }
};
</script>

<template>
  <div class="todo-container">
    <div class="input-group">
      <input
        v-model="newTodo"
        type="text"
        placeholder="Add a new task..."
        @keyup.enter="addTodo"
      />
      <button @click="addTodo">+</button>
    </div>
    <ul class="todo-list">
      <li v-for="todo in todoStore.todos" :key="todo.id" :class="{ completed: todo.completed }">
        <span>{{ todo.text }}</span>
        <div class="actions">
          <button class="complete-btn" @click="todoStore.toggleComplete(todo.id)">
            {{ todo.completed ? 'Undo' : 'Complete' }}
          </button>
          <button class="delete-btn" @click="todoStore.deleteTodo(todo.id)">X</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.todo-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.9) 0%, rgba(22, 33, 62, 0.9) 100%);
  border: 2px solid #ff007f;
  border-radius: 8px;
  box-shadow: 0 0 15px rgba(255, 0, 127, 0.5);
  font-family: 'Press Start 2P', 'Courier New', monospace;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  flex: 1;
  padding: 10px;
  font-size: 0.9rem;
  font-family: 'Press Start 2P', 'Courier New', monospace;
  background-color: #1a1a2e;
  color: #00f7ff;
  border: 2px solid #ff007f;
  border-radius: 4px;
  text-shadow: 0 0 5px #00f7ff;
}

input::placeholder {
  color: #00ff9f;
  text-shadow: 0 0 3px #00ff9f;
}

button {
  padding: 10px;
  font-size: 0.9rem;
  font-family: 'Press Start 2P', 'Courier New', monospace;
  cursor: pointer;
  border: 2px solid #ff007f;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.input-group button {
  background-color: #ff2e63;
  color: #ffffff;
  box-shadow: 0 0 10px #ff2e63;
}

.input-group button:hover {
  background-color: #ffffff;
  color: #1a1a2e;
  border-color: #00f7ff;
  box-shadow: 0 0 15px #00f7ff;
  transform: scale(1.05);
}

.complete-btn {
  background-color: #00ff9f;
  color: #1a1a2e;
  box-shadow: 0 0 10px #00ff9f;
}

.complete-btn:hover {
  background-color: #ffffff;
  color: #1a1a2e;
  border-color: #00f7ff;
  box-shadow: 0 0 15px #00f7ff;
  transform: scale(1.05);
}

.delete-btn {
  background-color: #ff007f;
  color: #ffffff;
  box-shadow: 0 0 10px #ff007f;
}

.delete-btn:hover {
  background-color: #ffffff;
  color: #1a1a2e;
  border-color: #00f7ff;
  box-shadow: 0 0 15px #00f7ff;
  transform: scale(1.05);
}

.todo-list {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: #16213e;
  border: 1px solid #ff007f;
  border-radius: 4px;
  margin-bottom: 10px;
  color: #00f7ff;
  text-shadow: 0 0 5px #00f7ff;
}

.completed span {
  text-decoration: line-through;
  color: #888;
  text-shadow: none;
}

.actions {
  display: flex;
  gap: 5px;
}

@media (max-width: 768px) {
  .todo-container {
    padding: 1.5rem;
  }

  input, button {
    font-size: 0.8rem;
    padding: 8px;
  }

  li {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .todo-container {
    padding: 1rem;
  }

  input, button {
    font-size: 0.75rem;
    padding: 6px;
  }

  li {
    font-size: 0.75rem;
  }
}
</style>