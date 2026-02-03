<script setup lang="ts">
import { type Account } from '../types';
import SelectInput from '../../../shared/ui/SelectInput.vue';

defineProps<{account: Account}>();

</script>

<template>
  <div>
    <h3>{{ account.id }}</h3>
    <SelectInput 
      :options="[
        { label: 'LDAP', value: 'LDAP' },
        { label: 'Локальный', value: 'Local' }
      ]"
      :selected="{ label: account.type === 'LDAP' ? 'LDAP' : 'Локальный', value: account.type }"
      variation="default"
    />

    <p>{{ JSON.stringify(account) }}</p>
  </div>
</template>