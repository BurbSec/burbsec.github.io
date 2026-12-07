<script>
	import Icon from '#lib/components/Icon.svelte';
	import { getSponsorEvents, SITE_URL } from '#lib/data/events.js';

	const sponsorEvents = getSponsorEvents();
</script>

<svelte:head>
	<title>Sponsors | Burbsec</title>
	<meta name="description" content="Sponsor BurbSec - Support the world's most fun InfoSec meetup network!" />
	<link rel="canonical" href={`${SITE_URL}/sponsors/`} />
	<meta property="og:title" content="Sponsor BurbSec | Support the InfoSec Community" />
	<meta property="og:description" content="Sponsor BurbSec - Support the world's most fun InfoSec meetup network. Get brand visibility with cybersecurity professionals across multiple locations." />
	<meta property="og:url" content={`${SITE_URL}/sponsors/`} />
	<meta property="og:image" content={`${SITE_URL}/images/hacker_shield.png`} />

	<!-- Twitter Card Tags -->
	<meta name="twitter:title" content="Sponsor BurbSec | Support the InfoSec Community" />
	<meta name="twitter:description" content="Sponsor BurbSec - Support the world's most fun InfoSec meetup network. Get brand visibility with cybersecurity professionals across multiple locations." />
	<meta name="twitter:image" content={`${SITE_URL}/images/hacker_shield.png`} />

	<!-- Geo: network HQ (Chicago); individual event pages set their own city -->
	<meta name="geo.region" content="US-IL" />
	<meta name="geo.placename" content="Chicago, Illinois" />
	<meta name="geo.position" content="41.8781;-87.6298" />
	<meta name="ICBM" content="41.8781, -87.6298" />
</svelte:head>

