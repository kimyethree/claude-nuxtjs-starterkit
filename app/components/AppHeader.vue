<script setup lang="ts">
interface NavItem {
  label: string
  to: string
}

const navItems: NavItem[] = [
  { label: '홈', to: '/' },
  { label: '소개', to: '/about' },
]

const navLinkClass = 'text-sm font-medium text-slate-600 transition-colors hover:text-brand-600'

// 모바일 메뉴 열림 상태
const isMenuOpen = ref(false)
const route = useRoute()

// 페이지 이동 시 모바일 메뉴 닫기
watch(
  () => route.path,
  () => {
    isMenuOpen.value = false
  },
)
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="text-lg font-bold text-brand-700">Nuxt Starter</NuxtLink>

      <nav class="hidden gap-6 md:flex" aria-label="주요 메뉴">
        <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" :class="navLinkClass" active-class="text-brand-700">{{ item.label }}</NuxtLink>
      </nav>

      <button type="button" class="rounded p-2 md:hidden" :aria-expanded="isMenuOpen" aria-label="메뉴 열기" @click="isMenuOpen = !isMenuOpen">
        <span class="block h-0.5 w-5 bg-slate-900" />
        <span class="mt-1 block h-0.5 w-5 bg-slate-900" />
        <span class="mt-1 block h-0.5 w-5 bg-slate-900" />
      </button>
    </div>

    <nav v-if="isMenuOpen" class="flex flex-col gap-1 border-t border-slate-200 px-4 py-3 md:hidden" aria-label="모바일 메뉴">
      <NuxtLink v-for="item in navItems" :key="item.to" :to="item.to" :class="[navLinkClass, 'py-2']" active-class="text-brand-700">{{ item.label }}</NuxtLink>
    </nav>
  </header>
</template>
