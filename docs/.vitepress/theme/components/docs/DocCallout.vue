<template>
  <aside :class="['ll-callout', `is-${type}`]" role="note">
    <div class="ll-callout-icon">
      <DocIcon :name="iconName" :size="17" />
    </div>
    <div class="ll-callout-content">
      <div v-if="title" class="ll-callout-title">{{ title }}</div>
      <div class="ll-callout-body">
        <slot />
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DocIcon from './DocIcon.vue'

const props = withDefaults(
  defineProps<{
    type?: 'note' | 'tip' | 'warning' | 'danger'
    title?: string
  }>(),
  {
    type: 'note',
  },
)

const iconName = computed(() => {
  if (props.type === 'warning' || props.type === 'danger') return 'alert'
  if (props.type === 'tip') return 'zap'
  return 'info'
})
</script>
