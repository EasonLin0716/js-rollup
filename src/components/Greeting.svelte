<script>
  let { name = 'World' } = $props();
</script>

<p class="greeting">Hello, {name}!</p>

<style>
  .greeting {
    font-size: 1.5rem;
    font-weight: bold;
    color: #1e293b;
  }
</style>
