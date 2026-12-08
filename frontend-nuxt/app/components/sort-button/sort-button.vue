<script setup lang="ts">
  const { name, value, isDefault } = defineProps(['label', 'name', 'value', 'isDefault']);

  const route = useRoute();
  const searchValue = computed(() => route.query[name]);
  const isActive = computed(() => (
    searchValue.value === value ||
    isDefault && searchValue.value === undefined
  ));

  function handleClick() {
    const query = { ...route.query };
    if (isDefault) {
      delete query[name];
    } else {
      query[name] = value;
    }
    navigateTo({ query });
  }
</script>

<template>
  <button
    :class="`sort-button ${isActive ? `active-sort` : ``}`"
    @click="handleClick"
  >{{ label }}</button>
</template>
