<script>
  import Button from './Button.svelte';

  let count = $state(0);
</script>

<div class="counter">
  <p>Count: {count}</p>
  <Button label="-1" onclick={() => count--} />
  <Button label="+1" onclick={() => count++} />
</div>

<style>
  .counter {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
</style>
