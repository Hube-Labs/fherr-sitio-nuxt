<script setup lang="ts">
const count = ref(10);

await sleep(2000);

count.value = 20;
</script>



<template>
  <div>
    <h1>Hello world IA</h1>
    <p>Count: {{ count }}</p>

    <button @click="count++">Increment</button>
  </div>
</template>

<style>
  /* body {
    background-color: #020420;
    font-family: 'Roboto', sans-serif;
    color: #fff;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: #00dc82
  } */
</style>