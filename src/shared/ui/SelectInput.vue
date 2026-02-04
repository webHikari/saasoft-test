<script setup lang="ts">
    const props = defineProps<{
        modelValue?: string
        options?: Array<{ value: string; label: string }>;
        variation?: 'default' | 'compact';
    }>()

    const emit = defineEmits<{
        (e: 'update:modelValue', value: string): void
    }>()
</script>

<template>
    <select
        :value="modelValue"
        @change="(e: any) => emit('update:modelValue', e.target.value)"
        :class="['select-input', variation === 'compact' ? 'select-input--compact' : '']"
    >
        <option
            v-for="option in options || []"
            :key="option.value"
            :value="option.value"
        >
            {{ option.label }}
        </option>
    </select>
</template>

<style scoped lang="scss">
    .select-input {
        padding: $padding-small $padding-medium;
        border: 1px solid $grey-300;
        border-radius: $border-radius-small;
        font-size: 1rem;
        background: $foreground-light;
        color: $foreground-dark;
    }

    .select-input--compact {
        padding: $padding-small;
        font-size: 0.875rem;
    }
</style>
