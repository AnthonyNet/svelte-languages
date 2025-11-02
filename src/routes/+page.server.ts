import { fetchAcronyms } from '$lib/server/acronyms';

export const load = async () => {
	const acronyms = await fetchAcronyms();
	return { acronyms };
};
