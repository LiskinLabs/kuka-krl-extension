<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href ? resolveHref(href) : undefined"
    class="ll-doc-card"
  >
    <div class="ll-doc-card-head">
      <span class="ll-doc-card-icon">
        <DocIcon :name="icon" :size="18" />
      </span>
      <span v-if="badge" :class="['ll-badge', badgeTone]">{{ badge }}</span>
    </div>
    <h3 class="ll-doc-card-title">{{ title }}</h3>
    <p v-if="description" class="ll-doc-card-desc">{{ description }}</p>
    <div v-if="$slots.default" class="ll-doc-card-body">
      <slot />
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import DocIcon from './DocIcon.vue'

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    href?: string
    icon?: string
    badge?: string
  }>(),
  {
    icon: 'book',
  },
)

const badgeTone = computed(() => {
  const b = (props.badge || '').toUpperCase()
  if (b.includes('PRO')) return 'is-pro'
  if (b.includes('NEW')) return 'is-new'
  if (b.includes('FREE')) return 'is-free'
  return 'is-neutral'
})

function resolveHref(target: string) {
  if (/^https?:\/\//.test(target)) return target
  return withBase(target)
}
</script>
