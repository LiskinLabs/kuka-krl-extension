<template>
  <div :class="['ll-card-group', `cols-${cols}`]">
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    cols?: 2 | 3
  }>(),
  {
    cols: 2,
  },
)
</script>
