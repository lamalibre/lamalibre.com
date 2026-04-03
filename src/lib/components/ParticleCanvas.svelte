<script lang="ts">
	import { LLAMA_CONSTELLATIONS } from '$lib/data/llama-constellations';

	let canvas: HTMLCanvasElement;

	/* ---- ambient particles ---- */

	interface Particle {
		x: number;
		y: number;
		vx: number;
		vy: number;
		r: number;
	}

	/* ---- 3D star with spring-back physics ---- */

	interface Star3D {
		x: number;
		y: number;
		z: number;
		vx: number;
		vy: number;
		vz: number;
		hx: number;
		hy: number;
		hz: number;
		tx: number;
		ty: number;
		tz: number;
		sphereR: number;
	}

	/* ---- floating constellation ---- */

	interface FloatingConstellation {
		defIdx: number;
		x: number;
		y: number;
		speed: number;
		angle: number;
		curving: boolean;
		curveProgress: number;
		curveDuration: number;
		curveStartAngle: number;
		curveTargetAngle: number;
		rotX: number;
		rotY: number;
		rotVX: number;
		rotVY: number;
		baseScale: number;
		opacity: number;
		stars3d: Star3D[];
		hoverIntensity: number;
		/** gathering: saved position to return to */
		gatherHomeX: number;
		gatherHomeY: number;
		gatherHomeAngle: number;
		/** gathering: velocity for physics-based movement */
		gatherVX: number;
		gatherVY: number;
		/** explicit gather target position (computed with two-ring logic) */
		gatherTargetX: number;
		gatherTargetY: number;
		/** index into thoughts array, picked when hover begins */
		thoughtIdx: number;
		/** was hovered last frame (to detect hover start) */
		wasHovered: boolean;
		/** wink: 0 = idle, ramps to 1 and back — brief glow pulse */
		winkIntensity: number;
	}

	/* ---- star physics constants ---- */
	const STAR_SPHERE_MIN = 4;
	const STAR_SPHERE_MAX = 7;
	const STAR_MAX_SPEED = 0.08;
	const STAR_ACCEL = 0.002;
	const STAR_ARRIVAL = 0.8;
	const HOVER_ACCEL = 0.008;
	const HOVER_MAX_SPEED = 0.18;
	const HOVER_HIT_RADIUS = 70;
	const HOVER_RAMP_UP = 0.012;
	const HOVER_RAMP_DOWN = 0.006;

	/* ---- responsive scale: 1.0 at 1440px+, scales down on smaller screens ---- */
	const DESKTOP_WIDTH = 1440;
	let screenScale = 1;
	function updateScreenScale() {
		screenScale = Math.min(1, window.innerWidth / DESKTOP_WIDTH);
	}

	/* ---- constellation movement constants ---- */
	const MOVE_SPEED_MIN = 0.15;
	const MOVE_SPEED_MAX = 0.3;
	const WALL_MARGIN = 60;
	const AVOID_DISTANCE = 160;
	const CURVE_DURATION_MIN = 80;
	const CURVE_DURATION_MAX = 140;

	/* ---- 3D rotation constants ---- */
	const ROT_IDLE_MIN = 0.0003;
	const ROT_IDLE_MAX = 0.0008;
	const ROT_DAMPING = 0.995;
	const ROT_BOUNCE_IMPULSE = 0.008;
	const FOCAL_LENGTH = 250;
	const ROT_MAX_TILT = 0.7;

	/* ---- gathering constants (base values, scaled by screenScale) ---- */
	const GATHER_RADIUS_BASE = 340;
	const GATHER_RADIUS_2_BASE = 520;
	const GATHER_MARGIN = 50;
	const GATHER_ACCEL = 0.12;
	const GATHER_MAX_SPEED = 3.5;
	const GATHER_DAMPING = 0.94;
	const GATHER_ARRIVAL = 3;

	/* ---- wink constants ---- */
	/** wink interval range in frames (~5–10 sec at 60fps) */
	const WINK_INTERVAL_MIN = 300;
	const WINK_INTERVAL_MAX = 600;
	/** how many frames the wink lasts (ramp up + hold + ramp down) */
	const WINK_DURATION = 90;
	/** glow multiplier at peak wink */
	const WINK_GLOW_FACTOR = 2;

	let particles: Particle[] = [];
	let constellations: FloatingConstellation[] = [];
	const MOUSE_OFFSCREEN = -9999;

	let ctx: CanvasRenderingContext2D | null = null;
	let animId = 0;
	let mouseX = MOUSE_OFFSCREEN;
	let mouseY = MOUSE_OFFSCREEN;
	/** frames until next wink */
	let winkCountdown = Math.round(rand(WINK_INTERVAL_MIN, WINK_INTERVAL_MAX));
	/** index of currently winking constellation, -1 = none */
	let winkIdx = -1;
	/** current frame within the wink */
	let winkFrame = 0;

	/** Index of the constellation at circle centre, -1 = idle */
	let gatherIdx = -1;
	/** True when constellations are flying back to their saved positions */
	let gatherReturning = false;
	/** True when gathering was initiated by touch (dismiss on tap/scroll, not hover-out) */
	let gatherByTouch = false;

	function rand(lo: number, hi: number) {
		return lo + Math.random() * (hi - lo);
	}

	function randomInSphere(radius: number): [number, number, number] {
		let x: number, y: number, z: number, lenSq: number;
		do {
			x = (Math.random() * 2 - 1) * radius;
			y = (Math.random() * 2 - 1) * radius;
			z = (Math.random() * 2 - 1) * radius;
			lenSq = x * x + y * y + z * z;
		} while (lenSq > radius * radius);
		return [x, y, z];
	}

	function normAngle(a: number): number {
		while (a > Math.PI) a -= Math.PI * 2;
		while (a < -Math.PI) a += Math.PI * 2;
		return a;
	}

	function smoothstep(t: number): number {
		return t * t * (3 - 2 * t);
	}

	function resize() {
		if (!canvas) return;
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		updateScreenScale();
	}

	function initParticles() {
		const count = Math.min(50, Math.floor((window.innerWidth * window.innerHeight) / 25000));
		particles = [];
		for (let i = 0; i < count; i++) {
			particles.push({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				vx: (Math.random() - 0.5) * 0.12,
				vy: (Math.random() - 0.5) * 0.12,
				r: Math.random() * 1.5 + 0.5
			});
		}
	}

	function initConstellations() {
		const w = canvas.width;
		const h = canvas.height;
		gatherIdx = -1;
		gatherReturning = false;
		gatherByTouch = false;
		constellations = LLAMA_CONSTELLATIONS.map((def, i) => {
			const cols = 4;
			const rows = 3;
			const col = i % cols;
			const row = Math.floor(i / cols);
			const cellW = w / cols;
			const cellH = h / rows;

			const stars3d: Star3D[] = def.stars.map((s) => {
				const sphereR = rand(STAR_SPHERE_MIN, STAR_SPHERE_MAX);
				const [ox, oy, oz] = randomInSphere(sphereR);
				const [tx, ty, tz] = randomInSphere(sphereR);
				return {
					x: s[0] + ox, y: s[1] + oy, z: oz,
					vx: 0, vy: 0, vz: 0,
					hx: s[0], hy: s[1], hz: 0,
					tx: s[0] + tx, ty: s[1] + ty, tz: tz,
					sphereR
				};
			});

			const angle = Math.random() * Math.PI * 2;
			const startX = cellW * (col + 0.5) + (Math.random() - 0.5) * cellW * 0.3;
			const startY = cellH * (row + 0.5) + (Math.random() - 0.5) * cellH * 0.3;

			return {
				defIdx: i,
				x: startX,
				y: startY,
				speed: rand(MOVE_SPEED_MIN, MOVE_SPEED_MAX),
				angle,
				curving: false,
				curveProgress: 0,
				curveDuration: 0,
				curveStartAngle: 0,
				curveTargetAngle: 0,
				rotX: rand(-ROT_MAX_TILT, ROT_MAX_TILT),
				rotY: rand(-ROT_MAX_TILT, ROT_MAX_TILT),
				rotVX: rand(ROT_IDLE_MIN, ROT_IDLE_MAX) * (Math.random() < 0.5 ? 1 : -1),
				rotVY: rand(ROT_IDLE_MIN, ROT_IDLE_MAX) * (Math.random() < 0.5 ? 1 : -1),
				baseScale: rand(0.9, 1.3) * screenScale,
				opacity: rand(0.08, 0.14),
				stars3d,
				hoverIntensity: 0,
				gatherHomeX: startX,
				gatherHomeY: startY,
				gatherHomeAngle: angle,
				gatherVX: 0,
				gatherVY: 0,
				gatherTargetX: 0,
				gatherTargetY: 0,
				thoughtIdx: Math.floor(Math.random() * def.thoughts.length),
				wasHovered: false,
				winkIntensity: 0
			};
		});
	}

	/* ---- wall bounce ---- */
	function bounceWalls(c: FloatingConstellation, w: number, h: number) {
		let bounced = false;
		const vx = Math.cos(c.angle);
		const vy = Math.sin(c.angle);

		if (c.x < WALL_MARGIN && vx < 0) {
			c.angle = Math.PI - c.angle;
			bounced = true;
		} else if (c.x > w - WALL_MARGIN && vx > 0) {
			c.angle = Math.PI - c.angle;
			bounced = true;
		}
		if (c.y < WALL_MARGIN && vy < 0) {
			c.angle = -c.angle;
			bounced = true;
		} else if (c.y > h - WALL_MARGIN && vy > 0) {
			c.angle = -c.angle;
			bounced = true;
		}
		if (bounced) {
			c.angle = normAngle(c.angle);
			c.curving = false;
			c.rotVX += (Math.random() - 0.5) * ROT_BOUNCE_IMPULSE * 2;
			c.rotVY += (Math.random() - 0.5) * ROT_BOUNCE_IMPULSE * 2;
		}
	}

	/* ---- collision avoidance ---- */
	function avoidCollisions() {
		for (let i = 0; i < constellations.length; i++) {
			const a = constellations[i]!;
			if (a.curving) continue;
			for (let j = 0; j < constellations.length; j++) {
				if (i === j) continue;
				const b = constellations[j]!;
				const dx = b.x - a.x;
				const dy = b.y - a.y;
				const dist = Math.sqrt(dx * dx + dy * dy);
				if (dist < AVOID_DISTANCE * screenScale) {
					const towardB = Math.atan2(dy, dx);
					const headingDiff = normAngle(a.angle - towardB);
					if (Math.abs(headingDiff) < Math.PI / 2) {
						const perpCW = normAngle(towardB + Math.PI / 2);
						const perpCCW = normAngle(towardB - Math.PI / 2);
						const diffCW = Math.abs(normAngle(perpCW - a.angle));
						const diffCCW = Math.abs(normAngle(perpCCW - a.angle));
						const escapeAngle = diffCW < diffCCW ? perpCW : perpCCW;
						const jitter = rand(-0.5, 0.5);
						a.curving = true;
						a.curveProgress = 0;
						a.curveDuration = Math.round(rand(CURVE_DURATION_MIN, CURVE_DURATION_MAX));
						a.curveStartAngle = a.angle;
						a.curveTargetAngle = normAngle(escapeAngle + jitter);
						a.rotVX += (Math.random() - 0.5) * ROT_BOUNCE_IMPULSE;
						a.rotVY += (Math.random() - 0.5) * ROT_BOUNCE_IMPULSE;
						break;
					}
				}
			}
		}
	}

	/* ---- normal movement ---- */
	function moveConstellation(c: FloatingConstellation) {
		if (c.curving) {
			c.curveProgress++;
			const t = Math.min(c.curveProgress / c.curveDuration, 1);
			const eased = smoothstep(t);
			const diff = normAngle(c.curveTargetAngle - c.curveStartAngle);
			c.angle = normAngle(c.curveStartAngle + diff * eased);
			if (t >= 1) c.curving = false;
		}
		const moveFactor = 1 - c.hoverIntensity;
		c.x += Math.cos(c.angle) * c.speed * moveFactor;
		c.y += Math.sin(c.angle) * c.speed * moveFactor;
	}

	/* ---- gathering: physics-based move toward a target ---- */
	function moveTowardTarget(c: FloatingConstellation, tx: number, ty: number): boolean {
		const dx = tx - c.x;
		const dy = ty - c.y;
		const dist = Math.sqrt(dx * dx + dy * dy);

		if (dist > 0.5) {
			// Accelerate toward target
			const ax = (dx / dist) * GATHER_ACCEL;
			const ay = (dy / dist) * GATHER_ACCEL;
			c.gatherVX += ax;
			c.gatherVY += ay;
			// Cap speed
			const spd = Math.sqrt(c.gatherVX ** 2 + c.gatherVY ** 2);
			if (spd > GATHER_MAX_SPEED) {
				c.gatherVX = (c.gatherVX / spd) * GATHER_MAX_SPEED;
				c.gatherVY = (c.gatherVY / spd) * GATHER_MAX_SPEED;
			}
		}

		// Damping for smooth deceleration near target
		c.gatherVX *= GATHER_DAMPING;
		c.gatherVY *= GATHER_DAMPING;

		c.x += c.gatherVX;
		c.y += c.gatherVY;

		return dist < GATHER_ARRIVAL && Math.sqrt(c.gatherVX ** 2 + c.gatherVY ** 2) < 0.3;
	}

	/** Check if a point is inside the viewport with margin */
	function isVisible(px: number, py: number): boolean {
		return (
			px > GATHER_MARGIN && px < canvas.width - GATHER_MARGIN &&
			py > GATHER_MARGIN && py < canvas.height - GATHER_MARGIN
		);
	}

	/* ---- activate gathering with two-ring layout ---- */
	function startGathering(centerIdx: number) {
		gatherIdx = centerIdx;
		gatherReturning = false;
		const center = constellations[centerIdx]!;
		const totalSlots = constellations.length - 1;

		// Snapshot positions
		for (const c of constellations) {
			c.gatherHomeX = c.x;
			c.gatherHomeY = c.y;
			c.gatherHomeAngle = c.angle;
			c.gatherVX = 0;
			c.gatherVY = 0;
			c.gatherTargetX = 0;
			c.gatherTargetY = 0;
		}

		// Generate ring 1 positions and check visibility
		const ring1: { x: number; y: number; visible: boolean }[] = [];
		for (let s = 0; s < totalSlots; s++) {
			const [x, y] = getCircleTarget(center.x, center.y, s, totalSlots);
			ring1.push({ x, y, visible: isVisible(x, y) });
		}

		// Collect all target positions: visible ring 1 slots kept, overflow goes to ring 2
		const targets: [number, number][] = [];
		const overflowCount = ring1.filter((p) => !p.visible).length;

		// Add visible ring 1 positions
		for (const p of ring1) {
			if (p.visible) targets.push([p.x, p.y]);
		}

		// For overflow: find the visible arc of ring 2 and distribute evenly
		const r2 = GATHER_RADIUS_2_BASE * screenScale;
		if (overflowCount > 0) {
			const visibleAngles: number[] = [];
			const steps = 360;
			for (let i = 0; i < steps; i++) {
				const angle = (i / steps) * Math.PI * 2;
				const x = center.x + Math.cos(angle) * r2;
				const y = center.y + Math.sin(angle) * r2;
				if (isVisible(x, y)) visibleAngles.push(angle);
			}

			if (visibleAngles.length > 0) {
				for (let i = 0; i < overflowCount; i++) {
					const idx = Math.min(
						Math.floor((i + 0.5) * visibleAngles.length / overflowCount),
						visibleAngles.length - 1
					);
					const angle = visibleAngles[idx]!;
					targets.push([
						center.x + Math.cos(angle) * r2,
						center.y + Math.sin(angle) * r2
					]);
				}
			} else {
				// Fallback: if ring 2 is fully off-screen too, pack tightly on visible side
				const rFallback = GATHER_RADIUS_BASE * screenScale * 0.6;
				for (let i = 0; i < overflowCount; i++) {
					const angle = ((i + 0.5) / overflowCount) * Math.PI * 2;
					targets.push([
						center.x + Math.cos(angle) * rFallback,
						center.y + Math.sin(angle) * rFallback
					]);
				}
			}
		}

		// Collect satellite indices
		const satellites: number[] = [];
		for (let i = 0; i < constellations.length; i++) {
			if (i !== centerIdx) satellites.push(i);
		}

		// Greedy assignment: farthest satellite → nearest available target
		const usedTargets = new Set<number>();
		satellites.sort((a, b) => {
			const ca = constellations[a]!;
			const cb = constellations[b]!;
			const da = (ca.x - center.x) ** 2 + (ca.y - center.y) ** 2;
			const db = (cb.x - center.x) ** 2 + (cb.y - center.y) ** 2;
			return db - da;
		});

		for (const si of satellites) {
			const c = constellations[si]!;
			let bestIdx = 0;
			let bestDist = Infinity;
			for (let t = 0; t < targets.length; t++) {
				if (usedTargets.has(t)) continue;
				const [tx, ty] = targets[t]!;
				const d = (c.x - tx) ** 2 + (c.y - ty) ** 2;
				if (d < bestDist) {
					bestDist = d;
					bestIdx = t;
				}
			}
			const [tx, ty] = targets[bestIdx]!;
			c.gatherTargetX = tx;
			c.gatherTargetY = ty;
			usedTargets.add(bestIdx);
		}
	}

	/* ---- release gathering ---- */
	function startReturning() {
		gatherReturning = true;
		// Reset gather velocities for the return trip
		for (const c of constellations) {
			c.gatherVX = 0;
			c.gatherVY = 0;
		}
	}

	/* ---- compute circle positions around centre ---- */
	function getCircleTarget(centerX: number, centerY: number, slotIdx: number, totalSlots: number): [number, number] {
		const r = GATHER_RADIUS_BASE * screenScale;
		const angle = (slotIdx / totalSlots) * Math.PI * 2 - Math.PI / 2;
		return [
			centerX + Math.cos(angle) * r,
			centerY + Math.sin(angle) * r
		];
	}

	function updateStarPhysics(s: Star3D, hoverT: number) {
		const goalX = s.tx + (s.hx - s.tx) * hoverT;
		const goalY = s.ty + (s.hy - s.ty) * hoverT;
		const goalZ = s.tz + (s.hz - s.tz) * hoverT;

		const dx = goalX - s.x;
		const dy = goalY - s.y;
		const dz = goalZ - s.z;
		const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

		if (dist > 0.001) {
			const accel = hoverT > 0.1 ? HOVER_ACCEL : STAR_ACCEL;
			const maxSpd = hoverT > 0.1 ? HOVER_MAX_SPEED : STAR_MAX_SPEED;
			const ax = (dx / dist) * accel;
			const ay = (dy / dist) * accel;
			const az = (dz / dist) * accel;
			s.vx += ax;
			s.vy += ay;
			s.vz += az;
			const spd = Math.sqrt(s.vx * s.vx + s.vy * s.vy + s.vz * s.vz);
			if (spd > maxSpd) {
				const scale = maxSpd / spd;
				s.vx *= scale;
				s.vy *= scale;
				s.vz *= scale;
			}
		}

		s.vx *= 0.97;
		s.vy *= 0.97;
		s.vz *= 0.97;
		s.x += s.vx;
		s.y += s.vy;
		s.z += s.vz;

		if (hoverT < 0.1) {
			const toTarget = Math.sqrt(
				(s.x - s.tx) ** 2 + (s.y - s.ty) ** 2 + (s.z - s.tz) ** 2
			);
			if (toTarget < STAR_ARRIVAL) {
				const [ox, oy, oz] = randomInSphere(s.sphereR);
				s.tx = s.hx + ox;
				s.ty = s.hy + oy;
				s.tz = oz;
			}
		}
	}

	function rotate3D(
		px: number, py: number, pz: number,
		cosX: number, sinX: number,
		cosY: number, sinY: number
	): [number, number, number] {
		const y1 = py * cosX - pz * sinX;
		const z1 = py * sinX + pz * cosX;
		const x2 = px * cosY + z1 * sinY;
		const z2 = -px * sinY + z1 * cosY;
		const persp = FOCAL_LENGTH / (FOCAL_LENGTH + z2);
		return [x2 * persp, y1 * persp, z2];
	}

	function drawConstellation(c: FloatingConstellation, forceHover: boolean) {
		if (!ctx) return;

		const def = LLAMA_CONSTELLATIONS[c.defIdx]!;
		const [cr, cg, cb] = def.color;

		/* ---- hover detection ---- */
		if (forceHover) {
			// During gathering: force all constellations to full brightness
			c.hoverIntensity = Math.min(1, c.hoverIntensity + HOVER_RAMP_UP * 3);
		} else {
			const dx = mouseX - c.x;
			const dy = mouseY - c.y;
			const mouseDist = Math.sqrt(dx * dx + dy * dy);
			if (mouseDist < HOVER_HIT_RADIUS * screenScale) {
				c.hoverIntensity = Math.min(1, c.hoverIntensity + HOVER_RAMP_UP);
				// Cancel wink if user hovers this constellation
				if (winkIdx === c.defIdx) {
					c.winkIntensity = 0;
					winkIdx = -1;
				}
			} else {
				c.hoverIntensity = Math.max(0, c.hoverIntensity - HOVER_RAMP_DOWN);
			}
		}

		/* ---- update star physics ---- */
		for (const s of c.stars3d) {
			updateStarPhysics(s, c.hoverIntensity);
		}

		/* ---- update 3D rotation ---- */
		if (c.hoverIntensity > 0.01) {
			c.rotX = normAngle(c.rotX);
			c.rotY = normAngle(c.rotY);
			const pullStrength = c.hoverIntensity * 0.04;
			c.rotX += (-c.rotX) * pullStrength;
			c.rotY += (-c.rotY) * pullStrength;
			c.rotVX *= 1 - c.hoverIntensity * 0.08;
			c.rotVY *= 1 - c.hoverIntensity * 0.08;
		} else {
			c.rotVX *= ROT_DAMPING;
			c.rotVY *= ROT_DAMPING;
			if (Math.abs(c.rotVX) < ROT_IDLE_MIN) {
				c.rotVX = ROT_IDLE_MIN * Math.sign(c.rotVX || 1);
			}
			if (Math.abs(c.rotVY) < ROT_IDLE_MIN) {
				c.rotVY = ROT_IDLE_MIN * Math.sign(c.rotVY || 1);
			}
		}
		c.rotX += c.rotVX;
		c.rotY += c.rotVY;

		c.rotX = normAngle(c.rotX);
		c.rotY = normAngle(c.rotY);
		if (c.rotX > ROT_MAX_TILT) { c.rotX = ROT_MAX_TILT; c.rotVX = -Math.abs(c.rotVX); }
		if (c.rotX < -ROT_MAX_TILT) { c.rotX = -ROT_MAX_TILT; c.rotVX = Math.abs(c.rotVX); }
		if (c.rotY > ROT_MAX_TILT) { c.rotY = ROT_MAX_TILT; c.rotVY = -Math.abs(c.rotVY); }
		if (c.rotY < -ROT_MAX_TILT) { c.rotY = -ROT_MAX_TILT; c.rotVY = Math.abs(c.rotVY); }

		const cosX = Math.cos(c.rotX);
		const sinX = Math.sin(c.rotX);
		const cosY = Math.cos(c.rotY);
		const sinY = Math.sin(c.rotY);

		/* ---- glow-driven scale ---- */
		let totalGlow = 0;
		for (const s of c.stars3d) {
			const dh = Math.sqrt(
				(s.x - s.hx) ** 2 + (s.y - s.hy) ** 2 + (s.z - s.hz) ** 2
			);
			totalGlow += Math.max(0, 1 - dh / s.sphereR);
		}
		const avgGlow = c.stars3d.length > 0 ? totalGlow / c.stars3d.length : 0;
		const scale = c.baseScale + avgGlow * 0.35;

		ctx.save();
		ctx.translate(c.x, c.y);
		ctx.scale(scale, scale);

		function starPos(idx: number): { sx: number; sy: number; glow: number; depth: number } {
			const s = c.stars3d[idx];
			if (!s) return { sx: 0, sy: 0, glow: 0, depth: 0 };
			const dh = Math.sqrt(
				(s.x - s.hx) ** 2 + (s.y - s.hy) ** 2 + (s.z - s.hz) ** 2
			);
			const glow = Math.max(0, 1 - dh / s.sphereR);
			const [px, py, pz] = rotate3D(s.x, s.y, s.z, cosX, sinX, cosY, sinY);
			const maxZ = STAR_SPHERE_MAX + 60;
			const depth = 0.5 + (pz / (maxZ * 2));
			return { sx: px, sy: py, glow, depth };
		}

		/* ---- draw lines ---- */
		const lineWink = 1 + c.winkIntensity * (WINK_GLOW_FACTOR - 1) * 0.5;
		for (const [a, b] of def.lines) {
			const sa = starPos(a);
			const sb = starPos(b);
			const lineGlow = (sa.glow + sb.glow) / 2;
			const lineAlpha = (
				c.opacity * (0.1 + lineGlow * 0.15) +
				c.hoverIntensity * 0.1
			) * lineWink;
			ctx.beginPath();
			ctx.moveTo(sa.sx, sa.sy);
			ctx.lineTo(sb.sx, sb.sy);
			ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(lineAlpha, 0.2)})`;
			ctx.lineWidth = 0.3 + lineGlow * 0.3 + c.hoverIntensity * 0.2;
			ctx.stroke();
		}

		/* ---- draw stars ---- */
		// Wink multiplier: 1.0 normally, up to WINK_GLOW_FACTOR at peak
		const winkMul = 1 + c.winkIntensity * (WINK_GLOW_FACTOR - 1);

		for (let i = 0; i < c.stars3d.length; i++) {
			const { sx, sy, glow, depth } = starPos(i);
			const depthScale = 0.7 + depth * 0.6;
			const glowCurve = glow * glow * glow;
			const starAlpha = (
				c.opacity * (0.16 + glowCurve * 0.55) +
				c.hoverIntensity * 0.275
			) * winkMul;

			const glowR = (2.0 + glow * 2.25 + c.hoverIntensity * 1.5) * depthScale * (1 + c.winkIntensity * 0.3);
			ctx.beginPath();
			ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
			ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(starAlpha * 0.225, 0.35)})`;
			ctx.fill();

			const coreR = (0.8 + glow * 0.9 + c.hoverIntensity * 0.55) * depthScale * (1 + c.winkIntensity * 0.2);
			ctx.beginPath();
			ctx.arc(sx, sy, coreR, 0, Math.PI * 2);
			ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${Math.min(starAlpha * 1.0, 0.6)})`;
			ctx.fill();
		}

		/* ---- pick new thought when hover begins ---- */
		const isHovered = c.hoverIntensity > 0.1;
		if (isHovered && !c.wasHovered) {
			c.thoughtIdx = Math.floor(Math.random() * def.thoughts.length);
		}
		c.wasHovered = isHovered;

		/* ---- hover label + thought ---- */
		if (c.hoverIntensity > 0.8) {
			const labelAlpha = (c.hoverIntensity - 0.8) / 0.2;
			ctx.font = '10px monospace';
			ctx.textAlign = 'center';
			ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${labelAlpha * 0.4})`;
			ctx.fillText(`${def.symbol} ${def.llamaName}`, 0, 38);
			// Thought — smaller, more transparent
			const thought = def.thoughts[c.thoughtIdx] ?? def.thoughts[0] ?? '';
			ctx.font = '8px monospace';
			ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${labelAlpha * 0.22})`;
			ctx.fillText(thought, 0, 50);
		}

		ctx.restore();
	}

	function animate() {
		if (!ctx) return;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		const w = canvas.width;
		const h = canvas.height;
		const maxDist = 140;

		/* ---- particles ---- */
		for (const p of particles) {
			p.x += p.vx;
			p.y += p.vy;
			if (p.x < 0) p.x = w;
			if (p.x > w) p.x = 0;
			if (p.y < 0) p.y = h;
			if (p.y > h) p.y = 0;
			ctx.beginPath();
			ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
			ctx.fillStyle = 'rgba(34, 211, 238, 0.12)';
			ctx.fill();
		}

		for (let i = 0; i < particles.length; i++) {
			for (let j = i + 1; j < particles.length; j++) {
				const a = particles[i]!;
				const b = particles[j]!;
				const dx = a.x - b.x;
				const dy = a.y - b.y;
				const dist = Math.sqrt(dx * dx + dy * dy);
				if (dist < maxDist) {
					const opacity = (1 - dist / maxDist) * 0.06;
					ctx.beginPath();
					ctx.moveTo(a.x, a.y);
					ctx.lineTo(b.x, b.y);
					ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
					ctx.lineWidth = 0.5;
					ctx.stroke();
				}
			}
		}

		/* ---- wink timer ---- */
		if (winkIdx >= 0) {
			// Active wink: advance and compute intensity (sine bell curve)
			winkFrame++;
			const t = winkFrame / WINK_DURATION;
			if (t >= 1) {
				// Wink finished
				constellations[winkIdx]!.winkIntensity = 0;
				winkIdx = -1;
				winkCountdown = Math.round(rand(WINK_INTERVAL_MIN, WINK_INTERVAL_MAX));
			} else {
				// Smooth bell: sin(0..π) → 0..1..0
				constellations[winkIdx]!.winkIntensity = Math.sin(t * Math.PI);
			}
		} else if (gatherIdx < 0) {
			// Only tick countdown in normal mode (not during gathering)
			winkCountdown--;
			if (winkCountdown <= 0) {
				// Pick a random constellation that isn't currently hovered
				const candidates = constellations
					.map((c, i) => ({ i, hover: c.hoverIntensity }))
					.filter((c) => c.hover < 0.1);
				if (candidates.length > 0) {
					winkIdx = candidates[Math.floor(Math.random() * candidates.length)]!.i;
					winkFrame = 0;
				} else {
					// All hovered somehow — try again soon
					winkCountdown = 60;
				}
			}
		}

		/* ---- llama constellations ---- */
		const isGathering = gatherIdx >= 0 && !gatherReturning;
		const isReturning = gatherIdx >= 0 && gatherReturning;

		if (isGathering) {
			const center = constellations[gatherIdx]!;

			// Check if mouse still near centre — skip for touch (dismissed explicitly)
			let shouldReturn = false;
			if (!gatherByTouch) {
				const dx = mouseX - center.x;
				const dy = mouseY - center.y;
				const mouseDist = Math.sqrt(dx * dx + dy * dy);
				if (mouseDist > HOVER_HIT_RADIUS * screenScale * 1.5) {
					shouldReturn = true;
				}
			}
			if (shouldReturn) {
				startReturning();
			} else {
				// Move satellites toward their assigned target positions
				for (let i = 0; i < constellations.length; i++) {
					if (i === gatherIdx) continue;
					const c = constellations[i]!;
					moveTowardTarget(c, c.gatherTargetX, c.gatherTargetY);
				}
				// Centre stays put
				center.gatherVX = 0;
				center.gatherVY = 0;
			}

			// Draw all with forced hover
			for (const c of constellations) {
				drawConstellation(c, true);
			}
		} else if (isReturning) {
			// Move all constellations back to their saved home positions
			let allHome = true;
			for (const c of constellations) {
				const arrived = moveTowardTarget(c, c.gatherHomeX, c.gatherHomeY);
				if (!arrived) allHome = false;
			}

			if (allHome) {
				// Restore normal movement state
				for (const c of constellations) {
					c.angle = c.gatherHomeAngle;
					c.gatherVX = 0;
					c.gatherVY = 0;
				}
				gatherIdx = -1;
				gatherReturning = false;
				gatherByTouch = false;
			}

			// Draw — don't force hover, let it decay naturally
			for (const c of constellations) {
				drawConstellation(c, false);
			}
		} else {
			// Normal mode
			avoidCollisions();
			for (const c of constellations) {
				bounceWalls(c, w, h);
				moveConstellation(c);
				drawConstellation(c, false);
			}
		}

		animId = requestAnimationFrame(animate);
	}

	/* ---- mouse handlers ---- */

	function onMouseMove(e: MouseEvent) {
		mouseX = e.clientX;
		mouseY = e.clientY;
	}

	function onMouseLeave() {
		mouseX = MOUSE_OFFSCREEN;
		mouseY = MOUSE_OFFSCREEN;
	}

	function onDblClick(e: MouseEvent) {
		// Prevent text selection on double-click
		e.preventDefault();
		for (let i = 0; i < constellations.length; i++) {
			const c = constellations[i]!;
			if (c.hoverIntensity > 0.9) {
				if (gatherIdx === i) {
					startReturning();
				} else if (gatherIdx < 0) {
					startGathering(i);
				}
				return;
			}
		}
	}

	/* ---- touch handlers ---- */

	const DOUBLE_TAP_MS = 350;
	let lastTapTime = 0;
	let touchEndTimer = 0;

	function onTouchStart(e: TouchEvent) {
		const touch = e.touches[0];
		if (!touch) return;

		// Clear any pending touch-end fade
		if (touchEndTimer) {
			clearTimeout(touchEndTimer);
			touchEndTimer = 0;
		}

		// If touch-gathering is active, any tap dismisses it
		if (gatherByTouch && gatherIdx >= 0 && !gatherReturning) {
			startReturning();
			gatherByTouch = false;
			lastTapTime = 0;
			return;
		}

		mouseX = touch.clientX;
		mouseY = touch.clientY;

		// Double-tap detection
		const now = Date.now();
		if (now - lastTapTime < DOUBLE_TAP_MS) {
			// Mark as touch-initiated before triggering gather
			gatherByTouch = true;
			onDblClick();
			lastTapTime = 0;
		} else {
			lastTapTime = now;
		}
	}

	function onTouchMove(e: TouchEvent) {
		// Scroll during touch-gathering dismisses it
		if (gatherByTouch && gatherIdx >= 0 && !gatherReturning) {
			startReturning();
			gatherByTouch = false;
			return;
		}

		const touch = e.touches[0];
		if (!touch) return;
		mouseX = touch.clientX;
		mouseY = touch.clientY;
	}

	function onTouchEnd() {
		// Don't clear mouse position during touch-gathering (stays until dismissed)
		if (gatherByTouch && gatherIdx >= 0) return;

		// Brief delay so hover ramp-down animates naturally
		touchEndTimer = window.setTimeout(() => {
			mouseX = MOUSE_OFFSCREEN;
			mouseY = MOUSE_OFFSCREEN;
			touchEndTimer = 0;
		}, 800);
	}

	$effect(() => {
		if (!canvas) return;
		ctx = canvas.getContext('2d');
		resize();
		initParticles();
		initConstellations();
		animate();

		const onResize = () => {
			resize();
			initParticles();
			initConstellations();
		};
		window.addEventListener('resize', onResize);
		window.addEventListener('mousemove', onMouseMove);
		window.addEventListener('mouseleave', onMouseLeave);
		window.addEventListener('dblclick', onDblClick);
		window.addEventListener('touchstart', onTouchStart, { passive: true });
		window.addEventListener('touchmove', onTouchMove, { passive: true });
		window.addEventListener('touchend', onTouchEnd);
		return () => {
			cancelAnimationFrame(animId);
			window.removeEventListener('resize', onResize);
			window.removeEventListener('mousemove', onMouseMove);
			window.removeEventListener('mouseleave', onMouseLeave);
			window.removeEventListener('dblclick', onDblClick);
			window.removeEventListener('touchstart', onTouchStart);
			window.removeEventListener('touchmove', onTouchMove);
			window.removeEventListener('touchend', onTouchEnd);
		};
	});
</script>

<canvas bind:this={canvas} class="fixed inset-0 z-0 pointer-events-none" aria-hidden="true"></canvas>
