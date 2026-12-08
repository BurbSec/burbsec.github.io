<script>
	import EventPage from '#lib/components/EventPage.svelte';
	import { getEventProps } from '#lib/data/events.js';

	let { data } = $props();

	const event = getEventProps('minneapolis-south');
</script>

<EventPage {...event} galleryImages={data.galleryImages}>
	<p>
		BurbSec Minneapolis South brings the fun and networking of our signature meetup format to the south
		metro. Join fellow information security professionals for an evening of great conversation,
		networking, and community building in a relaxed atmosphere at
		<a href="https://9milebrewing.com/" target="_blank" rel="noopener noreferrer">Nine Mile Brewing</a>
		in Bloomington.
	</p>

	<p>
		Infosec networking with NO dues, NO presentations, NO sales! Geek out, make friends, and share
		knowledge. All levels welcome! 
	</p>

	<p> Also, happen to be further north? Check out
		<a href="/minneapolis-north/">BurbSec Minneapolis North</a>, which meets on the third Thursday of the
		month in Fridley.
	</p>

	<p>
		Join our Discord community and check out upcoming events on our
		<a href={event.eventbriteLink} target="_blank" rel="noopener noreferrer">Eventbrite page</a>
		to connect with the Minneapolis cybersecurity community!
	</p>
</EventPage>
