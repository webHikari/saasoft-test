<script setup lang="ts">
    type ButtonVariation = 'primary' | 'secondary' | 'tertiary';
    type ButtonType = 'button' | 'submit' | 'reset';
    type ButtonSize = 'small' | 'medium' | 'large';
    defineProps<{
        variation: ButtonVariation, 
        type: ButtonType, onClick: () => void, 
        size?: ButtonSize, 
        fullWidth?: boolean,
        disabled?: boolean
    }>();

</script>

<template>
    <button 
        :class="{
            'button': true,
            [`button--${variation}`]: true,
            [`button--${size || 'medium'}`]: true,
            'button--full-width': fullWidth
        }"
        :type="type"
        :disabled="disabled"
        @click="onClick"
    >
        <slot />
    </button>
</template>

<style lang="scss" scoped>
    button {
        border-radius: $border-radius-full;
        border: none;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }

    .button--primary {
        background-color: $primary-300;
        color: $foreground-dark;

        &:hover {
            background-color: $primary-500;
        }
        &:disabled {
            background-color: $primary-100;
            cursor: not-allowed;
        }
    }

    .button--secondary {
        background: transparent;
        border: 2px solid $primary-300;
        color: $foreground-dark;

        &:hover {
            background-color: $primary-100;
        }
        &:disabled {
            border-color: $primary-100;
            cursor: not-allowed;
            &:hover {
                background-color: transparent;
            }
        }
    }

    .button--tertiary {
        color: $foreground-dark;
        background: $grey-100;

        &:hover {
            background-color: $grey-300;
        }
        &:disabled {
            background-color: $grey-200;
            color: $grey-500;
            cursor: not-allowed;
        }
    }

    .button--small {
        padding: $padding-small $padding-small;
        font-size: 0.875rem;
    }

    .button--medium {
        padding: $padding-small $padding-medium;
        font-size: 1rem;
    }

    .button--large {
        padding: $padding-medium $padding-large;
        font-size: 1.125rem;
    }

    .button--full-width {
        width: 100%;
    }



</style>