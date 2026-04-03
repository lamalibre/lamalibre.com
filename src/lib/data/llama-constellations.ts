/**
 * 12 llama zodiac constellation definitions.
 * Each constellation is a base llama silhouette augmented with
 * zodiac-specific features (horns, wings, trident, etc.).
 *
 * Coordinates are relative to the constellation centre, roughly
 * spanning –55 → +35 on both axes so each figure is ~80–90 px when
 * rendered at scale = 1.
 */

export interface LlamaConstellation {
	name: string;
	/** llama zodiac pun name */
	llamaName: string;
	symbol: string;
	stars: [number, number][];
	lines: [number, number][];
	/** RGB colour derived from classical element */
	color: [number, number, number];
	/** characteristic thoughts */
	thoughts: string[];
}

/* ---- element colours ---- */
const FIRE: [number, number, number] = [255, 170, 60]; // warm amber
const EARTH: [number, number, number] = [100, 230, 130]; // soft green
const AIR: [number, number, number] = [34, 211, 238]; // ice cyan
const WATER: [number, number, number] = [170, 120, 255]; // soft violet

/* ------------------------------------------------------------------ */
/*  Shared base‑llama points  (indices 0 – 12)                       */
/* ------------------------------------------------------------------ */
const BASE_STARS: [number, number][] = [
	[12, -38], //  0  snout
	[5, -42], //  1  head
	[3, -52], //  2  ear
	[-2, -30], //  3  neck
	[-10, -25], //  4  back
	[-25, -22], //  5  rump
	[-32, -28], //  6  tail tip
	[-5, -5], //  7  chest
	[-3, 10], //  8  front knee
	[-3, 22], //  9  front hoof
	[-22, -5], // 10  hip
	[-22, 10], // 11  rear knee
	[-22, 22], // 12  rear hoof
];

const BASE_LINES: [number, number][] = [
	[0, 1], // snout–head
	[1, 2], // head–ear
	[1, 3], // head–neck
	[3, 4], // neck–back
	[4, 5], // back–rump
	[5, 6], // rump–tail
	[3, 7], // neck–chest
	[7, 8], // chest–front knee
	[8, 9], // front knee–hoof
	[5, 10], // rump–hip
	[10, 11], // hip–rear knee
	[11, 12], // rear knee–hoof
];

/* Helper: merge base with extra points / lines */
function llama(
	name: string,
	llamaName: string,
	symbol: string,
	color: [number, number, number],
	thoughts: string[],
	extraStars: [number, number][],
	extraLines: [number, number][]
): LlamaConstellation {
	return {
		name,
		llamaName,
		symbol,
		color,
		thoughts,
		stars: [...BASE_STARS, ...extraStars],
		lines: [...BASE_LINES, ...extraLines],
	};
}

/* ------------------------------------------------------------------ */
/*  The 12 zodiac llamas                                              */
/* ------------------------------------------------------------------ */

/** Aries — curled ram horns (Fire) */
const aries = llama('Aries', 'lamaries', '\u2648', FIRE, [
	'the trail is made by walking it',
	'charge first, ask the mountain later',
	'patience is just waiting to sprint',
	'a new path needs no permission',
	'fire walks with those who start',
], [
	[10, -50], [16, -56], [12, -60],
	[-2, -54], [-8, -58], [-4, -62],
], [
	[1, 13], [13, 14], [14, 15],
	[2, 16], [16, 17], [17, 18],
]);

/** Taurus — wide bull horns (Earth) */
const taurus = llama('Taurus', 'lamaurus', '\u2649', EARTH, [
	'good grass is worth the climb',
	'roots hold what ambition cannot',
	'stand where you graze',
	'steady hooves cross any ridge',
	'the field remembers who stayed',
], [
	[8, -52], [18, -58], [22, -54],
	[-4, -56], [-14, -60], [-18, -56],
], [
	[1, 13], [13, 14], [14, 15],
	[2, 16], [16, 17], [17, 18],
]);

/** Gemini — twin heads sharing one body (Air) */
const gemini = llama('Gemini', 'lamini', '\u264A', AIR, [
	'two minds see further than one',
	'talk to yourself — you might learn',
	'the echo knows a different song',
	'every thought has a twin',
	'curiosity has no singular',
], [
	[18, -44], [22, -38], [16, -54], [10, -32],
], [
	[3, 16], [16, 13], [13, 14], [13, 15],
]);

/** Cancer — crab-claw pincers on front legs (Water) */
const cancer = llama('Cancer', 'lamancer', '\u264B', WATER, [
	'the shell protects what matters',
	'home is wherever you hum',
	'tides know when to return',
	'carry your warmth with you',
	'soft hearts build strong shelters',
], [
	[4, 24], [-10, 24], [2, 28], [-8, 28],
], [
	[9, 13], [13, 15],
	[9, 14], [14, 16],
]);

