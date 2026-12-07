/**
 * Centralized event data for the BurbSec Network.
 *
 * The homepage cards, navbar, sitemap, sponsors page, per-page SEO, and .ics
 * feeds are generated from this file. Adding, changing, or renaming a location
 * also touches a few hand-maintained spots, so follow the checklists in
 * README.md ("Adding a New Meetup Location" / "Modifying an Existing Location").
 */

const SITE_URL = 'https://burbsec.com';

/** @typedef {'chicagoland'|'elsewhere'|'special'} EventCategory */

/**
 * @typedef {Object} BurbSecEvent
 * @property {string} slug          - URL path segment (e.g. 'east')
 * @property {string[]} [formerSlugs] - Retired slugs; /<old>/ redirects here and /calendar/<old>.ics keeps serving this feed
 * @property {string} title         - Display title (e.g. 'BurbSec|East')
 * @property {string} subtitle      - Meeting cadence
 * @property {string} location      - Human-readable location
 * @property {string} eventImage    - Path to shield/logo in static/
 * @property {string} gmapsLink     - Google Maps link
 * @property {string} cardTitle     - Short name for homepage card and navbar, as "Name (City)"
 * @property {string} cardSchedule  - Short schedule for homepage card
 * @property {EventCategory} category
 * @property {{week: number|'last', weekday: number, time: string, tz: string}} [schedule]
 *                                  - Recurring rule: nth (or last) weekday of the month.
 *                                    weekday uses Date.getDay() numbering (4 = Thursday);
 *                                    time is 24h local wall time; tz is an IANA zone name.
 * @property {string|null} [blueskyHandle]
 * @property {string|null} [discordLink]
 * @property {string}       [meetupPage]
 * @property {string|null} [eventbriteLink]
 * @property {string|null} [galleryFolder] - Subfolder name under static/images/irl/ for gallery images
 * @property {Object}      [seo]           - Per-page SEO overrides
 * @property {Object}      [structuredData] - Extra JSON-LD fields. `tz` (IANA zone) is only
 *                                            needed when the event has no `schedule`;
 *                                            events default to America/Chicago otherwise.
 * @property {Object|null} [sponsor]       - Sponsor page card data
 */