<div class="sponsor-page">
	<!-- Hero banner -->
	<div class="sponsor-hero text-center py-5">
		<div class="container-xl">
			<img src="/images/hacker_shield.png" alt="BurbSec shield" width="100" height="100" class="mb-3" />
			<h1 class="display-4 fw-bold">Sponsor BurbSec</h1>
			<p class="lead mb-4">Scroll to the bottom to discover how to get started!</p>
		</div>
	</div>

	<div class="container-xl pb-5">
		<article id="maincontent">

			<!-- Why Sponsor — feature cards -->
			<section class="my-5">
				<h2 class="section-heading text-center mb-4">Why Sponsor BurbSec?</h2>
				<p class="text-center mb-4">
					BurbSec is a unique network of information security meetups that brings together professionals,
					enthusiasts, and students from across the Chicagoland area and beyond. Our events are known for
					their relaxed atmosphere, great networking opportunities, and diverse community!
				</p>
				<div class="row g-4">
					<div class="col-sm-6 col-lg-3">
						<div class="sponsor-feature text-center p-4 rounded-3 h-100">
							<Icon name="users" size="2x" class="mb-3 neon-blue" />
							<h5>Diverse Community</h5>
							<p class="mb-0 small">Access active and prospective InfoSec professionals across multiple locations</p>
						</div>
					</div>
					<div class="col-sm-6 col-lg-3">
						<div class="sponsor-feature text-center p-4 rounded-3 h-100">
							<Icon name="bullhorn" size="2x" class="mb-3 neon-blue" />
							<h5>Brand Visibility</h5>
							<p class="mb-0 small">Get your brand in front of security professionals at events across the network</p>
						</div>
					</div>
					<div class="col-sm-6 col-lg-3">
						<div class="sponsor-feature text-center p-4 rounded-3 h-100">
							<Icon name="handshake" size="2x" class="mb-3 neon-blue" />
							<h5>Networking</h5>
							<p class="mb-0 small">Connect directly with industry leaders and rising talent in cybersecurity</p>
						</div>
					</div>
					<div class="col-sm-6 col-lg-3">
						<div class="sponsor-feature text-center p-4 rounded-3 h-100">
							<Icon name="graduation-cap" size="2x" class="mb-3 neon-blue" />
							<h5>Next Generation</h5>
							<p class="mb-0 small">Support students and career-changers entering the security field</p>
						</div>
					</div>
				</div>
			</section>

			<!-- Sponsorship Flexibility -->
			<section class="my-5">
				<h2 class="section-heading text-center mb-4">Sponsorship Flexibility</h2>
				<div class="row g-4">
					<div class="col-lg-6">
						<div class="sponsor-feature p-4 rounded-3 h-100">
							<p class="mb-0">
								What exactly is being sponsored is completely up to you. Most choose to just set a tab limit with the wait staff, sometimes only covering drinks. Some sponsors also choose to pick up a few orders of finger foods, whereas others simply pick up the full tabs of whomever was in attendance until a set time. Completely up to you and what your sponsorship budget looks like. Be sure to take into consideration the location of the event you wish to sponsor as the costs can vary greatly.
							</p>
						</div>
					</div>
					<div class="col-lg-6">
						<div class="sponsor-feature p-4 rounded-3 h-100">
							<h5 class="mb-3"><Icon name="lightbulb" class="neon-blue me-2" />Make It Memorable</h5>
							<p>Bring something to make your team stand out! Ideas that have gone over well:</p>
							<ul class="sponsor-tips mb-0">
								<li><Icon name="note-sticky" class="neon-blue me-2" />Cool stickers (not just boring vendor logo ones)</li>
								<li><Icon name="gift" class="neon-blue me-2" />An awesome item to raffle (big Lego sets or other tactile hobby items go over well)</li>
								<li><Icon name="mug-hot" class="neon-blue me-2" /><em>Useful</em> swag such as nice USB chargers, socks, or coffee mugs</li>
							</ul>
						</div>
					</div>
				</div>
			</section>

			<!-- Meetup Details -->
			<section class="my-5">
				<h2 class="section-heading text-center mb-3">Meetup Details & Sponsorship Information</h2>
				<p class="text-center mb-4">
					Here's a brief rundown of all our gatherings and their stats so you can easily choose who you'd like to help:
				</p>

				{#snippet sponsorCard(event)}
					<div class="col-md-6 col-xl-4">
						<a href="/{event.slug}" class="text-decoration-none">
							<div class="sponsor-card rounded-3 h-100 card-hover">
								<div class="p-3 d-flex flex-column">
									<div>
										<h5 class="card-title mb-2">{event.title}</h5>
										<p class="card-text small mb-0">
											{#if event.sponsor.when}
												<Icon name="calendar-outline" class="me-1 neon-blue" /> {event.sponsor.when}<br>
											{/if}
											<Icon name="user-group" class="me-1 neon-blue" /> {event.sponsor.attendance}<br>
											{#if event.sponsor.crowd}
												<Icon name="people-group" class="me-1 neon-blue" /> {event.sponsor.crowd}<br>
											{/if}
											<Icon name="location-dot" class="me-1 neon-red" /> {event.sponsor.venueName}<br>
											<span class="sponsor-amount"><Icon name="hand-holding-dollar" class="me-1" /> {event.sponsor.avgSponsorship}</span>
										</p>
									</div>
									<div class="text-center mt-auto pt-3">
										<img src={event.eventImage} alt="{event.title} shield" width="60" height="60" loading="lazy" decoding="async" />
									</div>
								</div>
							</div>
						</a>
					</div>
				{/snippet}

				<h3 class="section-heading neon-blue location-group-heading">Chicagoland</h3>
				<div class="row g-4 justify-content-center mb-5">
					{#each sponsorEvents.filter((e) => e.category !== 'elsewhere') as event (event.slug)}
						{@render sponsorCard(event)}
					{/each}
				</div>

				<h3 class="section-heading neon-blue location-group-heading">Global</h3>
				<div class="row g-4 justify-content-center">
					{#each sponsorEvents.filter((e) => e.category === 'elsewhere') as event (event.slug)}
						{@render sponsorCard(event)}
					{/each}
				</div>
			</section>

			<!-- CTA -->
			<section class="text-center my-5 py-4">
				<h3 class="mb-3">Ready to Sponsor?</h3>
				<p class="mb-4">Pick an event that fits your goals and budget, use the links below to see which dates currently need sponsors, and then click Contact Us to let us know your choices!</p>
				<div class="d-flex flex-column flex-md-row gap-3 justify-content-center">
					<a href="https://www.meetup.com/burbsec/events/" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
						<Icon name="calendar" /> Chicagoland Events
					</a>
					<div class="btn-group">
					<button type="button" class="btn btn-primary btn-lg dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
						<Icon name="globe" /> Other Locations
					</button>
					<ul class="dropdown-menu">
						<li><a class="dropdown-item" href="https://www.meetup.com/burbsecvegas/" target="_blank" rel="noopener noreferrer">Las Vegas</a></li>
						<li><a class="dropdown-item" href="https://www.meetup.com/burbsec-galway/" target="_blank" rel="noopener noreferrer">Galway</a></li>
						<li><a class="dropdown-item" href="https://www.eventbrite.com/e/burbsec-mpls-infosec-meetup-tickets-1749486103029?aff=oddtdtcreator" target="_blank" rel="noopener noreferrer">Minneapolis North</a></li>
						<li><a class="dropdown-item" href="https://www.eventbrite.com/e/burbsec-mpls-infosec-meetup-tickets-2003778248682?aff=oddtdtcreator" target="_blank" rel="noopener noreferrer">Minneapolis South</a></li>
						<li><a class="dropdown-item" href="https://www.meetup.com/burbsec-mke/events/" target="_blank" rel="noopener noreferrer">Milwaukee</a></li>
					</ul>
				</div>
					<a href="mailto:sponsors@burbsec.com" class="btn btn-danger btn-lg">
						<Icon name="envelope" /> Contact Us
					</a>
				</div>
			</section>

		</article>
	</div>
</div>
