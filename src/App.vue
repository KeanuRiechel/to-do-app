<script setup>
import Header from './components/Header.vue';
</script>

<template>
  <Header />
  <div id="underHeader">
    <RouterView />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); /* Match header */
}

header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-bottom: 3px solid #ff007f;
  box-shadow: 0 0 15px rgba(255, 0, 127, 0.5);
  z-index: 1000;
  box-sizing: border-box;
}

#underHeader {
  margin-top: 110px;
  width: 100%;
  min-height: calc(100vh - 110px);
  box-sizing: border-box;
}
</style>