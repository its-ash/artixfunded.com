<script setup lang="ts">
defineProps<{ dark?: boolean }>()
</script>

<template>
  <span class="logo" :class="{ dark }">
    <img
      src="https://artixcapital.com/assets/logo.svg"
      width="1120"
      height="394"
      alt="Artix Prop"
      decoding="async"
      class="mark"
    />
    <span class="tag" aria-hidden="true">PROP</span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
}
.logo.dark {
  color: #fff;
}
.mark {
  height: 30px;
  width: auto;
  aspect-ratio: 1120 / 394;
}
.tag {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.16em;
  line-height: 1;
  padding: 4px 7px;
  border-radius: 6px;
  color: var(--on-neon);
  background: var(--neon);
}
</style>
