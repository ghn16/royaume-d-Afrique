<template>
  <button
    :class="['base-button', `base-button-${variant}`, { 'base-button-loading': loading }]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="button-spinner"></span>
    <span :class="{ 'button-content-loading': loading }">
      <slot />
    </span>
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary', // primary, secondary, outline
    validator: (value) => ['primary', 'secondary', 'outline'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<style scoped>
.base-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-md) var(--spacing-xl);
  font-family: var(--font-primary);
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition: all var(--transition-normal);
  text-decoration: none;
  white-space: nowrap;
}

.base-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Variant primary */
.base-button-primary {
  background: var(--color-sand);
  color: var(--color-dark);
}

.base-button-primary:hover:not(:disabled) {
  background: var(--color-sand-light);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

/* Variant secondary */
.base-button-secondary {
  background: var(--color-dark);
  color: white;
}

.base-button-secondary:hover:not(:disabled) {
  background: #2a2a2a;
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

/* Variant outline */
.base-button-outline {
  background: transparent;
  color: var(--color-sand);
  border: 2px solid var(--color-sand);
}

.base-button-outline:hover:not(:disabled) {
  background: var(--color-sand);
  color: var(--color-dark);
}

/* Loading state */
.button-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

.button-content-loading {
  opacity: 0.7;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
