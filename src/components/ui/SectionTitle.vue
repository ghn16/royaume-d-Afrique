<template>
  <div class="section-title-wrapper" :class="{ 'section-title-center': centered }">
    <component :is="tag" class="section-title" :class="`section-title-${variant}`">
      <slot />
    </component>
    <div v-if="showUnderline" class="title-underline" :class="`underline-${variant}`"></div>
    <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  tag: {
    type: String,
    default: 'h2',
    validator: (value) => ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(value)
  },
  variant: {
    type: String,
    default: 'dark', // dark, light, sand
    validator: (value) => ['dark', 'light', 'sand'].includes(value)
  },
  centered: {
    type: Boolean,
    default: true
  },
  showUnderline: {
    type: Boolean,
    default: true
  },
  subtitle: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.section-title-wrapper {
  margin-bottom: var(--spacing-xl);
}

.section-title-center {
  text-align: center;
}

.section-title {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--spacing-md);
}

.section-title-dark {
  color: var(--color-dark);
}

.section-title-light {
  color: white;
}

.section-title-sand {
  color: var(--color-sand);
}

.title-underline {
  width: 120px;
  height: 4px;
  border-radius: 2px;
  margin: var(--spacing-md) 0;
}

.section-title-center .title-underline {
  margin-left: auto;
  margin-right: auto;
}

.underline-dark {
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-dark),
    transparent
  );
}

.underline-light {
  background: linear-gradient(
    90deg,
    transparent,
    white,
    transparent
  );
}

.underline-sand {
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-sand),
    transparent
  );
}

.section-subtitle {
  font-size: 1.125rem;
  line-height: 1.6;
  opacity: 0.8;
  margin-top: var(--spacing-sm);
}

.section-title-dark + .title-underline + .section-subtitle {
  color: var(--color-dark);
}

.section-title-light + .title-underline + .section-subtitle {
  color: white;
}

.section-title-sand + .title-underline + .section-subtitle {
  color: var(--color-sand-light);
}
</style>
