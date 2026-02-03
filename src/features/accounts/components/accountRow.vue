<script setup lang="ts">
import { type Account } from '../types';
defineProps<{account: Account}>();

</script>

<template>
  <div>
    <h1>Account Row</h1>
    <p>{{ JSON.stringify(account) }}</p>
  </div>
</template>