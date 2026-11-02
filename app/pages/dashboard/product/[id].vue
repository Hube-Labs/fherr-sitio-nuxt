<script lang="ts" setup>
const route = useRoute();

// Variables
const rawId = route.params.id as string;

const { hola } = useAdminProduct();
</script>

<template>
  <h1>Admin Product page</h1>
  <h3>{{ rawId }} - {{ hola }}</h3>
</template>
