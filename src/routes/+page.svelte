<script lang="ts">
	import { page } from '$app/stores';

	$: acronyms = $page.data.acronyms ?? [];

	let revealed: Record<number, boolean> = {};

	const toggle = (i: number) => {
		revealed = { ...revealed, [i]: !revealed[i] };
	};
</script>

<h1 class="text-2xl font-bold mb-6">Acronyms – cvičení</h1>

<div class="max-w-2xl mx-auto space-y-4">
	{#each acronyms as item, i}
		<div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col gap-3">
			<div class="flex items-center justify-between gap-2">
				<div>
					<p class="text-lg font-semibold text-slate-800">{item.word}</p>
				</div>

				<button
					type="button"
					on:click={() => toggle(i)}
					class="px-3 py-1.5 text-sm font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800"
				>
					{revealed[i] ? 'Skrýt' : 'Ukázat odpověď'}
				</button>
			</div>

			{#if revealed[i]}
				<div class="rounded-lg bg-slate-50 p-3 space-y-1">
					<p class="text-sm text-slate-500">Odpověď:</p>
					<p class="text-base text-slate-800">{item.sentence}</p>

					<p class="text-sm text-slate-500 mt-2">CZ:</p>
					<p class="text-base text-slate-800">{item.cz_sentence}</p>
				</div>
			{/if}
		</div>
	{/each}
</div>
