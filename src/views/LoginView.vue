<script setup lang="ts">
import { ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { login } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eye, EyeOff } from "@lucide/vue";

const showPassword = ref(false); // false = hidden as dots

const email = ref("");
const password = ref("");
const remember = ref(false);
const error = ref(""); // message to show
const busy = ref(false); // true while waiting
const router = useRouter();

async function submit() {
  busy.value = true;
  error.value = ""; // clear the old message
  try {
    await login(email.value, password.value, remember.value);
    router.push("/"); // go Home
  } catch (e) {
    error.value = (e as Error).message;
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <main class="flex min-h-[75vh] items-center justify-center px-6 py-12">
    <Card
      class="w-full max-w-sm bg-white py-8 shadow-sm animate-in fade-in duration-500 motion-reduce:animate-none"
    >
      <CardHeader class="justify-items-center text-center">
        <div class="mb-3 h-0.5 w-12 bg-gold"></div>
        <CardTitle class="font-heading text-3xl">Welcome back</CardTitle>
        <CardDescription>Log in to your account</CardDescription>
      </CardHeader>

      <CardContent>
        <form class="space-y-4" @submit.prevent="submit">
          <div class="space-y-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              v-model="email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              class="h-11"
              required
            />
          </div>

          <div class="space-y-2">
            <Label for="password">Password</Label>
            <div class="relative">
              <Input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                class="h-11 pr-11"
                required
              />
              <button
                type="button"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                class="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                @click="showPassword = !showPassword"
              >
                <component :is="showPassword ? EyeOff : Eye" class="size-4" />
              </button>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <Checkbox id="remember" v-model="remember" class="cursor-pointer" />
            <Label for="remember" class="cursor-pointer">Remember me</Label>
          </div>

          <p
            v-if="error"
            role="alert"
            class="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
          >
            {{ error }}
          </p>

          <Button
            type="submit"
            :disabled="busy"
            class="h-11 w-full cursor-pointer"
          >
            <span
              v-if="busy"
              class="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
            ></span>
            {{ busy ? "Logging in..." : "Login" }}
          </Button>
        </form>

        <p class="mt-6 text-center text-sm">
          No account?
          <RouterLink to="/register" class="font-semibold underline">
            Register
          </RouterLink>
        </p>
      </CardContent>
    </Card>
  </main>
</template>
