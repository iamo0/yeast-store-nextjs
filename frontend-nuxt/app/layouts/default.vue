<template>
  <header>
    <div className="header-container">
      <NuxtLink href="/" className="header__logo">
        <NuxtImg src="/img/logo.svg" alt="Hop & Barley Logo" />
        <p className="logo-text">Hop & Barley</p>
      </NuxtLink>
      <nav className="header__nav">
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
      ? <div className="header__user-actions" id="auth-user">
        <Link href="/account" className="user-icon" aria-label="My Account">
        <img src="/img/icons/User_alt.svg" alt="User Account" />
        </Link>
        <a href="/cart" className="cart-icon" aria-label="Shopping Cart">
          <img src="/img/icons/Shopping_bag.svg" alt="Shopping Cart" />
        </a>
      </div>
      : <div className="header__auth-buttons" id="auth-guest">
        <SignInButton />
        <Link href="/signup" className="button button--primary">Register</Link>
      </div>
      } -->
    </div>
  </header>
  <slot />
  <footer>
    <NuxtImg src="/img/background/image-footer.svg" alt="Hop & Barley Hops Logo" className="footer__hops-logo" />
    <nav className="footer__nav">
      <ul>
        <li><a href="#">Contact</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Community</a></li>
        <li><a href="#">Resources</a></li>
        <li><a href="#">License</a></li>
      </ul>
    </nav>
    <p className="footer__copyright">© Hop & Barley 2025. All rights reserved</p>
  </footer>
</template>