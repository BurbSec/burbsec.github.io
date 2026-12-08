<script>
	import EventPage from '#lib/components/EventPage.svelte';
	import { getEventProps } from '#lib/data/events.js';

	let { data } = $props();

	const event = getEventProps('minneapolis-north');
</script>

<EventPage {...event} galleryImages={data.galleryImages}>
	<p>
		BurbSec Minneapolis North brings the fun and networking of our signature meetup format to the north
		side of the Twin Cities. Join fellow information security professionals for an evening of great
		conversation, networking, and community building in a relaxed atmosphere at Forgotten Star Brewing Co.
	</p>

	<p>
		Whether you're a seasoned CISO or just starting your career in cybersecurity, you'll find a welcoming
		community ready to share knowledge and experiences! 
	</p>

	<p> Also, happen to be South of the river? Check out
		<a href="/minneapolis-south/">BurbSec Minneapolis South</a>, which meets on the first Thursday of the
		month in Bloomington.
	</p>

	<p>
		Join our Discord community and check out upcoming events on our
		<a href={event.eventbriteLink} target="_blank" rel="noopener noreferrer">Eventbrite page</a>
		to connect with the Minneapolis cybersecurity community!
	</p>
</EventPage>
