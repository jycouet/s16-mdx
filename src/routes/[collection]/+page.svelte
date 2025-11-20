<script lang="ts">
	import { getCollection } from './data.remote';
	import { page } from '$app/state';

	const { collection = 'posts' } = page.params;
</script>

<h1>{collection}</h1>

<ul>
	{#each await getCollection(collection) as { title, slug }}
		<li><a href="/{page.params.collection}/{slug}">{title}</a></li>
	{/each}
</ul>

<style>
	h1 {
		text-transform: capitalize;
	}
</style>