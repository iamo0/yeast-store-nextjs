<script setup lang="ts">
useHead({
  title: "Hop & Barley | Our products"
});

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

const { data: products, status, error } = useFetch<Product[]>("/json/cart.json");
</script>

<template>
  <main>
    <section className="hero-banner">
      <NuxtImg src="/img/background/hopfen-fields.jpg" alt="Beautiful hops on a dark background"
        className="hero-banner__image" />
      <div className="hero-banner__overlay"></div>
    </section>

    <div className="container main-content-grid">
      <aside className="sidebar filter-menu">
        <div className="sidebar__section">
          <h3 className="section-title">Product Type</h3>
          <div className="checkbox-group">
            <CheckboxFilter
              v-for="([k, v]) in ProductTypeName"
              :name="SearchParam.PRODUCT_TYPE"
              :label="v"
              :value="k"
              :key="`filter-product-type-${k}`"
            />
          </div>
        </div>
      </aside>

      <section className="products-area product-grid-section">
        <div className="search-sort-bar">
          <!-- <SearchInputInstant name={SearchParam.SEARCH} /> -->
          <div className="sort-options">
            <SortButton v-for="([k, v]) in SortDirectionName"
              :key="`sort-direction-control-${k}`""
              :name="SearchParam.SORT"
              :isDefault="k===DEFAULT_SORT_DIRECTION"
              :value="k"
              :label="v"
            />
          </div>
        </div>

        <div className="product-grid">
          <!-- {
          filteredProducts.length === 0
          ? <div className="flex items-center justify-center flex-1 mt-20 mw-full">
            <p className="text-center text-gray-500">There are no products satisfying your request. Try to ease up your
              request by selecting less demading filters.</p>
          </div>
          : filteredProducts.map((p) =>
          <Link key={p.id} href={`/products/${p.id}`} className="product-card-link">
          <div className="product-card">
            <img src={p.image} alt={p.name} className="product-card__image" />
            <div className="product-card__info">
              <h4 className="product-card__name">{p.name}</h4>
              <p className="product-card__price">{new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: p.price.currency,
                }).format(p.price.value)}</p>
              <p className="product-card__description">{p.tagline}</p>
            </div>
          </div>
          </Link>)
          } -->
        </div>
      </section>
    </div>
  </main>
</template>