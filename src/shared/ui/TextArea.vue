<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Hint from './Hint.vue'

type Variation = 'primary' | 'secondary' | 'tertiary'
type Size = 'small' | 'medium' | 'large'

const props = defineProps<{
  modelValue?: string | null
  rows?: number
  variation?: Variation
  size?: Size
  fullWidth?: boolean
  disabled?: boolean
  placeholder?: string
  validate?: (value: string) => string | null | false | void | Promise<string | null | false | void>
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | null): void
  (e: 'validation', error: string | null): void
}>()

const localValue = ref(props.modelValue ?? '')
watch(() => props.modelValue, (v) => (localValue.value = v ?? ''))

const error = ref<string | null>(null)

const runValidate = async () => {
  if (!props.validate) {
    error.value = null
    emit('validation', null)
    return
  }
  try {
    const res = await props.validate(localValue.value)
    if (typeof res === 'string') {
      error.value = res
    } else if (res === false) {
      error.value = 'Invalid value'
    } else {
      error.value = null
    }
  } catch (e) {
    error.value = String(e ?? 'Validation error')
  }
  emit('validation', error.value)
}

const classes = computed(() => ({
  'text-area': true,
  [`text-area--${props.variation ?? 'primary'}`]: true,
  [`text-area--${props.size ?? 'medium'}`]: true,
  'text-area--full-width': !!props.fullWidth,
  'text-area--disabled': !!props.disabled,
  'text-area--error': !!error.value
}))
</script>

<template>
  <div :class="classes">
    <div class="text-area__control-wrapper">
      <textarea
        :rows="rows || 4"
        :placeholder="placeholder"
        :disabled="disabled"
        :value="localValue"
        @input="(e: any) => { localValue = e.target.value; emit('update:modelValue', localValue) }"
        @blur="runValidate"
        class="text-area__control"
      />
      <Hint v-if="error" :text="error" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.text-area {
  display: inline-flex;
  flex-direction: column;
  gap: 0.25rem;

  &__control {
    border-radius: $border-radius-medium;
    border: 1px solid $grey-300;
    padding: $padding-small $padding-medium;
    font-size: 1rem;
    transition: border-color 0.2s ease, box-shadow 0.15s ease;
    background: $foreground-light;
    color: $foreground-dark;
    resize: vertical;

    &:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba($primary-300, 0.12);
      border-color: $primary-300;
    }
  }
  &__control-wrapper {
    position: relative;
  }

  &--primary {
    .text-area__control {
      background: $foreground-light;
    }
  }

  &--secondary {
    .text-area__control {
      background: transparent;
      border: 2px solid $primary-300;
    }
  }

  &--tertiary {
    .text-area__control {
      background: $grey-100;
      border: 1px solid $grey-200;
    }
  }

  &--small {
    .text-area__control {
      padding: $padding-small;
      font-size: 0.875rem;
    }
  }

  &--medium {
    .text-area__control {
      padding: $padding-small $padding-medium;
      font-size: 1rem;
    }
  }

  &--large {
    .text-area__control {
      padding: $padding-medium $padding-large;
      font-size: 1.125rem;
    }
  }

  &--full-width {
    width: 100%;
    .text-area__control {
      width: 100%;
    }
  }

  &--disabled {
    .text-area__control {
      background: $grey-100;
      color: $grey-500;
      cursor: not-allowed;
    }
  }

  &--error {
    .text-area__control {
      border-color: $danger-300;
      box-shadow: 0 0 0 3px rgba($danger-300, 0.08);
    }
  }

  &__error {
    color: $danger-500;
    font-size: 0.875rem;
  }
}
</style>
