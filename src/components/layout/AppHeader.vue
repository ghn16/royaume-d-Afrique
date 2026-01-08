<template>
  <header
    class="app-header"
    :class="{
      'header-scrolled': isScrolled,
      'header-menu-open': isMobileMenuOpen
    }"
  >
    <div class="header-container container">
      <!-- Logo avec SVG -->
      <router-link to="/" class="header-logo" @click="closeMobileMenu">
        <svg class="logo-svg" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="30" r="28" stroke="currentColor" stroke-width="1" fill="none" opacity="0.3"/>
          <circle cx="30" cy="30" r="25" stroke="currentColor" stroke-width="0.5" fill="none" opacity="0.2"/>

          <path d="M15,30 L10,27 L10,33 Z" fill="currentColor" opacity="0.2"/>
          <path d="M45,30 L50,27 L50,33 Z" fill="currentColor" opacity="0.2"/>

          <g class="monogram">
            <path d="M20,18 L20,42 M20,18 L28,18 Q30,18 30,21 Q30,24 28,25.5 L20,28 M27,28 L32,42"
                  stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

            <path d="M35,42 L40,18 L45,42 M37,33 L43,33"
                  stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          </g>

          <circle cx="8" cy="30" r="1.5" fill="currentColor"/>
          <circle cx="52" cy="30" r="1.5" fill="currentColor"/>
        </svg>

        <span class="logo-text">
          <span class="logo-main">Royaumes d'Afrique</span>
          <span class="logo-sub">Histoire Précoloniale</span>
        </span>
      </router-link>

      <!-- Navigation Desktop -->
      <nav class="header-nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ 'nav-link-active': isActive(item.path) }"
        >
          <span class="nav-text">{{ item.label }}</span>
        </router-link>
      </nav>

      <!-- Bouton menu mobile -->
      <button
        class="mobile-menu-toggle"
        @click="toggleMobileMenu"
        aria-label="Menu"
      >
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>

    <!-- Menu Mobile -->
    <div class="mobile-menu" :class="{ 'mobile-menu-open': isMobileMenuOpen }">
      <nav class="mobile-nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="mobile-nav-link"
          @click="closeMobileMenu"
        >
          <span class="nav-text">{{ item.label }}</span>
        </router-link>
      </nav>
    </div>

    <!-- Overlay -->
    <div
      v-if="isMobileMenuOpen"
      class="mobile-overlay"
      @click="closeMobileMenu"
    ></div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { path: '/', label: 'Accueil' },
  { path: '/about', label: 'À propos' },
  { path: '/timeline', label: 'Chronologie' },
  { path: '/map', label: 'Carte' }
]

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-fixed);
  background: rgba(14, 14, 14, 0.7);
  backdrop-filter: blur(20px);
  border-bottom: var(--border-width-thin) solid transparent;
  transition: all var(--transition-normal);
}

.header-scrolled {
  background: rgba(14, 14, 14, 0.95);
  border-bottom-color: var(--border-color);
  box-shadow: var(--shadow-md);
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-height);
  padding: 0 var(--spacing-lg);
}

/* Logo */
.header-logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  text-decoration: none;
  transition: opacity var(--transition-normal);
}

.header-logo:hover {
  opacity: 0.8;
}

.logo-svg {
  width: 50px;
  height: 50px;
  color: var(--color-gold);
  flex-shrink: 0;
}

.monogram {
  animation: subtleGlow 4s ease-in-out infinite;
}

@keyframes subtleGlow {
  0%, 100% {
    filter: drop-shadow(0 0 4px rgba(201, 162, 77, 0.3));
  }
  50% {
    filter: drop-shadow(0 0 8px rgba(201, 162, 77, 0.5));
  }
}

.logo-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.logo-main {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--color-light);
  line-height: 1;
  letter-spacing: var(--letter-spacing-wide);
}

.logo-sub {
  font-family: var(--font-body);
  font-size: var(--font-size-xs);
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wider);
  font-weight: 500;
}

/* Navigation */
.header-nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.nav-link {
  position: relative;
  padding: var(--spacing-sm) var(--spacing-md);
  color: rgba(245, 244, 239, 0.7);
  text-decoration: none;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: var(--font-size-sm);
  letter-spacing: var(--letter-spacing-wide);
  text-transform: uppercase;
  transition: color var(--transition-normal);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%) scaleX(0);
  width: 60%;
  height: 1px;
  background: var(--color-gold);
  transition: transform var(--transition-normal);
}

.nav-link:hover {
  color: var(--color-light);
}

.nav-link:hover::after {
  transform: translateX(-50%) scaleX(1);
}

.nav-link-active {
  color: var(--color-gold);
}

.nav-link-active::after {
  transform: translateX(-50%) scaleX(1);
}

/* Menu Mobile */
.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 28px;
  height: 22px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}

.hamburger-line {
  width: 100%;
  height: 2px;
  background: var(--color-gold);
  border-radius: 2px;
  transition: all var(--transition-normal);
}

.header-menu-open .hamburger-line:nth-child(1) {
  transform: rotate(45deg) translateY(9px);
}

.header-menu-open .hamburger-line:nth-child(2) {
  opacity: 0;
}

.header-menu-open .hamburger-line:nth-child(3) {
  transform: rotate(-45deg) translateY(-9px);
}

.mobile-menu {
  position: fixed;
  top: var(--header-height);
  right: -100%;
  width: 320px;
  height: calc(100vh - var(--header-height));
  background: rgba(14, 14, 14, 0.98);
  backdrop-filter: blur(20px);
  border-left: var(--border-width-thin) solid var(--border-color);
  transition: right var(--transition-slow);
  overflow-y: auto;
}

.mobile-menu-open {
  right: 0;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  padding: var(--spacing-xl) var(--spacing-lg);
  gap: var(--spacing-sm);
}

.mobile-nav-link {
  padding: var(--spacing-md);
  color: rgba(245, 244, 239, 0.7);
  text-decoration: none;
  font-family: var(--font-body);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: var(--letter-spacing-wide);
  border-bottom: var(--border-width-thin) solid rgba(201, 162, 77, 0.1);
  transition: all var(--transition-normal);
}

.mobile-nav-link:hover {
  color: var(--color-gold);
  padding-left: var(--spacing-lg);
  border-color: var(--border-color);
}

.mobile-overlay {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  z-index: calc(var(--z-fixed) - 1);
  animation: fadeIn var(--transition-normal);
}

/* Responsive */
@media (max-width: 768px) {
  .header-nav {
    display: none;
  }

  .mobile-menu-toggle {
    display: flex;
  }

  .logo-text {
    display: none;
  }

  .header-container {
    padding: 0 var(--spacing-md);
  }

  .mobile-menu {
    width: 100%;
  }
}
</style>
