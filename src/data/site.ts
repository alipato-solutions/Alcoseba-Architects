import type { ImageMetadata } from 'astro';

import alcosebaLogo from '../assets/images/alcoseba-logo.jpg';
import heroResidence from '../assets/images/hero-residence.jpg';
import workPalmVilla from '../assets/images/work-palm-villa.jpg';
import workTropicalPatio from '../assets/images/work-tropical-patio.jpg';
import workCondoLiving from '../assets/images/work-condo-living.jpg';
import workSentralBar from '../assets/images/work-sentral-bar.jpg';
import workMasterSuite from '../assets/images/work-master-suite.jpg';
import workLumadSiargao from '../assets/images/work-lumad-siargao.jpg';
import servicesCustomsExterior from '../assets/images/services-customs-exterior.jpg';
import pkgInteriors from '../assets/images/pkg-interiors.jpg';
import pkgResidential from '../assets/images/pkg-residential.jpg';
import pkgCommercial from '../assets/images/pkg-commercial.jpg';
import interiorsFrascoDining from '../assets/images/interiors-frasco-dining.jpg';
import vizSentralRender from '../assets/images/viz-sentral-render.jpg';
import studioTeamOnsite from '../assets/images/studio-team-onsite.jpg';
import processCondoLayout from '../assets/images/process-condo-layout.jpg';
import quoteFrascoStudy from '../assets/images/quote-frasco-study.jpg';
import closingFrascoPatio from '../assets/images/closing-frasco-patio.jpg';

/*
 * Alcoseba Architects — Banawa, Cebu City, Philippines.
 * Practice details, services, fee guide, and project portfolio sourced from the official Facebook page.
 */

export const company = {
	name: 'Alcoseba Architects',
	short: 'ALCOSEBA ARCHITECTS',
	principal: 'Ar. Niño Dominic A. Alcoseba, UAP',
	tagline: 'A practicing architect that aims to satisfy your taste and idea of beauty.',
	address: 'J. Fortich Street, Banawa, Cebu City, Philippines 6000',
	addressShort: 'J. Fortich St., Banawa, Cebu City',
	email: 'alcosebadominic@gmail.com',
	phone: '+63 954 298 5653',
	phoneSecondary: '+63 961 617 8345',
	facebook: 'https://www.facebook.com/AlcosebaArchitects',
	facebookHandle: 'fb.com/AlcosebaArchitects',
	description:
		'Alcoseba Architects — Cebu-based architectural design and build practice led by Ar. Niño Dominic A. Alcoseba, UAP. Residential, commercial, hospitality, renovations, and architectural interiors across Cebu and Siargao.',
};

export const images = {
	alcosebaLogo,
	heroResidence,
	servicesCustomsExterior,
	pkgInteriors,
	pkgResidential,
	pkgCommercial,
	interiorsFrascoDining,
	vizSentralRender,
	studioTeamOnsite,
	processCondoLayout,
	quoteFrascoStudy,
	closingFrascoPatio,
};

export const nav = [
	{ label: 'Work', href: '#work' },
	{ label: 'Services', href: '#services' },
	{ label: 'Interiors', href: '#interiors' },
	{ label: 'Fees', href: '#packages' },
	{ label: 'Process', href: '#process' },
];

export const primary = { label: 'Request a quote', href: '#quote' };

/** Nine core architectural, design-build, and management services offered by Alcoseba Architects. */
export const services = [
	{ code: 'A-01', title: 'Design services', line: 'Architectural plans, space layouts, and elevations for new builds' },
	{ code: 'A-02', title: 'Build services', line: 'End-to-end construction execution from site works to final turnover' },
	{ code: 'A-03', title: 'Architectural consultancy', line: 'Professional guidance on feasibility, site planning, and compliance' },
	{ code: 'A-04', title: 'Project management', line: 'Scheduling, trade coordination, and quality control from start to finish' },
	{ code: 'A-05', title: 'Construction management', line: 'On-site supervision, contractor oversight, and progress tracking' },
	{ code: 'A-06', title: 'Full renovations & repair works', line: 'Complete structural and aesthetic transformations of existing homes' },
	{ code: 'A-07', title: 'Architectural interiors', line: 'Tailored condos, residences, offices, and hospitality venues' },
	{ code: 'A-08', title: '3D architectural perspectives', line: 'Photorealistic exterior and interior views before construction begins' },
	{ code: 'A-09', title: 'Commercial, resort & institutional', line: 'Private houses, resorts, hotels, restaurants, and civic offices' },
];

export type Package = {
	id: string;
	sheet: string;
	title: string;
	short: string;
	for: string;
	pricePrefix: string;
	price: string;
	priceUnit: string;
	image: ImageMetadata;
	alt: string;
	includes: string[];
	addons: string[];
	note?: string;
};

