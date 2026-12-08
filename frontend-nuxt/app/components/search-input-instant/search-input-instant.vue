<script setup lang="ts">
  import useDebounce from '~/composables/use-debounce/use-debounce';

  const { name } = defineProps(['name']);

  const route = useRoute();
  const value = ref(route.query[name]);

  const saveSearchParam = useDebounce(function(newSearchValue: string) {
    const shouldBeAdded = newSearchValue !== null && newSearchValue.trim() !== "";
    const query = { ...route.query };
    if (shouldBeAdded) {
      query[name] = newSearchValue;
    } else {
      delete query[name];
    }
    navigateTo({ query });
  }, 500);

  function handleChange(evt: Event) {
    const evtTarget = evt.target as HTMLInputElement;
    const newSearchValue = evtTarget.value;
    value.value = newSearchValue;
    saveSearchParam(newSearchValue);
  }
</script>

<template>
  <div className="search-input-wrapper">
    <input
      type="text"
      placeholder="Search by name, tagline, rating or price"
      className="search-input"
      :name="name"
      :value="value"
      @change="handleChange"
    />
    <button className="search-button" aria-label="Search" disabled>
      <i className="fa-solid fa-magnifying-glass"></i>
    </button>
  </div>
</template>
