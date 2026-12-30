<script setup lang="ts">
import { RouterLink } from "vue-router";
import ServiceCard from "@/components/ServiceCard.vue";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { whatsappLink } from "@/data/contact";
import { packages } from "@/data/packages";
import { computed, onMounted, ref } from "vue";
import { getServices } from "@/api/services";
import type { Service } from "@/types/service";

// a list of short texts taken from the brief
const advantages = [
  "Personalized consultations before selected treatments",
  "A trained team focused on professional service",
  "Carefully selected beauty and skincare products",
  "Clean treatment stations and attention to hygiene",
  "A broad range of services in one place",
  "Appointment-based scheduling to reduce waiting",
];

const services = ref<Service[]>([]); // empty until the API answers

// computed recalculates by itself when services changes
const featured = computed(
  () =>
    ["hair", "nails", "skincare"] // one service from each of these
      .map((slug) => services.value.find((s) => s.category.slug === slug))
      .filter((s): s is Service => !!s), // drop any that weren't found
);

onMounted(async () => {
  try {
    services.value = await getServices();
  } catch {
    services.value = []; // on failure, show no cards
  }
});
</script>

<template>
  <main>
    <!-- Hero: the first thing visitors see. py-24 adds space above and below -->
    <section
      class="animate-in fade-in slide-in-from-bottom-4 bg-muted px-6 py-24 text-center duration-700 motion-reduce:animate-none"
    >
      <h1 class="font-heading text-5xl md:text-6xl">
        Maison Belle Beauty Lounge
      </h1>
      <!-- max-w-xl keeps the line short, mx-auto centers it -->
      <p class="mx-auto mt-4 max-w-xl text-muted-foreground">
        Hair, nails, skincare and makeup in Hamra, Beirut, with care that's
        personal to you.
      </p>

      <!-- flex-wrap lets the buttons drop to a new line on small screens -->
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <!-- as-child turns the link inside into the button -->
        <Button as-child size="lg" class="cursor-pointer">
          <!-- target="_blank" opens a new tab; rel protects your page -->
          <a :href="whatsappLink" target="_blank" rel="noopener noreferrer"
            >Book on WhatsApp</a
          >
        </Button>
        <Button as-child size="lg" variant="outline" class="cursor-pointer">
          <RouterLink to="/services">View services</RouterLink>
        </Button>
      </div>
    </section>

    <!-- Featured services: 1 column on phones, 3 on wider screens -->
    <section class="mx-auto max-w-5xl px-6 py-16">
      <h2 class="mb-6 font-heading text-3xl">Featured Services</h2>
      <div class="grid gap-4 md:grid-cols-3">
        <ServiceCard
          v-for="service in featured"
          :key="service.id"
          :service="service"
        />
      </div>
    </section>

    <section class="mx-auto max-w-5xl px-6 pb-16">
      <h2 class="mb-6 font-heading text-3xl">Why Choose Us</h2>

      <!-- 1 column on phones, 2 on small screens, 3 on wider ones -->
      <ul class="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <li
          v-for="advantage in advantages"
          :key="advantage"
          class="rounded-lg border border-gold p-4"
        >
          {{ advantage }}
        </li>
      </ul>
    </section>

    <!-- Packages: 2 columns from small screens up -->
    <section class="mx-auto max-w-5xl px-6 pb-16">
      <h2 class="mb-6 font-heading text-3xl">Packages</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <Card
          v-for="item in packages"
          :key="item.name"
          class="transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <CardHeader>
            <CardTitle class="font-heading text-xl">{{ item.name }}</CardTitle>
            <CardDescription>{{ item.includes }}</CardDescription>
          </CardHeader>
          <CardContent class="font-semibold">{{ item.price }}</CardContent>
        </Card>
      </div>
    </section>
  </main>
</template>