/** Published fee structure from the Alcoseba Architects Company Profile. */
export const packages: Package[] = [
	{
		id: 'residential',
		sheet: 'F-01',
		title: 'Residential design & build',
		short: 'Residential Design & Build',
		for: 'Private homes, rest houses, and full house renovations',
		pricePrefix: 'from',
		price: '3.5%',
		priceUnit: 'of project cost',
		image: pkgResidential,
		alt: 'BALAY residential dining area 3D perspective by Alcoseba Architects with timber staircase, woven chairs, and modern pendant lights',
		includes: [
			'PHP 5M–10M project: 4.5% professional fee',
			'PHP 10M–20M project: 4% professional fee',
			'PHP 20M+ project: 3.5% professional fee',
			'Complete architectural plans & elevations',
			'3D exterior & interior perspectives',
			'Coordination with structural & trade engineers',
			'Optional full build & site supervision',
		],
		addons: ['Build services', 'Project management', 'Construction management'],
		note: 'Signed and sealed by a licensed UAP architect (#GETanARCHITECT).',
	},
	{
		id: 'interior',
		sheet: 'F-02',
		title: 'Architectural interiors',
		short: 'Architectural Interiors',
		for: 'Condos, residential rooms, offices, and studio fit-outs',
		pricePrefix: 'fee',
		price: '10%',
		priceUnit: 'of project cost',
		image: pkgInteriors,
		alt: 'Studio condominium interior rendering by Alcoseba Architects featuring sage-green walls, backlit timber headboard, and custom built-in storage',
		includes: [
			'Interior concept & true-scale space planning',
			'3D interior perspectives & material boards',
			'Custom cabinetry & millwork details',
			'Ceiling, cove & ambient lighting layouts',
			'Electrical & partition plans',
			'Furniture, fixtures & finish specifications',
			'On-site fit-out coordination',
		],
		addons: ['Renovation & repair works', 'Turnkey build execution'],
	},
	{
		id: 'commercial',
		sheet: 'F-03',
		title: 'Commercial & hospitality',
		short: 'Commercial & Hospitality',
		for: 'Bars, restaurants, resorts, hotels, and institutional spaces',
		pricePrefix: 'fee',
		price: '4%',
		priceUnit: 'of project cost',
		image: pkgCommercial,
		alt: '3D interior perspective of The Sentral Cebu bar and lounge renovation designed by Alcoseba Architects',
		includes: [
			'Commercial space planning & guest flow',
			'Brand-aligned architectural interiors',
			'Facade & exterior 3D perspectives',
			'Working drawings for contractor bidding',
			'Renovation & adaptive reuse planning',
			'Consultancy & value engineering',
		],
		addons: ['Design-build collaboration', 'Construction management'],
	},
];

export const steps = [
	{
		title: 'Project brief & consultation',
		text: 'Send us your lot or unit location, target scope, and ideas via email, phone, or Facebook Messenger. Site photos or existing plans help us quote accurately.',
	},
	{
		title: 'Site visit & space planning',
		text: 'We visit your property in Cebu or on location to evaluate site conditions, dimensions, and orientation before drafting scaled layouts.',
	},
	{
		title: '3D perspectives & working plans',
		text: 'Review photorealistic 3D exterior and interior views alongside coordinated architectural and engineering plans before construction begins.',
	},
	{
		title: 'Build, management & turnover',
		text: 'Whether you engage us for design alone or full design-build and construction management, we oversee execution on site through final handover.',
	},
];

export const faqs = [
	{
		q: 'How are Alcoseba Architects’ fees structured?',
		a: 'Based on our Company Profile fee guide, architectural interiors are set at 10%, commercial projects at 4%, and residential projects at 4.5% (PHP 5M–10M), 4% (PHP 10M–20M), or 3.5% (PHP 20M+). Final proposals are tailored to your exact scope and site conditions.',
	},
	{
		q: 'Do you handle both architectural design and construction?',
		a: 'Yes. We provide Design Services, Build Services, Consultancy, Project Management, and Construction Management — covering new construction as well as full renovations and repair works.',
	},
	{
		q: 'Where is your office located and what areas do you cover?',
		a: 'Our office is located at J. Fortich Street, Banawa, Cebu City (6000). We take on residential, commercial, resort, and interior projects across Metro Cebu (Cebu City, Mandaue, Liloan), Siargao Island, and other parts of the Philippines.',
	},
	{
		q: 'What types of projects do you design and build?',
		a: 'Our portfolio spans private residences, rest houses, condominium interiors, full house renovations, restaurants and bars, resorts, hotels, institutional offices (such as the IBP Office and Bureau of Customs MICP District Office), and commercial spaces.',
	},
	{
		q: 'Why work with a licensed UAP architect (#GETanARCHITECT)?',
		a: 'Led by Ar. Niño Dominic A. Alcoseba, UAP, our practice delivers safe, functional, and code-compliant architectural plans coordinated with structural and trade consultants — ensuring what gets built matches what you approved.',
	},
];

export const projectTypes = [
	'Residential Design & Build',
	'Architectural Interiors',
	'Commercial & Hospitality',
	'Full Renovation & Repair Works',
	'3D Architectural Perspectives',
	'Consultancy & Project Management',
	'Other Inquiry',
];

