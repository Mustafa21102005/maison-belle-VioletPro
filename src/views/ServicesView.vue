<script setup lang="ts">
import ServiceCard from "@/components/ServiceCard.vue";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories, services } from "@/data/services";
</script>

<template>
  <main class="mx-auto max-w-5xl p-6">
    <h1 class="mb-6 font-heading text-4xl">Our Services</h1>

    <Tabs default-value="hair">
      <!-- h-auto and flex-wrap let the tabs use two lines on phones -->
      <TabsList class="h-auto flex-wrap">
        <!-- slug identifies the tab, name is what visitors read -->
        <TabsTrigger
          v-for="category in categories"
          :key="category.id"
          :value="category.slug"
          class="cursor-pointer"
        >
          {{ category.name }}
        </TabsTrigger>
      </TabsList>

      <TabsContent
        v-for="category in categories"
        :key="category.id"
        :value="category.slug"
      >
        <div class="grid gap-4 sm:grid-cols-2 mt-3">
          <!-- show only this category's services, fading in one after another -->
          <div
            v-for="(service, index) in services.filter(
              (item) => item.category.slug === category.slug,
            )"
            :key="service.id"
            class="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500 motion-reduce:animate-none"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <ServiceCard :service="service" />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </main>
</template>