/** @type {BurbSecEvent[]} */
export const chicagolandEvents = [
	{
		slug: 'east',
		title: 'BurbSec|East',
		subtitle: 'Meets Every Last Thursday of the Month',
		location: 'Chicago, IL',
		eventImage: '/images/east_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/t5CYkov5a85HCYQm6',
		blueskyHandle: 'east.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'east',
		cardTitle: 'East (Chicago)',
		cardSchedule: 'Every Last Thursday',
		category: 'chicagoland',
		schedule: { week: 'last', weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec East Chicago | Information Security Meetup Every Last Thursday',
			description:
				'BurbSec East: Chicago\'s informal infosec meetup, every last Thursday at Pilot Project Brewing in Logan Square. No dues, no presentations, just networking.',
			keywords:
				'chicago information security, chicago cybersecurity meetup, chicago infosec, chicago hacking meetup, chicago security professionals, pilot project brewing logan square, chicago tech meetup, cybersecurity networking chicago, ethical hacking chicago, IT security chicago, dc312 chicago, dcg312 chicago, chicago 2600, defcon chicago, chicago hacker community, chicago security community, chicago infosec networking',
			image: `${SITE_URL}/images/east_shield.png`
		},
		structuredData: {
			venueName: 'Pilot Project Brewing',
			streetAddress: '2140 N Milwaukee Ave',
			addressLocality: 'Chicago',
			addressRegion: 'IL',
			postalCode: '60647',
			addressCountry: 'US',
			latitude: '41.9199',
			longitude: '-87.6930'
		},
		sponsor: {
			when: 'Every LAST (Fourth or Fifth) Thursday',
			attendance: '70-100 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Younger crowd, some students. Many looking to begin or switch careers',
			venueName: 'Pilot Project Brewing in Logan Square, Chicago',
			avgSponsorship: '$2500'
		}
	},
	{
		slug: 'pilsen',
		title: 'BurbSec|Pilsen',
		subtitle: 'Meets Every Second Thursday of the Month',
		location: 'Chicago, IL',
		eventImage: '/images/pilsen_shield.png',
		gmapsLink: 'https://www.google.com/maps/search/?api=1&query=Monochrome+Brewing%2C+2101+S+Carpenter+St%2C+Chicago%2C+IL+60608',
		blueskyHandle: 'burbsecpilsen.bsky.social',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'pilsen',
		cardTitle: 'Pilsen (Chicago)',
		cardSchedule: 'Every Second Thursday',
		category: 'chicagoland',
		schedule: { week: 2, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec Pilsen Chicago | Information Security Meetup Every Second Thursday',
			description: 'BurbSec Pilsen: Chicago\'s informal infosec meetup, every second Thursday at Monochrome Brewing. No dues, no presentations, just networking.',
			keywords: 'pilsen information security, pilsen cybersecurity meetup, chicago infosec, lower west side tech meetup, monochrome brewing pilsen, chicago security professionals, cybersecurity networking chicago, ethical hacking chicago, south side chicago infosec',
			image: `${SITE_URL}/images/pilsen_shield.png`
		},
		structuredData: {
			venueName: 'Monochrome Brewing',
			streetAddress: '2101 S Carpenter St',
			addressLocality: 'Chicago',
			addressRegion: 'IL',
			postalCode: '60608',
			addressCountry: 'US',
			latitude: '41.8534',
			longitude: '-87.6527'
		},
		sponsor: {
			when: 'Every SECOND Thursday',
			attendance: '~10 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: null,
			venueName: 'Monochrome Brewing in Pilsen, Chicago',
			avgSponsorship: '$150'
		}
	},
	{
		slug: 'north',
		title: 'BurbSec|North',
		subtitle: 'Meets Every Second Thursday of the Month',
		location: 'Wheeling, IL',
		eventImage: '/images/north_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/vKw3rXeF5XBbqDPk9',
		blueskyHandle: 'north.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'north',
		cardTitle: 'North (Wheeling)',
		cardSchedule: 'Every Second Thursday',
		category: 'chicagoland',
		schedule: { week: 2, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec North Wheeling | Information Security Meetup Every Second Thursday',
			description: 'BurbSec North: an informal infosec meetup in Wheeling, IL, every second Thursday at D\'Agostino\'s Pizzeria. No dues, no presentations, just networking.',
			keywords: 'wheeling information security, wheeling cybersecurity meetup, north suburbs infosec, chicagoland security meetup, wheeling tech meetup, cybersecurity networking wheeling',
			image: `${SITE_URL}/images/north_shield.png`
		},
		structuredData: {
			venueName: "D'Agostino's Pizzeria",
			streetAddress: '241 S Milwaukee Ave',
			addressLocality: 'Wheeling',
			addressRegion: 'IL',
			postalCode: '60090',
			addressCountry: 'US',
			latitude: '42.1364',
			longitude: '-87.9043'
		},
		sponsor: {
			when: 'Every SECOND Thursday',
			attendance: '15-20 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Older, more experienced',
			venueName: "D'Agostino's Pizzeria in Wheeling",
			avgSponsorship: '$400'
		}
	},
	{
		slug: 'south',
		title: 'BurbSec|South',
		subtitle: 'Meets Every Second Thursday of the Month',
		location: 'Hickory Hills, IL',
		eventImage: '/images/south_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/syJjTgWhhWprAThq9',
		blueskyHandle: 'south.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'south',
		cardTitle: 'South (Hickory Hills)',
		cardSchedule: 'Every Second Thursday',
		category: 'chicagoland',
		schedule: { week: 2, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec South Hickory Hills | Information Security Meetup Every Second Thursday',
			description: 'BurbSec South: an informal infosec meetup in Hickory Hills, IL, every second Thursday at The Sock Bar & Grill. No dues, no presentations, just networking.',
			keywords: 'hickory hills information security, south suburbs cybersecurity meetup, chicagoland infosec, hickory hills tech meetup, south side security meetup, cybersecurity networking south suburbs',
			image: `${SITE_URL}/images/south_shield.png`
		},
		structuredData: {
			venueName: 'The Sock Bar & Grill',
			streetAddress: '9300 S Roberts Rd',
			addressLocality: 'Hickory Hills',
			addressRegion: 'IL',
			postalCode: '60457',
			addressCountry: 'US',
			latitude: '41.7220',
			longitude: '-87.8184'
		},
		sponsor: {
			when: 'Also meets every SECOND Thursday',
			attendance: '20-30 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Younger crowd, some students',
			venueName: 'The Sock Bar & Grill in Hickory Hills',
			avgSponsorship: '$700'
		}
	},
	{
		slug: 'prime',
		title: 'BurbSec|Prime',
		subtitle: 'Meets Every First Thursday of the Month',
		location: 'Schaumburg, IL',
		eventImage: '/images/prime_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/pF7Jx6aANbpB5X5x6',
		blueskyHandle: 'prime.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'prime',
		cardTitle: 'Prime (Schaumburg)',
		cardSchedule: 'Every First Thursday',
		category: 'chicagoland',
		schedule: { week: 1, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec Prime Schaumburg | Information Security Meetup Every First Thursday',
			description: 'BurbSec Prime: the flagship infosec meetup in Schaumburg, IL, every first Thursday at Enterrium in Woodfield Mall. No dues, no presentations.',
			keywords: 'schaumburg information security, schaumburg cybersecurity meetup, woodfield mall tech meetup, chicagoland infosec, schaumburg security professionals, cybersecurity networking schaumburg',
			image: `${SITE_URL}/images/prime_shield.png`
		},
		structuredData: {
			venueName: 'Enterrium at Woodfield Mall',
			streetAddress: '2 Woodfield Mall, Unit A',
			addressLocality: 'Schaumburg',
			addressRegion: 'IL',
			postalCode: '60173',
			addressCountry: 'US',
			latitude: '42.0458',
			longitude: '-88.0352'
		},
		sponsor: {
			when: 'Every FIRST Thursday',
			attendance: '20-40 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Experienced',
			venueName: 'Enterrium in the Woodfield Mall, Schaumburg',
			avgSponsorship: '$800'
		}
	},
	{
		slug: 'northwest',
		title: 'BurbSec|Northwest',
		subtitle: 'Meets Every Fourth Thursday of the Month',
		location: 'Crystal Lake, IL',
		eventImage: '/images/northwest_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/3sPARGKDgtfDEUct7',
		blueskyHandle: 'northwest.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'northwest',
		cardTitle: 'Northwest (Crystal Lake)',
		cardSchedule: 'Every Fourth Thursday',
		category: 'chicagoland',
		schedule: { week: 4, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec Northwest Crystal Lake | Information Security Meetup Every Fourth Thursday',
			description: 'BurbSec Northwest: an informal infosec meetup in Crystal Lake, IL, every fourth Thursday at Crystal Lake Brewing. No dues, no presentations.',
			keywords: 'crystal lake information security, crystal lake cybersecurity meetup, northwest suburbs infosec, mchenry county tech meetup, cybersecurity networking crystal lake',
			image: `${SITE_URL}/images/northwest_shield.png`
		},
		structuredData: {
			venueName: 'Crystal Lake Brewing',
			streetAddress: '150 N Main St',
			addressLocality: 'Crystal Lake',
			addressRegion: 'IL',
			postalCode: '60014',
			addressCountry: 'US',
			latitude: '42.2455',
			longitude: '-88.3165'
		},
		sponsor: {
			when: 'Every FOURTH Thursday',
			attendance: '5-10 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: null,
			venueName: 'Crystal Lake Brewing in Crystal Lake',
			avgSponsorship: '$300'
		}
	},
	{
		slug: 'west',
		title: 'BurbSec|West',
		subtitle: 'Meets Every Third Thursday of the Month',
		location: 'Naperville, IL',
		eventImage: '/images/west_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/PzHrLb5qNxooVLDg8',
		blueskyHandle: 'west.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'west',
		cardTitle: 'West (Naperville)',
		cardSchedule: 'Every Third Thursday',
		category: 'chicagoland',
		schedule: { week: 3, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec West Naperville | Information Security Meetup Every Third Thursday',
			description: 'BurbSec West: an informal infosec meetup in Naperville, IL, every third Thursday at Granite City Food & Brewery. No dues, no presentations.',
			keywords: 'naperville information security, naperville cybersecurity meetup, west suburbs infosec, dupage county tech meetup, cybersecurity networking naperville, naperville security professionals',
			image: `${SITE_URL}/images/west_shield.png`
		},
		structuredData: {
			venueName: 'Granite City Food & Brewery',
			streetAddress: '1828 Abriter Ct',
			addressLocality: 'Naperville',
			addressRegion: 'IL',
			postalCode: '60563',
			addressCountry: 'US',
			latitude: '41.8049',
			longitude: '-88.1282'
		},
		sponsor: {
			when: 'Every THIRD Thursday',
			attendance: '50-75 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Moderately experienced',
			venueName: 'Granite City Food & Brewery in Naperville',
			avgSponsorship: '$800'
		}
	},
	{
		slug: 'southbend',
		formerSlugs: ['southeast'],
		title: 'BurbSec|South Bend',
		subtitle: 'Meets Every Second Thursday of the Month',
		location: 'Mishawaka, IN',
		eventImage: '/images/southbend_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/bFbsxvJKv3vBvg7b8',
		blueskyHandle: 'southeast.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'southbend',
		cardTitle: 'South Bend (Mishawaka, IN)',
		cardSchedule: 'Every Second Thursday',
		category: 'chicagoland',
		schedule: { week: 2, weekday: 4, time: '18:00', tz: 'America/New_York' },
		seo: {
			title: 'BurbSec South Bend | Information Security Meetup Every Second Thursday',
			description: 'BurbSec South Bend: an informal infosec meetup in Mishawaka, IN, every second Thursday at Hop Station. No dues, no presentations, just networking.',
			keywords: 'south bend information security, south bend cybersecurity meetup, mishawaka information security, indiana cybersecurity meetup, mishawaka tech meetup, indiana security professionals, cybersecurity networking indiana',
			image: `${SITE_URL}/images/southbend_shield.png`
		},
		structuredData: {
			venueName: 'Hop Station',
			streetAddress: '318 Union St',
			addressLocality: 'Mishawaka',
			addressRegion: 'IN',
			postalCode: '46544',
			addressCountry: 'US',
			latitude: '41.6584',
			longitude: '-86.1764'
		},
		sponsor: {
			when: 'Every SECOND Thursday',
			attendance: '25-40 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Experienced, mid-career',
			venueName: 'Hop Station in Mishawaka',
			avgSponsorship: '$300'
		}
	}
];

