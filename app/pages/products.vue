<script setup lang="ts">
// throw new Error('Error in products page');

throw createError({
  status: 404,
  statusText: 'Page Not Found',
  data: {
    myCustomField: true,
    myOtherCustomField: 'Hello world',
  },
})

</script>

<template>
  <div>
    Page: products
  </div>
</template>

<style scoped></style>