export type Work = {
	id: string;
	title: string;
	kind: string;
	year: string;
	scope: string;
	image: ImageMetadata;
	alt: string;
	focus?: string;
	package: string;
};

/** Selected built works and 3D perspectives from Alcoseba Architects' Facebook portfolio. */
export const works: Work[] = [
	{
		id: 'palm-villa',
		title: 'Palm Villa Rest House',
		kind: 'Residential',
		year: '2023',
		scope: 'Modern tropical rest house, lap pool & courtyard',
		image: workPalmVilla,
		alt: 'Palm Villa Rest House by Alcoseba Architects featuring a blue lap pool, dark chevron deck, timber soffit ceiling, and slatted privacy screens',
		focus: '50% 50%',
		package: 'Residential Design & Build',
	},
	{
		id: 'tropical-patio',
		title: 'Tropical Pool & Patio',
		kind: 'Interior',
		year: '2022',
		scope: 'Architectural interiors, pool patio & turnover',
		image: workTropicalPatio,
		alt: 'Completed outdoor patio and pool by Alcoseba Architects with sculptural petal pendant fans, breeze-block walls, stacked-stone outdoor shower, and bamboo fence',
		focus: '50% 45%',
		package: 'Architectural Interiors',
	},
	{
		id: 'condo-living',
		title: 'Cebu Condo Living Area',
		kind: 'Interior',
		year: '2021',
		scope: 'Earthly-toned condo interior, wood ceiling & console',
		image: workCondoLiving,
		alt: 'Completed earthly-toned condominium living room by Alcoseba Architects with recessed timber ceiling, warm cove lighting, and floating TV console',
		focus: '50% 50%',
		package: 'Architectural Interiors',
	},
	{
		id: 'sentral-cebu',
		title: 'The Sentral Cebu',
		kind: 'Commercial',
		year: '2024',
		scope: 'Full bar & lounge renovation (with TWcon.) · Mandaue',
		image: workSentralBar,
		alt: 'Completed bar counter renovation at The Sentral Cebu by Alcoseba Architects and TWcon. with illuminated under-bar lighting, high stools, and exposed steel trusses',
		focus: '50% 55%',
		package: 'Commercial & Hospitality',
	},
	{
		id: 'master-suite',
		title: 'Master Suite Interiors',
		kind: 'Interior',
		year: '2021',
		scope: 'Built-in cabinetry, lighting & bedroom fit-out',
		image: workMasterSuite,
		alt: 'Completed master bedroom renovation by Alcoseba Architects featuring custom white built-in cabinetry, warm cove lighting, and wood-plank flooring',
		focus: '50% 50%',
		package: 'Architectural Interiors',
	},
	{
		id: 'lumad-siargao',
		title: 'Lumad Cafe & Restaurant',
		kind: 'Hospitality',
		year: '2021',
		scope: 'Architectural interiors & 3D perspectives · Siargao',
		image: workLumadSiargao,
		alt: '3D interior rendering of Lumad Cafe and Restaurant in Siargao by Alcoseba Architects with warm backlit timber bar counter and woven accents',
		focus: '50% 50%',
		package: 'Commercial & Hospitality',
	},
];

/** What our architectural interior scope covers from layout to turnover. */
export const interiorSheets = [
	{ code: 'I-01', title: 'Space planning & layouts', line: 'Compact condos to full family homes planned at true scale for flow and comfort' },
	{ code: 'I-02', title: 'Materials & surface finishes', line: 'Timber ceilings, stone cladding, tiles, and palettes curated as one cohesive look' },
	{ code: 'I-03', title: 'Lighting & ceiling design', line: 'Recessed timber coves, pendant fixtures, and ambient accents matched to each zone' },
	{ code: 'I-04', title: 'Built-ins & custom millwork', line: 'Wardrobes, floating consoles, bars, and study alcoves detailed for fabrication' },
	{ code: 'I-05', title: 'Renovation & site supervision', line: 'Repair works, partition framing, and contractor oversight through final turnover' },
];

/** Practice highlights, leadership, and notable collaborations verified on the Facebook page. */
export const practiceHighlights = [
	{
		quote:
			'A practicing architectural studio rooted in Banawa, Cebu City — dedicated to satisfying every client’s taste and idea of beauty across private homes, rest houses, resorts, and commercial venues.',
		name: 'Ar. Niño Dominic A. Alcoseba, UAP',
		role: 'Principal Architect · Banawa, Cebu City',
	},
	{
		quote:
			'Known for “the Art of renovation!” — from the full structural and interior overhaul of the Cong. Frasco residence to the industrial bar-lounge transformation of The Sentral Cebu with TWcon.',
		name: 'Cebu & Mandaue Renovations',
		role: 'Design, Build & Repair Works',
	},
	{
		quote:
			'Supported by structural consultants, design associates including Ar. Daryl Tumala, and a hands-on site team — delivering hospitality interiors in Siargao alongside institutional offices like IBP and Bureau of Customs.',
		name: 'Alcoseba Architects Team',
		role: 'Consultancy, Project & Construction Management',
	},
];
