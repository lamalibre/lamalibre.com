<script lang="ts">
	let canvas: HTMLCanvasElement;

	interface Particle {
		x: number;
		y: number;
		vx: number;
		vy: number;
		r: number;
	}

	let particles: Particle[] = [];
	let ctx: CanvasRenderingContext2D | null = null;
	let animId: number;

	function resize() {
		if (!canvas) return;
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
	}

	function initParticles() {
		const count = Math.min(50, Math.floor((window.innerWidth * window.innerHeight) / 25000));
		particles = [];
		for (let i = 0; i < count; i++) {
			particles.push({
				x: Math.random() * canvas.width,
				y: Math.random() * canvas.height,
				vx: (Math.random() - 0.5) * 0.25,
				vy: (Math.random() - 0.5) * 0.25,
				r: Math.random() * 1.5 + 0.5
			});
		}
	}

	function animate() {
		if (!ctx) return;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		const w = canvas.width;
		const h = canvas.height;
		const maxDist = 140;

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

		animId = requestAnimationFrame(animate);
	}

	$effect(() => {
		if (!canvas) return;
		ctx = canvas.getContext('2d');
		resize();
		initParticles();
		animate();
		window.addEventListener('resize', () => {
			resize();
			initParticles();
		});
		return () => cancelAnimationFrame(animId);
	});
</script>

<canvas bind:this={canvas} class="fixed inset-0 z-0 pointer-events-none" aria-hidden="true"></canvas>
