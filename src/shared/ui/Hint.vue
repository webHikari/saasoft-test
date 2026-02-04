<script setup lang="ts">
defineProps<{
  text: string
  position?: 'top' | 'bottom'
}>()
</script>

<template>
  <div class="hint" role="alert">{{ text }}</div>
</template>

<style scoped lang="scss">
.hint {
  position: absolute;
  left: 0;
  bottom: calc(100% + 0.5rem);
  background: $grey-100;
  color: $foreground-dark;
  font-size: 0.875rem;
  padding: 0.36rem 0.6rem;
  border-radius: 6px;
  border: 1px solid $danger-300;
  max-width: 320px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
  z-index: 50;
  white-space: normal;
  transform-origin: bottom left;
  animation: hint-fade-in 120ms ease;
}

@keyframes hint-fade-in {
  from {
    opacity: 0;
    transform: translateY(4px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>

