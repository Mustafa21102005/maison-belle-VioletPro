<script setup lang="ts">
import { RouterLink } from "vue-router";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo.svg";

// One list, used by both menus
const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "About", to: "/about" },
];
</script>

<template>
  <header class="flex items-center justify-between border-b px-6 py-4">
    <RouterLink to="/">
      <img :src="logo" alt="Maison Belle Beauty Lounge" class="h-12 w-auto" />
    </RouterLink>

    <nav class="hidden gap-6 md:flex">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        {{ link.label }}
      </RouterLink>
    </nav>

    <Sheet>
      <SheetTrigger as-child>
        <Button variant="outline" class="md:hidden">Menu</Button>
      </SheetTrigger>

      <SheetContent>
        <SheetTitle class="p-4 font-heading">Menu</SheetTitle>
        <nav class="flex flex-col gap-4 px-4">
          <SheetClose v-for="link in links" :key="link.to" as-child>
            <RouterLink :to="link.to">{{ link.label }}</RouterLink>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  </header>
</template>
