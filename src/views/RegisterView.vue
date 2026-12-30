<script setup lang="ts">
import { reactive, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { register } from "@/api/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "@lucide/vue"; // open eye and crossed-out eye

const showConfirm = ref(false); // second switch, for the confirm box

const form = reactive({
  name: "",
  email: "",
  phone: "",
  password: "",
  password_confirmation: "",
});
const showPassword = ref(false); // false = hidden as dots
const error = ref(""); // message to show
const busy = ref(false); // true while waiting
const router = useRouter();

async function submit() {
  busy.value = true;
  error.value = ""; // clear the old message
  try {
    await register(form);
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
        <CardTitle class="font-heading text-3xl">Create account</CardTitle>
        <CardDescription>Join Maison Belle</CardDescription>
      </CardHeader>

      <CardContent>
        <form class="space-y-4" @submit.prevent="submit">
          <div class="space-y-2">
            <Label for="name">Name</Label>
            <Input
              id="name"
              v-model="form.name"
              autocomplete="name"
              class="h-11"
              required
            />
          </div>

          <div class="space-y-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              class="h-11"
              required
            />
          </div>

          <div class="space-y-2">
            <Label for="phone">Phone (optional)</Label>
            <Input
              id="phone"
              v-model="form.phone"
              type="tel"
              autocomplete="tel"
              class="h-11"
            />
          </div>

          <div class="space-y-2">
            <Label for="password">Password</Label>

            <!-- only the input and the eye are inside this wrapper -->
            <div class="relative">
              <Input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                minlength="8"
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

            <p class="text-xs text-muted-foreground">At least 8 characters.</p>
          </div>

          <div class="space-y-2">
            <Label for="confirm">Confirm password</Label>

            <div class="relative">
              <Input
                id="confirm"
                v-model="form.password_confirmation"
                :type="showConfirm ? 'text' : 'password'"
                autocomplete="new-password"
                class="h-11 pr-11"
                required
              />
              <button
                type="button"
                :aria-label="showConfirm ? 'Hide password' : 'Show password'"
                class="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                @click="showConfirm = !showConfirm"
              >
                <component :is="showConfirm ? EyeOff : Eye" class="size-4" />
              </button>
            </div>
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
            {{ busy ? "Creating account..." : "Create account" }}
          </Button>
        </form>

        <p class="mt-6 text-center text-sm">
          Have an account?
          <RouterLink to="/login" class="font-semibold underline">
            Login
          </RouterLink>
        </p>
      </CardContent>
    </Card>
  </main>
</template>
