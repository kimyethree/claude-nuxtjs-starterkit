<script setup lang="ts">
const { count, increment, decrement, reset } = useCounter()

// 서버 API 호출 예시
const { data: health } = await useFetch('/api/health')

const stacks: string[] = ['Nuxt 4', 'TypeScript', 'Tailwind CSS 4', 'ESLint', 'Prettier']
</script>

<template>
  <section class="space-y-10">
    <div class="space-y-4 text-center">
      <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">Nuxt 4 <span class="text-brand-600">Starter Kit</span></h1>
      <p class="text-slate-600">웹 개발을 빠르게 시작할 수 있는 스타터 킷입니다.</p>
      <ul class="flex flex-wrap justify-center gap-2">
        <li v-for="stack in stacks" :key="stack" class="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">{{ stack }}</li>
      </ul>
    </div>

    <div class="mx-auto max-w-sm space-y-4 rounded-xl border border-slate-200 p-6 text-center">
      <h2 class="font-semibold">카운터 예시 (useCounter)</h2>
      <p class="text-4xl font-bold">{{ count }}</p>
      <div class="flex justify-center gap-2">
        <BaseButton variant="outline" @click="decrement">-1</BaseButton>
        <BaseButton @click="increment">+1</BaseButton>
        <BaseButton variant="outline" @click="reset">초기화</BaseButton>
      </div>
    </div>

    <p class="text-center text-sm text-slate-500">
      API 상태: <code>{{ health?.status ?? '확인 중' }}</code>
    </p>
  </section>
</template>
