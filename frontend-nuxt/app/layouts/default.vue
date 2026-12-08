<template>
  <header>
    <div class="header-container">
      <NuxtLink href="/" class="header__logo">
        <NuxtImg src="/img/logo.svg" alt="Hop & Barley Logo" />
        <p class="logo-text">Hop & Barley</p>
      </NuxtLink>
      <nav class="header__nav">
        <ul>
          <li>
            <NuxtLink href="/">Products</NuxtLink>
          </li>
          <li><a href="#">Guides & Recipes</a></li>
          <li><a href="#">Community</a></li>
          <li><a href="#">Resources</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <!-- {
      isUserSignedIn
      ? <div class="header__user-actions" id="auth-user">
        <Link href="/account" class="user-icon" aria-label="My Account">
        <img src="/img/icons/User_alt.svg" alt="User Account" />
        </Link>
        <a href="/cart" class="cart-icon" aria-label="Shopping Cart">
          <img src="/img/icons/Shopping_bag.svg" alt="Shopping Cart" />
        </a>
      </div>
      : <div class="header__auth-buttons" id="auth-guest">
        <SignInButton />
        <Link href="/signup" class="button button--primary">Register</Link>
      </div>
      } -->
    </div>
  </header>
  <slot />
  <footer>
    <NuxtImg src="/img/background/image-footer.svg" alt="Hop & Barley Hops Logo" class="footer__hops-logo" />
    <nav class="footer__nav">
      <ul>
        <li><a href="#">Contact</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Community</a></li>
        <li><a href="#">Resources</a></li>
        <li><a href="#">License</a></li>
      </ul>
    </nav>
    <p class="footer__copyright">© Hop & Barley 2025. All rights reserved</p>
  </footer>
</template>