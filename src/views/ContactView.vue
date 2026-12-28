<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { contact, whatsappLink } from "@/data/contact";
import { faqs } from "@/data/faqs";

const methods = [
  {
    title: "Phone",
    text: contact.phone,
    href: `tel:${contact.phone.replaceAll(" ", "")}`,
  },
  { title: "Email", text: contact.email, href: `mailto:${contact.email}` },
  {
    title: "Instagram",
    text: contact.instagram,
    href: `https://instagram.com/${contact.instagram.replace("@", "")}`,
  },
];
</script>

<template>
  <main>
    <!-- Header band: beige background, centered, fades in -->
    <section
      class="animate-in fade-in bg-muted px-6 py-16 text-center duration-700 motion-reduce:animate-none"
    >
      <h1 class="font-heading text-5xl">Contact Us</h1>
      <p class="mt-3 text-muted-foreground">Book a visit or ask us anything.</p>
      <Button as-child size="lg" class="mt-6 cursor-pointer">
        <a :href="whatsappLink" target="_blank" rel="noopener noreferrer"
          >Book on WhatsApp</a
        >
      </Button>
    </section>

    <div class="mx-auto max-w-5xl space-y-12 px-6 py-12">
      <!-- three cards: stacked on phones, side by side from medium screens -->
      <div class="grid gap-4 md:grid-cols-3">
        <a
          v-for="method in methods"
          :key="method.title"
          :href="method.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Card
            class="h-full text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle class="font-heading text-2xl">{{
                method.title
              }}</CardTitle>
            </CardHeader>
            <CardContent class="wrap-break-word">{{ method.text }}</CardContent>
          </Card>
        </a>
      </div>

      <!-- two columns: visit details on the left, map on the right -->
      <section class="grid gap-6 md:grid-cols-2">
        <div>
          <h2 class="mb-3 font-heading text-3xl">Visit Us</h2>
          <p>{{ contact.address }}</p>
          <p class="mt-2 text-muted-foreground">{{ contact.hours }}</p>
        </div>
        <!-- iframe shows another page inside yours, here Google Maps -->
        <!-- title is read by screen readers; lazy loads it only when needed -->
        <iframe
          src="https://www.google.com/maps?q=Hamra+Street,Beirut&output=embed"
          title="Map of Hamra Street, Beirut"
          loading="lazy"
          class="h-64 w-full rounded-lg border"
        ></iframe>
      </section>

      <!-- questions inside a bordered box -->
      <section class="rounded-lg border p-6">
        <h2 class="mb-2 font-heading text-3xl">Questions</h2>
        <!-- single: one answer open at a time; collapsible: it can close -->
        <Accordion type="single" collapsible>
          <AccordionItem
            v-for="faq in faqs"
            :key="faq.question"
            :value="faq.question"
          >
            <AccordionTrigger class="cursor-pointer">{{
              faq.question
            }}</AccordionTrigger>
            <AccordionContent>{{ faq.answer }}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  </main>
</template>
