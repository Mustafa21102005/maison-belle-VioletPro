<script setup lang="ts">
import { RouterView } from "vue-router";
import AppFooter from "@/components/AppFooter.vue";
import AppNavbar from "@/components/AppNavbar.vue";
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <AppNavbar />

    <div class="flex-1">
      <RouterView />
    </div>

    <AppFooter />
  </div>
</template>
