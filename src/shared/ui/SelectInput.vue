<script setup lang="ts">
    defineProps<{
        options?: Array<{ value: string; label: string }>;
        variation: 'default' | 'compact';
        selected?: { value: string; label: string}
    }>();
</script>

<template>
    <select>
        <option 
            v-for="option in options" 
            :key="option.value" 
            :value="option.value"
        >
            {{ option.label }}
        </option>
    </select>
</template>

<style scoped lang="scss">
    select {
        padding: $padding-small $padding-medium;
        border: 1px solid #ccc;
        border-radius: $border-radius-small;
        font-size: 1rem;
    }

    select[variation="compact"] {
        padding: $padding-small;
        font-size: 0.875rem;
    }
</style>