/** @type {BurbSecEvent[]} */
export const elsewhereEvents = [
	{
		slug: 'minneapolis-south',
		title: 'BurbSec|Minneapolis South',
		subtitle: 'Meets Every First Thursday of the Month',
		location: 'Bloomington, MN',
		eventImage: '/images/mpls_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/hPeSuwLEfatfKVrr9',
		blueskyHandle: null,
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink:
			'https://www.eventbrite.com/e/burbsec-mpls-infosec-meetup-tickets-2003778248682?aff=oddtdtcreator',
		galleryFolder: 'mpls-s',
		cardTitle: 'MPLS South (Bloomington, MN)',
		cardSchedule: 'Every First Thursday',
		category: 'elsewhere',
		schedule: { week: 1, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec Minneapolis South | Information Security Meetup in Bloomington, MN',
			description:
				'BurbSec Minneapolis South: an informal infosec meetup every first Thursday at Nine Mile Brewing in Bloomington, MN. No dues, no presentations.',
			keywords:
				'bloomington mn cybersecurity meetup, bloomington infosec, nine mile brewing, minneapolis information security, minneapolis cybersecurity meetup, minneapolis infosec, minneapolis hacking meetup, minneapolis security professionals, minnesota cybersecurity, minnesota infosec, twin cities tech meetup, cybersecurity networking minneapolis, ethical hacking minneapolis, IT security minneapolis, minnesota security meetup',
			image: `${SITE_URL}/images/mpls_shield.png`
		},
		structuredData: {
			venueName: 'Nine Mile Brewing',
			streetAddress: '9555 James Ave S Ste 290',
			addressLocality: 'Bloomington',
			addressRegion: 'MN',
			postalCode: '55431',
			addressCountry: 'US',
			latitude: '44.8304',
			longitude: '-93.2992'
		},
		sponsor: {
			when: 'Every FIRST Thursday',
			attendance: '25-40 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: null,
			venueName: 'Nine Mile Brewing in Bloomington, MN',
			avgSponsorship: '$300'
		}
	},
	{
		slug: 'minneapolis-north',
		formerSlugs: ['minneapolis'],
		title: 'BurbSec|Minneapolis North',
		subtitle: 'Meets Every Third Thursday of the Month',
		location: 'Fridley, MN',
		eventImage: '/images/mpls_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/MqP9s8EGQvQefiMu9',
		blueskyHandle: null,
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink:
			'https://www.eventbrite.com/e/burbsec-mpls-infosec-meetup-tickets-1749486103029?aff=oddtdtcreator',
		galleryFolder: 'mpls-n',
		cardTitle: 'MPLS North (Fridley, MN)',
		cardSchedule: 'Every Third Thursday',
		category: 'elsewhere',
		schedule: { week: 3, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec Minneapolis North | Information Security Meetup in Fridley, MN',
			description:
				'BurbSec Minneapolis North: an informal infosec meetup every third Thursday at Forgotten Star Brewing Co. in Fridley, MN. No dues, no presentations.',
			keywords:
				'fridley mn cybersecurity meetup, fridley infosec, forgotten star brewing, minneapolis information security, minneapolis cybersecurity meetup, minneapolis infosec, minneapolis hacking meetup, minneapolis security professionals, minnesota cybersecurity, minnesota infosec, twin cities tech meetup, cybersecurity networking minneapolis, ethical hacking minneapolis, IT security minneapolis, minnesota security meetup',
			image: `${SITE_URL}/images/mpls_shield.png`
		},
		structuredData: {
			venueName: 'Forgotten Star Brewing Co.',
			streetAddress: '38 Northern Stacks Dr',
			addressLocality: 'Fridley',
			addressRegion: 'MN',
			postalCode: '55421',
			addressCountry: 'US',
			latitude: '45.0557',
			longitude: '-93.2735'
		},
		sponsor: {
			when: 'Every THIRD Thursday',
			attendance: '25-40 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: null,
			venueName: 'Forgotten Star Brewing Co. in Fridley, MN',
			avgSponsorship: '$300'
		}
	},
	{
		slug: 'lasvegas',
		title: 'BurbSec|Las Vegas',
		subtitle: 'Meets Every Second Thursday of the Month',
		location: 'Las Vegas, NV',
		eventImage: '/images/vegas_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/FiRoGYPdMi1nB5SeA',
		blueskyHandle: 'lasvegas.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsecvegas/',
		eventbriteLink: null,
		galleryFolder: 'lasvegas',
		cardTitle: 'Las Vegas, NV',
		cardSchedule: 'Every Second Thursday',
		category: 'elsewhere',
		schedule: { week: 2, weekday: 4, time: '17:30', tz: 'America/Los_Angeles' },
		seo: {
			title: 'BurbSec Las Vegas | Information Security Meetup in Sin City',
			description:
				'BurbSec Las Vegas: an informal infosec meetup for cybersecurity pros in Sin City. Monthly networking, no dues, no presentations, just connections.',
			keywords:
				'las vegas information security, las vegas cybersecurity meetup, las vegas infosec, las vegas hacking meetup, las vegas security professionals, sin city cybersecurity, nevada infosec, vegas tech meetup, cybersecurity networking las vegas, ethical hacking las vegas, IT security las vegas, nevada security meetup',
			image: `${SITE_URL}/images/vegas_shield.png`
		},
		structuredData: {
			venueName: 'Various Locations',
			addressLocality: 'Las Vegas',
			addressRegion: 'NV',
			addressCountry: 'US',
			latitude: '36.1699',
			longitude: '-115.1398',
			tz: 'America/Los_Angeles'
		},
		sponsor: {
			when: 'Every SECOND Thursday',
			attendance: '20-40 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: 'Experienced, diverse mix of professionals',
			venueName: 'Various locations in Las Vegas, NV',
			avgSponsorship: '$300'
		}
	},
	{
		slug: 'galway',
		title: 'BurbSec|Galway',
		subtitle: 'Meets Every Last Thursday of the Month',
		location: 'Galway, Ireland',
		eventImage: '/images/galway_road_sign.jpg',
		gmapsLink: 'https://maps.app.goo.gl/xQZRj9i17up8gyQ49',
		blueskyHandle: 'galway.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec-galway/',
		eventbriteLink: null,
		galleryFolder: 'galway',
		cardTitle: 'Galway, Ireland',
		cardSchedule: 'Every Last Thursday',
		category: 'elsewhere',
		schedule: { week: 'last', weekday: 4, time: '18:00', tz: 'Europe/Dublin' },
		seo: {
			title: 'BurbSec Galway Ireland | Information Security Meetup',
			description: 'BurbSec Galway: an informal infosec meetup for cybersecurity pros in the west of Ireland. Monthly networking, no dues, no presentations.',
			keywords: 'galway information security, ireland cybersecurity meetup, galway infosec, ireland hacking meetup, galway security professionals, irish cybersecurity community, galway tech meetup',
			image: `${SITE_URL}/images/galway_road_sign.jpg`
		},
		structuredData: {
			venueName: "Murty Rabbitt's",
			streetAddress: '23-25 Forster Street',
			addressLocality: 'Galway',
			addressRegion: 'Co. Galway',
			postalCode: 'H91 W1WK',
			addressCountry: 'IE',
			latitude: '53.2748',
			longitude: '-9.0470',
			tz: 'Europe/Dublin'
		},
		sponsor: {
			when: 'Every LAST Thursday',
			attendance: '5-7 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: null,
			venueName: "Murty Rabbitt's in Galway, Ireland (Yes, Ireland)",
			avgSponsorship: '€200'
		}
	},
	{
		slug: 'milwaukee',
		title: 'BurbSec|Milwaukee',
		subtitle: 'Meets Every Third Thursday of the Month',
		location: 'Greendale, WI (Milwaukee area)',
		eventImage: '/images/mke_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/ef5DM3o1KhdHxn1o8',
		blueskyHandle: null,
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec-mke/events/',
		eventbriteLink: null,
		galleryFolder: 'mke',
		cardTitle: 'MKE (Greendale, WI)',
		cardSchedule: 'Every Third Thursday',
		category: 'elsewhere',
		schedule: { week: 3, weekday: 4, time: '18:00', tz: 'America/Chicago' },
		seo: {
			title: 'BurbSec Milwaukee | Information Security Meetup in Greendale, WI',
			description:
				'BurbSec Milwaukee: an informal infosec meetup every third Thursday at The Explorium Brewpub in Greendale, WI (not the Milwaukee location). No dues, no presentations.',
			keywords:
				'greendale wi cybersecurity meetup, greendale infosec, explorium greendale, milwaukee information security, milwaukee cybersecurity meetup, milwaukee infosec, milwaukee hacking meetup, milwaukee security professionals, wisconsin cybersecurity, wisconsin infosec, mke tech meetup, cybersecurity networking milwaukee, ethical hacking milwaukee, IT security milwaukee, wisconsin security meetup',
			image: `${SITE_URL}/images/mke_shield.png`
		},
		structuredData: {
			venueName: 'The Explorium Brewpub Greendale',
			streetAddress: '5300 S 76th St',
			addressLocality: 'Greendale',
			addressRegion: 'WI',
			postalCode: '53129',
			addressCountry: 'US',
			latitude: '42.94849',
			longitude: '-88.0089'
		},
		sponsor: {
			when: 'Every THIRD Thursday',
			attendance: '25-40 active and prospective IT and Infosec professionals and enthusiasts',
			crowd: null,
			venueName: 'The Explorium Brewpub Greendale in Greendale, WI',
			avgSponsorship: '$300'
		}
	}
];

