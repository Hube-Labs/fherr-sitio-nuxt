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
