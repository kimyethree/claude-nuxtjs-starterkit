<script setup lang="ts">
useHead({ title: '소개 | Nuxt Starter Kit' })
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold">소개</h1>
    <p class="text-slate-600">파일 기반 라우팅 예시 페이지입니다. <code>app/pages</code> 폴더에 파일을 추가하면 라우트가 자동으로 생성됩니다.</p>
    <NuxtLink to="/" class="inline-block text-brand-600 hover:underline">← 홈으로</NuxtLink>
  </section>
</template>
