<script setup lang="ts">
import { contact } from "@/data/contact";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="space-y-1 border-t bg-muted px-6 py-8 text-center text-sm">
    <p class="font-heading text-xl">Maison Belle</p>
    <p>{{ contact.address }}</p>
    <p>{{ contact.hours }}</p>
    <p class="text-muted-foreground">© {{ year }} Maison Belle Beauty Lounge</p>
  </footer>
</template>
