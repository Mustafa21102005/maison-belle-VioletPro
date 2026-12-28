<script setup lang="ts">
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service } from "@/types/service";

defineProps<{ service: Service }>(); // the card receives one service from its parent
</script>

<template>
  <Card
    class="h-full transition duration-300 hover:-translate-y-1 hover:shadow-lg"
  >
    <CardHeader>
      <CardTitle class="font-heading text-xl">{{ service.name }}</CardTitle>
      <CardDescription>{{ service.description }}</CardDescription>
    </CardHeader>

    <CardFooter class="mt-auto font-semibold">
      <span v-if="service.is_from_price" class="mr-1">From</span>
      ${{ service.price }}
    </CardFooter>
  </Card>
</template>
