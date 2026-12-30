import type { Category, Service } from "@/types/service";

const cache = new Map<string, Promise<any>>(); // remembers each request by its path

function getList(path: "services" | "categories") {
  if (!cache.has(path)) {
    // not asked before
    const request = fetch(`${import.meta.env.VITE_API_URL}/${path}`, {
      headers: { Accept: "application/json" }, // we want JSON back
    })
      .then(async (response) => {
        // runs when the answer arrives
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json(); // turn the text into an object
        return data[path]; // "services" or "categories"
      })
      .catch((error) => {
        cache.delete(path); // forget failures, so it can retry
        throw error; // let the page show its message
      });
    cache.set(path, request); // save it for next time
  }
  return cache.get(path)!; // "!" means: it's definitely there
}

export const getServices = (): Promise<Service[]> => getList("services");
export const getCategories = (): Promise<Category[]> => getList("categories");
