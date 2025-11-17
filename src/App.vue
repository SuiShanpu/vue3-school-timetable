<script setup></script>

<template>
  <a-config-provider 
    :theme="{
      token: {
        colorPrimary: '#00953d',
        colorPrimaryBg: '#a8d8b988',
        colorPrimaryBgHover: '#a8d8b9',
      },
    }"
  >
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </a-config-provider>
</template>

<style scoped></style>
