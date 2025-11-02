import { supabase } from './supabase';

export async function fetchIrregularEng() {
	const { data, error } = await supabase
		.from('irregular_eng')
		.select('*')
		.order('id');

	if (error) {
		return [];
	}

	return data ?? [];
}
