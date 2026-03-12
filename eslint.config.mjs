import { createConfigForNuxt } from '@nuxt/eslint-config';

export default createConfigForNuxt({
  features: {
    typescript: false,
    stylistic: true,
    tooling: true,
  },
}).append({
  languageOptions: {
    globals: {
      defineNuxtPlugin: 'readonly',
      useHead: 'readonly',
      useSEO: 'readonly',
      useSeoMeta: 'readonly',
      definePageMeta: 'readonly',
      useNuxtApp: 'readonly',
      navigateTo: 'readonly',
      breadcrumbs: 'readonly',
      useRuntimeConfig: 'readonly',
      defineEventHandler: 'readonly',
      createError: 'readonly',
      defineNuxtRouteMiddleware: 'readonly',
      abortNavigation: 'readonly',
      toast: 'readonly',
      useGlobalModal: 'readonly',
    },
  },
  rules: {
    '@stylistic/no-tabs': 'off',
    'no-unused-vars': 'warn',
    '@stylistic/no-mixed-spaces-and-tabs': 'off',
    '@stylistic/semi': ['error', 'always'],
  },
});
