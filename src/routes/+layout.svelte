<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
  import { getCollections } from './[collection]/data.remote';

	let { children } = $props();

	const collections = $derived(await getCollections());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
	<a href="/">Home</a>
	<a href="/direct">Direct</a>
	{#each collections as collection}
		<a href="/{collection}">{collection}</a>
	{/each}
</nav>

<hr>

{@render children()}

<style>
	nav {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		padding: 1rem;
		background-color: #f0f0f0;
		border-radius: 0.5rem;
	}

	nav a {
		text-transform: capitalize;
	}
</style>