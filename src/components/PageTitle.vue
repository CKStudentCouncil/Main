<template>
  <!-- Inner pages open on a strip of the board: the title in chalk. In the
       admin console the same band becomes a rounded board panel inside the column (admin-layout.scss). -->
  <header class="page-title board">
    <img class="board-ghost title-ghost" :src="lines" alt="" />
    <div class="title-inner">
      <router-link v-if="back" class="title-back" :to="back.to">
        <q-icon :name="symRoundedArrowBack" />{{ back.label }}
      </router-link>
      <div class="page-title-row">
        <h1 class="title-text">{{ title }}</h1>
        <slot name="actions" />
      </div>
      <p v-if="$slots.default" class="title-lead"><slot /></p>
      <slot name="meta" />
    </div>
  </header>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';
import { symRoundedArrowBack } from '@quasar/extras/material-symbols-rounded';
import lines from 'src/assets/brand/redhouse-lines.webp';

defineProps<{ title: string; back?: { to: RouteLocationRaw; label: string } }>();
</script>

<style scoped lang="scss">
@use '../css/tokens' as *;

// Breaks out of the page container to the full width, and up under the
// transparent header by the page's top padding.
.page-title {
  overflow: hidden;
  margin: calc(-1 * var(--page-top, 0px)) calc(50% - 50vw) 36px;
  padding: calc(var(--header-h) + env(safe-area-inset-top) + 28px) 0 44px;

  @include regular {
    margin-bottom: 52px;
    padding-top: calc(var(--header-h) + 48px);
    padding-bottom: 60px;
  }
}

.title-ghost {
  right: -120px;
  top: -30px;
  width: 440px;
  opacity: 0.18;

  @include regular {
    right: max(4%, calc(50vw - 600px));
    top: -80px;
    width: 560px;
  }
}

.title-inner {
  position: relative;
  max-width: calc(#{$content-width} + 2 * var(--gutter));
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.title-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 14px;
  font-size: 15px;
  font-weight: 600;
  color: var(--chalk-2) !important;

  .q-icon {
    font-size: 18px;
  }

  @include hover {
    color: var(--chalk) !important;
  }
}

.page-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
}

.title-text {
  font-family: var(--font-chalk);
  font-size: clamp(36px, 6vw, 60px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: 0.04em;
  text-wrap: balance;
  text-shadow: 0 0 1px rgba(255, 255, 255, 0.4);
}

.title-lead {
  margin-top: 12px;
  max-width: 36em;
  font-size: 17px;
  color: var(--term-gold);
}
</style>
