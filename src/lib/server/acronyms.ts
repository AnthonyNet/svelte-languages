import { supabase } from './supabase';

export async function fetchAcronyms() {
	const { data, error } = await supabase
		.from('acronyms')
		.select('*');

	if (error) {
		console.error('supabase error acronyms:', error);
		return [];
	}

	return data ?? [];
}
