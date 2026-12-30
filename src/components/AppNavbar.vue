<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { logout, user } from "@/api/auth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo.svg";

const links = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const loggingOut = ref(false); // true while waiting
const router = useRouter();

async function handleLogout() {
  loggingOut.value = true; // show the spinner
  try {
    await logout();
  } finally {
    // runs even if the request fails
    loggingOut.value = false;
    router.push("/"); // go Home
  }
}
</script>

<template>
  <header
    class="sticky top-0 z-50 flex items-center justify-between border-b bg-background px-6 py-4"
  >
    <div class="md:flex-1">
      <RouterLink to="/">
        <img :src="logo" alt="Maison Belle Beauty Lounge" class="h-12 w-auto" />
      </RouterLink>
    </div>

    <nav class="hidden gap-6 md:flex">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">
        {{ link.label }}
      </RouterLink>
    </nav>

    <div class="flex justify-end gap-2 md:flex-1">
      <div class="hidden gap-2 md:flex">
        <Button
          v-if="user"
          variant="outline"
          class="cursor-pointer"
          :disabled="loggingOut"
          @click="handleLogout"
        >
          <span
            v-if="loggingOut"
            class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          ></span>
          {{ loggingOut ? "Logging out..." : "Logout" }}
        </Button>

        <template v-else>
          <Button as-child variant="outline" class="cursor-pointer">
            <RouterLink to="/login">Login</RouterLink>
          </Button>
          <Button as-child class="cursor-pointer">
            <RouterLink to="/register">Register</RouterLink>
          </Button>
        </template>
      </div>

      <!-- phones only -->
      <Sheet>
        <SheetTrigger as-child>
          <Button variant="outline" class="cursor-pointer md:hidden">
            Menu
          </Button>
        </SheetTrigger>

        <SheetContent>
          <SheetTitle class="p-4 font-heading">Menu</SheetTitle>
          <nav class="flex flex-col gap-4 px-4">
            <SheetClose v-for="link in links" :key="link.to" as-child>
              <RouterLink :to="link.to">{{ link.label }}</RouterLink>
            </SheetClose>

            <Button
              v-if="user"
              variant="outline"
              class="cursor-pointer"
              :disabled="loggingOut"
              @click="handleLogout"
            >
              <span
                v-if="loggingOut"
                class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              ></span>
              {{ loggingOut ? "Logging out..." : "Logout" }}
            </Button>

            <template v-else>
              <SheetClose as-child>
                <Button as-child variant="outline" class="cursor-pointer">
                  <RouterLink to="/login">Login</RouterLink>
                </Button>
              </SheetClose>
              <SheetClose as-child>
                <Button as-child class="cursor-pointer">
                  <RouterLink to="/register">Register</RouterLink>
                </Button>
              </SheetClose>
            </template>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  </header>
</template>
