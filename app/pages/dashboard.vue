<script setup>
definePageMeta({
  layout: "dashboard-layout",
  middleware: ["auth"],
});
</script>

<template>
  <div>
    <!-- <h3>
      Hello from the products dashboard
      <NuxtPage />
    </h3> -->
    <NuxtPage />
  </div>
</template>