/** @type {BurbSecEvent[]} */
export const specialEvents = [
	{
		slug: 'cigarsec',
		title: 'CigarSec',
		subtitle: 'Special Interest Group',
		location: 'Various Locations',
		eventImage: '/images/cigar_shield.png',
		gmapsLink: 'https://maps.app.goo.gl/hErgudNj7wSGGpaG9',
		blueskyHandle: 'cigars.burbsec.com',
		discordLink: 'https://tinyurl.com/burbchat',
		meetupPage: 'https://www.meetup.com/burbsec/events/',
		eventbriteLink: null,
		galleryFolder: 'cigarsec',
		cardTitle: 'CigarSec',
		cardSchedule: 'Special Interest Group',
		category: 'special',
		schedule: { week: 1, weekday: 4, time: '14:00', tz: 'America/Chicago' },
		seo: {
			title: 'CigarSec | InfoSec Meets Cigars - BurbSec Special Interest Group',
			description: 'CigarSec: BurbSec\'s special interest group pairing premium cigars with infosec talk, co-working, and networking.',
			keywords: 'cigarsec, cigar security meetup, infosec cigars, cybersecurity networking, security professionals cigars, burbsec special interest',
			image: `${SITE_URL}/images/cigar_shield.png`
		}
	}
];

/** All events in a single flat array. */
export const allEvents = [...chicagolandEvents, ...elsewhereEvents, ...specialEvents];

/**
 * Look up a single event by its URL slug.
 * @param {string} slug
 * @returns {BurbSecEvent|undefined}
 */
export function getEvent(slug) {
	return allEvents.find((e) => e.slug === slug);
}

/**
 * Look up an event and return only the props that EventPage accepts.
 * This avoids Svelte "unused export property" warnings when spreading.
 * @param {string} slug
 * @returns {Omit<BurbSecEvent, 'cardTitle'|'cardSchedule'|'category'|'sponsor'|'galleryFolder'>}
 */
export function getEventProps(slug) {
 const event = getEvent(slug);
 if (!event) return undefined;
 const { cardTitle, cardSchedule, category, sponsor, galleryFolder, ...props } = event;
 return props;
}

/**
 * Get all events that have sponsor data.
 * @returns {BurbSecEvent[]}
 */
export function getSponsorEvents() {
	return allEvents.filter((e) => e.sponsor);
}

/** The base URL for the live site (used in canonical tags, OG meta, structured data). */
export { SITE_URL };
