<script setup lang="ts">
useHead({
  title: "Hop & Barley | Our products"
});

const route = useRoute();
const query = computed(() => ({ ...route.query }));

enum ProductType {
  HOP = "hop",
  MALT = "malt",
  YEAST = "yeast",
  ADJUNCT = "adjunct",
}

interface Product {
  id: string,
  image: string,
  name: string,
  price: {
    value: number,
    currency: "USD" | "EUR",
  },
  tagline: string,
  type: ProductType,
  rating: number,
}

enum SearchParam {
  PRODUCT_TYPE = "product-type[]",
  SEARCH = "search",
  SORT = "sort",
}

const ProductTypeName: readonly [ProductType, string][] = Object.freeze([
  [ProductType.HOP, "Hops"],
  [ProductType.MALT, "Malts"],
  [ProductType.YEAST, "Yeasts"],
  [ProductType.ADJUNCT, "Adjunct"],
]);

enum SortDirection {
  NEW = "new",
  PRICE_ASC = "price.asc",
  PRICE_DESC = "price.desc",
  RATING = "rating",
}

const SortDirectionName: readonly [SortDirection, string][] = Object.freeze([
  [SortDirection.NEW, "New"],
  [SortDirection.PRICE_ASC, "Price ascending"],
  [SortDirection.PRICE_DESC, "Price descending"],
  [SortDirection.RATING, "Rating"],
]);

const DEFAULT_SORT_DIRECTION = SortDirection.NEW;

const { data: products, error, pending } = await useFetch<Product[]>("/api/products", {
  query,
  watch: [query],
});

</script>

<template>
  <main>
    <section class="hero-banner">
      <NuxtImg src="/img/background/hopfen-fields.jpg" alt="Beautiful hops on a dark background"
        class="hero-banner__image" />
      <div class="hero-banner__overlay"></div>
    </section>

    <div class="container main-content-grid">
      <aside class="sidebar filter-menu">
        <div class="sidebar__section">
          <h3 class="section-title">Product Type</h3>
          <div class="checkbox-group">
            <CheckboxFilter v-for="([k, v]) in ProductTypeName" :name="SearchParam.PRODUCT_TYPE" :label="v" :value="k"
              :key="`filter-product-type-${k}`" />
          </div>
        </div>
      </aside>

      <section class="products-area product-grid-section">
        <div class="search-sort-bar">
          <SearchInputInstant :name="SearchParam.SEARCH" />
          <div class="sort-options">
            <SortButton v-for="([k, v]) in SortDirectionName" :key="`sort-direction-control-${k}`"
              :name="SearchParam.SORT" :isDefault="k === DEFAULT_SORT_DIRECTION" :value="k" :label="v" />
          </div>
        </div>

        <div v-if="pending">
          <p style="color: darkgray; text-align: center; max-width: 25em; margin: 5em auto;">Loading&hellip;</p>
        </div>
        <div v-else-if="error !== undefined">
          <p style="color: darkgray; text-align: center; max-width: 25em; margin: 0 auto;">Some error occured while loading the page. Please, check your internet connection and try reloading the page.</p>
        </div>
        <div v-else-if="products === undefined || products.length === 0">
          <p style="color: darkgray; text-align: center; max-width: 25em; margin: 0 auto;">There are no products
            satisfying your request. Try to ease up your request by selecting less demading filters.</p>
        </div>
        <div v-else class="product-grid">
          <NuxtLink v-for="p in products" :to="`/products/${p.id}`" :key="`product-link-${p.id}`" class="product-card-link">
            <div class="product-card">
              <NuxtImg :src="p.image" :alt="p.name" class="product-card__image" />
              <div class="product-card__info">
                <h4 class="product-card__name">{{ p.name }}</h4>
                <p class="product-card__price">{{
                  new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: p.price.currency,
                  }).format(p.price.value)
                }}</p>
                <p class="product-card__description">{{ p.tagline }}</p>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>
    </div>
  </main>
</template>