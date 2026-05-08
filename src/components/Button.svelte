<script>
  let { label = 'Click me', onclick } = $props();
</script>

<button {onclick}>{label}</button>

<style>
  button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    background: #3b82f6;
    color: white;
    cursor: pointer;
  }
  button:hover {
    background: #2563eb;
  }
</style>
