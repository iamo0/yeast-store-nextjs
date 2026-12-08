<script lang="ts" setup>
  const { name } = defineProps(['label', 'name', 'value'])

  const route = useRoute();
  const searchValue = computed(() => {
    const val = route.query[name];

    if (val === undefined) {
      return [];
    }

    return val instanceof Array
      ? val
      : [val];
  });

  function handleChange(evt: Event) {
    if (evt.target === null) {
      return;
    }

    const evtTarget = evt.target as HTMLInputElement;
    const query = { ...route.query };

    if (evtTarget.checked) {
      query[name] = [...searchValue.value, evtTarget.value];
    } else {
      query[name] = searchValue.value.filter((it) => it !== evtTarget.value);
    }

    navigateTo({ query });
  }
</script>

<template>
  <label class="checkbox-container">
    {{ label }}
    <!-- TODO: replace fontAwesome checkmark for a correct one -->
    <input
      type="checkbox"
      :checked="searchValue.includes(value)"
      :name="name"
      :value="value"
      @change="handleChange"
    />
    <span class="checkmark"></span>
  </label>
</template>