/** Leo — mane rays around head (Fire) */
const leo = llama('Leo', 'lameo', '\u264C', FIRE, [
	'shine without asking who is watching',
	'the sun does not compete with lanterns',
	'lead by warmth, not by noise',
	'a mane grows from the inside',
	'every dawn is a stage',
], [
	[12, -48], [14, -42], [-6, -50], [-8, -44], [2, -56],
], [
	[1, 13], [1, 14], [1, 15], [1, 16], [1, 17],
]);

/** Virgo — feathered wings (Earth) */
const virgo = llama('Virgo', 'lamirgo', '\u264D', EARTH, [
	'the detail holds the design',
	'order is a form of kindness',
	'measure twice, spit once',
	'small corrections steer large journeys',
	'clean wool catches more light',
], [
	[-8, -32], [-18, -40], [-28, -42], [-24, -34], [-32, -36],
], [
	[4, 13], [13, 14], [14, 15], [14, 16], [16, 17],
]);

/** Libra — scales hanging from back (Air) */
const libra = llama('Libra', 'lamabra', '\u264E', AIR, [
	'balance is not standing still',
	'fairness weighs what words cannot',
	'both sides carry the truth',
	'harmony takes two ears',
	'the centre holds quietly',
], [
	[-10, -32], [-2, -34], [-18, -34],
	[-2, -28], [-18, -28], [2, -28], [-22, -28],
], [
	[4, 13], [13, 14], [13, 15],
	[14, 16], [16, 18],
	[15, 17], [17, 19],
]);

/** Scorpio — curled scorpion tail (Water) */
const scorpio = llama('Scorpio', 'scorpilama', '\u264F', WATER, [
	'still water runs through stone',
	'trust is earned in silence',
	'depth is not darkness',
	'the sting protects the tender',
	'transform or the river will',
], [
	[-36, -24], [-40, -18], [-38, -12], [-42, -10],
], [
	[6, 13], [13, 14], [14, 15], [15, 16],
]);

/** Sagittarius — bow and arrow (Fire) */
const sagittarius = llama('Sagittarius', 'spittarius', '\u2650', FIRE, [
	'aim past what you can see',
	'the arrow does not look back',
	'wander with purpose',
	'every horizon hides another',
	'spit far, dream farther',
], [
	[-8, -18], [-14, -10], [-8, -2], [-30, -10],
], [
	[13, 14], [14, 15],
	[4, 14],
	[14, 16],
]);

/** Capricorn — goat horns + fish tail (Earth) */
const capricorn = llama('Capricorn', 'lamacorn', '\u2651', EARTH, [
	'the summit rewards the slow',
	'structure is freedom in disguise',
	'climb with what you have',
	'the mountain does not hurry',
	'discipline is a quiet friend',
], [
	[8, -52], [14, -58], [-2, -56], [-8, -62],
	[-36, -22], [-36, -32],
], [
	[1, 13], [13, 14],
	[2, 15], [15, 16],
	[6, 17], [6, 18],
]);

/** Aquarius — water stream from mouth (Air) */
const aquarius = llama('Aquarius', 'lamaquarius', '\u2652', AIR, [
	'pour what others are afraid to share',
	'the stream invents the path',
	'strange ideas water dry fields',
	'connection flows, it is not built',
	'tomorrow is already thirsty',
], [
	[18, -36], [26, -38], [32, -34],
	[38, -36], [24, -32], [34, -30],
], [
	[0, 13], [13, 14], [14, 15], [15, 16],
	[14, 17], [15, 18],
]);

/** Pisces — fish tail replacing hind legs (Water) */
const pisces = llama('Pisces', 'lamasces', '\u2653', WATER, [
	'dreams are the deep pasture',
	'swim between what is and what could be',
	'the current knows your name',
	'feel first, understand later',
	'two worlds share one heartbeat',
], [
	[-26, -2], [-32, -8], [-32, 4],
	[-28, 8], [-36, -4], [-36, 8],
], [
	[5, 13], [13, 14], [13, 15], [14, 17], [15, 16], [16, 18],
]);

/* ------------------------------------------------------------------ */
/*  Export                                                            */
/* ------------------------------------------------------------------ */

export const LLAMA_CONSTELLATIONS: LlamaConstellation[] = [
	aries,
	taurus,
	gemini,
	cancer,
	leo,
	virgo,
	libra,
	scorpio,
	sagittarius,
	capricorn,
	aquarius,
	pisces,
];
