<script lang="ts">
	import { getItem } from '../data.remote';

	let { params } = $props();

	const result = $derived(await getItem({ name: 'posts', slug: params.slug }));
</script>

<pre>{JSON.stringify(result.metadata)}</pre>
<hr>
<div>{@html result.content}</div>

<!-- <result.comp /> -->