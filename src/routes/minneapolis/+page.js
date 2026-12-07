import { redirect } from '@sveltejs/kit';

// BurbSec Minneapolis split into North (Fridley) and South (Bloomington).
// The original meetup continues as North. Prerendering turns this into a
// meta-refresh page, since GitHub Pages can't send real redirects.
export function load() {
	redirect(308, '/minneapolis-north/');
}
