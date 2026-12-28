<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { team } from "@/data/team";
</script>

<template>
  <main>
    <!-- header band with our story -->
    <section
      class="animate-in fade-in bg-muted px-6 py-16 text-center duration-700 motion-reduce:animate-none"
    >
      <h1 class="font-heading text-5xl">About Us</h1>
      <p class="mx-auto mt-4 max-w-2xl text-muted-foreground">
        Maison Belle is a beauty center in Beirut offering hair, nail, skincare
        and makeup services, with personal consultations and quality products.
      </p>
    </section>

    <div class="mx-auto max-w-5xl space-y-12 px-6 py-12">
      <!-- mission and vision side by side from medium screens -->
      <section class="grid gap-4 md:grid-cols-2">
        <div class="rounded-lg border border-gold p-6">
          <h2 class="mb-2 font-heading text-3xl">Mission</h2>
          <p>
            To deliver reliable, high-quality beauty services through skilled
            professionals, carefully selected products and attentive client
            care.
          </p>
        </div>
        <div class="rounded-lg border border-gold p-6">
          <h2 class="mb-2 font-heading text-3xl">Vision</h2>
          <p>
            To become a trusted beauty destination known for consistent service,
            modern techniques and meaningful client relationships.
          </p>
        </div>
      </section>

      <section>
        <h2 class="mb-6 font-heading text-3xl">Our Team</h2>
        <!-- 1, then 2, then 3 columns as the screen gets wider -->
        <div class="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <!-- one card for each person -->
          <Card
            v-for="person in team"
            :key="person.name"
            class="transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle class="font-heading text-2xl">{{
                person.name
              }}</CardTitle>
              <CardDescription>{{ person.role }}</CardDescription>
            </CardHeader>
            <CardContent>{{ person.about }}</CardContent>
          </Card>
        </div>
      </section>
    </div>
  </main>
</template>
