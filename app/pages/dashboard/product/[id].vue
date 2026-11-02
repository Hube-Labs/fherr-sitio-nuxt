<script lang="ts" setup>
const route = useRoute();

// Variables
const rawId = route.params.id as string;

const { data: product } = await useAdminProduct(rawId);
</script>

<template>
  <h1>Admin Product page</h1>
  <h3>{{ rawId }} - {{ product?.name }}</h3>
</template>
