<template>
  <div class="rich">
    <template v-for="(block, i) in blocks" :key="i">
      <h2 v-if="block.t === 'h'">{{ block.v }}</h2>
      <ul v-else-if="block.t === 'ul'">
        <li v-for="(item, j) in block.items" :key="j">
          <template v-for="(part, k) in item" :key="k">
            <a v-if="part.t === 'link'" :href="part.href" target="_blank" rel="noopener noreferrer">{{ part.v }}</a>
            <template v-else>{{ part.v }}</template>
          </template>
        </li>
      </ul>
      <p v-else>
        <template v-for="(line, j) in block.lines" :key="j">
          <br v-if="j > 0" />
          <template v-for="(part, k) in line" :key="k">
            <a v-if="part.t === 'link'" :href="part.href" target="_blank" rel="noopener noreferrer">{{ part.v }}</a>
            <template v-else>{{ part.v }}</template>
          </template>
        </template>
      </p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { parseBody } from 'src/utils/richText';

const props = defineProps<{ body: string }>();
const blocks = computed(() => parseBody(props.body));
</script>

<style scoped lang="scss" src="../css/components/rich-text.scss"></style>
