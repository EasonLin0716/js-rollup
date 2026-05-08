export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export function add(a: number, b: number): number {
  return a + b;
}

export const Button = {
  component: async () => (await import('./components/Button.svelte')).default
}

export const Counter = {
  component: async () => (await import('./components/Counter.svelte')).default
}

export const Greeting = {
  component: async () => (await import('./components/Greeting.svelte')).default
}
