<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()
</script>

<template>
  <UApp>
    <UHeader />

    <UError
      :error="error"
      :clear="{
        size: 'xl',
        //icon: 'i-lucide-arrow-left',
        icon: 'circum:circle-chev-left',
        class: 'rounded-full',
      }"
      :ui="{
        statusCode: 'text-9xl font-thin'
      }"
    />

    <UFooter />
  </UApp>
</template>
