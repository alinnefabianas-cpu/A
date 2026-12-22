import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {continueRender, delayRender, random, staticFile} from 'remotion';
import '@fontsource/jost/800.css';

export const AZUL = '#0a2a6b';
export const NOITE = '#061436';
export const PRATA = '#c9ced6';
export const VERMELHO = '#db0a2d';
export const AMARELO = '#ffc906';

// ——— Rótulo: quadrantes inclinados azul/prata, touros sobre o sol ———
const LW = 2800, LH = 1900;
const rotulo = (touro: HTMLImageElement) => {
	const c = document.createElement('canvas');
	c.width = LW; c.height = LH;
	const g = c.getContext('2d')!;
	const prata = g.createLinearGradient(0, 0, 0, LH);
	prata.addColorStop(0, '#d9dde3'); prata.addColorStop(1, '#b4bac4');
	const poli = (cor: string | CanvasGradient, pts: number[][]) => {
		g.fillStyle = cor; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill();
	};
	g.fillStyle = prata; g.fillRect(0, 0, LW, LH);
	for (const o of [0, LW / 2]) {
		const m = o + LW / 4, i = 90, y1 = LH * 0.55, k = 120;
		poli('#0b2f86', [[o + i, 0], [m + i, 0], [m, y1 - k / 2], [o, y1 + k / 2]]);
		poli('#0b2f86', [[m, y1 - k / 2], [m + LW / 4, y1 - k * 1.5], [m + LW / 4 - i, LH], [m - i, LH]]);
		// logo
		g.fillStyle = AMARELO; g.beginPath(); g.arc(m, 830, 215, 0, 7); g.fill();
		const w = 500, h = (w * touro.height) / touro.width;
		g.save(); g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 14;
		g.drawImage(touro, m - w + 22, 760, w, h);
		g.save(); g.translate(m + w - 22, 760); g.scale(-1, 1); g.drawImage(touro, 0, 0, w, h); g.restore();
		g.textAlign = 'center';
		g.font = '800 232px Jost'; g.lineJoin = 'round';
		g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = 16; g.strokeText('Red Bull', m, 1290);
		g.fillStyle = VERMELHO; g.fillText('Red Bull', m, 1290);
		g.font = '800 82px Jost'; g.fillStyle = '#fff'; g.lineWidth = 12; g.strokeStyle = '#0b2f86';
		g.strokeText('ENERGY DRINK', m, 440); g.fillText('ENERGY DRINK', m, 440);
		g.font = '800 54px Jost'; g.lineWidth = 9; g.strokeText('250 ml', m, 1680); g.fillText('250 ml', m, 1680);
		g.restore();
	}
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping;
	return t;
};
const texturaPena = () => {
	const c = document.createElement('canvas');
	c.width = 128; c.height = 512;
	const g = c.getContext('2d')!;
	const gr = g.createLinearGradient(0, 0, 128, 0);
	gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#eef2f8'); gr.addColorStop(1, '#b9c4d8');
	g.fillStyle = gr; g.fillRect(0, 0, 128, 512);
	g.strokeStyle = 'rgba(120,140,175,.35)'; g.lineWidth = 1.5;
	for (let y = -60; y < 560; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y + 44); g.lineTo(128, y); g.stroke(); }
	g.strokeStyle = 'rgba(140,155,185,.9)'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 512); g.stroke();
	const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

type Tex = {rotulo: THREE.Texture; pena: THREE.Texture};
let cache: Promise<Tex> | null = null;
let pronta: Tex | null = null;
export const carregar = () => (cache ??= (async () => {
	await document.fonts.load('800 200px Jost', 'Red Bull');
	const im = new Image(); im.src = staticFile('touro.png'); await im.decode();
	return (pronta = {rotulo: rotulo(im), pena: texturaPena()});
})());

// ——— Geometrias ———
export const R = 170, ALT = 850;
const perfil = (pts: [number, number][]) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y - ALT / 2)), 96);
const corpoGeo = (() => {
	const g = perfil([[138, 14], [156, 28], [167, 48], [170, 70], [170, 400], [170, 745], [168, 762], [160, 785], [147, 812], [140, 826]]);
	const p = g.attributes.position, uv = g.attributes.uv;
	for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) + ALT / 2 - 14) / 812);
	return g;
})();
const baseGeo = perfil([[0, 26], [100, 22], [118, 2], [126, 0], [138, 14]]);
const bordaGeo = perfil([[140, 826], [140, 838], [146, 842], [147, 849], [142, 852], [134, 848], [130, 828], [0, 828]]);
const penaGeo = (() => {
	const s = new THREE.Shape();
	s.moveTo(-0.05, 0); s.bezierCurveTo(-0.62, 0.22, -0.6, 0.72, -0.12, 0.97); s.quadraticCurveTo(0.05, 1.03, 0.16, 0.95);
	s.bezierCurveTo(0.5, 0.72, 0.48, 0.24, 0.05, 0); s.closePath();
	const g = new THREE.ShapeGeometry(s, 14), p = g.attributes.position, uv = g.attributes.uv;
	for (let i = 0; i < p.count; i++) { uv.setXY(i, p.getX(i) + 0.5, p.getY(i)); p.setZ(i, -0.22 * p.getX(i) ** 2 * 1); }
	g.computeVertexNormals(); return g;
})();
const anelGeo = (() => {
	const s = new THREE.Shape(); s.absellipse(0, 0, 34, 56, 0, Math.PI * 2, false, 0);
	const h = new THREE.Path(); h.absellipse(0, 20, 18, 22, 0, Math.PI * 2, true, 0); s.holes.push(h);
	const g = new THREE.ExtrudeGeometry(s, {depth: 5, bevelEnabled: true, bevelSize: 3, bevelThickness: 2, curveSegments: 24});
	g.rotateX(-Math.PI / 2); return g;
})();
const gotas = Array.from({length: 150}, (_, i) => ({a: random(`ga${i}`) * Math.PI * 2, y: -330 + random(`gy${i}`) * 620, r: 2.2 + random(`gr${i}`) ** 3 * 7}));
const GotasGeo = new THREE.SphereGeometry(1, 10, 8);

/** Asa: três fileiras de penas em leque. abre 0..1 desdobra do lado do corpo. */
const FILEIRAS = [
	{n: 10, l: 640, larg: 150, a0: -14, a1: 88, z: -30, raio: 215},
	{n: 8, l: 420, larg: 130, a0: -8, a1: 84, z: -14, raio: 165},
	{n: 6, l: 250, larg: 110, a0: -2, a1: 78, z: 2, raio: 105},
];
const Asa: React.FC<{lado: 1 | -1; abre: number; bate: number; pena: THREE.Texture}> = ({lado, abre, bate, pena}) => (
	<group position={[lado * 105, 120, -70]} scale={[lado, 1, 1]} rotation={[0, bate * 0.75, bate * 0.32]}>
		{FILEIRAS.flatMap((f, j) => Array.from({length: f.n}, (_, i) => {
			const u = i / (f.n - 1);
			const ab = Math.min(1.08, Math.max(0, abre * 1.35 - u * 0.0 - j * 0.12));
			const graus = THREE.MathUtils.lerp(-86, THREE.MathUtils.lerp(f.a0 - 26, f.a1 - 22, u), ab);
			const a = THREE.MathUtils.degToRad(graus);
			const base = f.raio * u * ab;
			const l = f.l * (0.62 + 0.38 * Math.sin((0.25 + u * 0.7) * Math.PI)) * (0.25 + 0.75 * Math.min(1, ab)) * (0.85 + u * 0.35);
			return (
				<mesh key={`${j}-${i}`} geometry={penaGeo} position={[base * 0.95, base * 0.55, f.z - i * 2.4]} rotation={[0, 0, a - Math.PI / 2]} scale={[f.larg, l, 130]}>
					<meshStandardMaterial map={pena} side={THREE.DoubleSide} roughness={0.75} metalness={0} color={['#c3cfe6', '#e3eaf7', '#ffffff'][j]} envMapIntensity={0.75} emissive="#8fa3c8" emissiveIntensity={0.12} />
				</mesh>
			);
		}))}
	</group>
);

const Ambiente: React.FC = () => {
	const {gl, scene, camera} = useThree();
	useMemo(() => {
		// estúdio: caixas de luz verticais que riscam o metal
		const s = new THREE.Scene();
		s.background = new THREE.Color('#3a4252');
		const luz = (x: number, y: number, z: number, w: number, h: number, i: number) => {
			const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(i, i, i), side: THREE.DoubleSide}));
			m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
		};
		luz(-7, 1, 4, 3, 12, 9); luz(8, 1, 2, 1.6, 12, 11); luz(1.5, 3, 9, 5, 5, 1.6); luz(0, 10, 0, 9, 9, 5); luz(0, -9, 3, 8, 5, 0.6);
		const p = new THREE.PMREMGenerator(gl);
		scene.environment = p.fromScene(s, 0.02).texture;
		const cam = camera as THREE.PerspectiveCamera;
		cam.fov = 26; cam.near = 100; cam.far = 12000;
		cam.position.set(0, 0, 960 / Math.tan((13 * Math.PI) / 180));
		cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
	}, [gl, scene, camera]);
	return null;
};

const PrimeiroQuadro: React.FC<{pronto: () => void}> = ({pronto}) => {
	const {gl, scene, camera, size} = useThree();
	useEffect(() => {
		if (!size.width) return;
		let id = requestAnimationFrame(() => { gl.render(scene, camera); id = requestAnimationFrame(pronto); });
		return () => cancelAnimationFrame(id);
	}, [gl, scene, camera, size.width, pronto]);
	return null;
};

/** Só monta o vídeo depois que rótulo e penas estão prontos. */
export const ComTexturas: React.FC<{children: React.ReactNode}> = ({children}) => {
	const [ok, setOk] = useState(pronta !== null);
	const [h] = useState(() => delayRender('texturas'));
	useEffect(() => { carregar().then(() => setOk(true)); }, []);
	useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
	return ok ? <>{children}</> : null;
};

export type PropsLata = {x?: number; y?: number; rx?: number; ry?: number; rz?: number; escala?: number; esmaga?: number; aberta?: number; asas?: number; bate?: number; cinza?: number};
/** x,y em pixels da tela (centro da lata); ângulos em graus. */
export const Lata: React.FC<PropsLata> = ({x = 540, y = 960, rx = 0, ry = 0, rz = 0, escala = 1, esmaga = 0, aberta = 0, asas = 0, bate = 0, cinza = 0}) => {
	const tex = pronta;
	// segura a captura até o WebGL desta cena ter desenhado de fato
	const [h] = useState(() => delayRender('primeiro quadro da lata'));
	const pintou = useCallback(() => continueRender(h), [h]);
	if (!tex) throw new Error('Texturas não carregadas: use dentro de <ComTexturas>');
	const g = THREE.MathUtils.degToRad;
	return (
		<ThreeCanvas width={1080} height={1920} style={{position: 'absolute', inset: 0, filter: cinza ? `grayscale(${cinza}) brightness(${1 - cinza * 0.12})` : undefined}} gl={{antialias: true, alpha: true, preserveDrawingBuffer: true}}>
			<Ambiente />
			<PrimeiroQuadro pronto={pintou} />
			<directionalLight position={[-900, 1400, 1800]} intensity={1.5} />
			<ambientLight intensity={0.35} />
			<group position={[x - 540, 960 - y, 0]} rotation={[g(rx), 0, g(rz)]} scale={[escala * (1 + esmaga * 0.5), escala * (1 - esmaga), escala * (1 + esmaga * 0.5)]}>
				{asas > 0 && <><Asa lado={1} abre={asas} bate={bate} pena={tex.pena} /><Asa lado={-1} abre={asas} bate={bate} pena={tex.pena} /></>}
				<group rotation={[0, g(ry - 90), 0]}>
					<mesh geometry={corpoGeo}><meshPhysicalMaterial map={tex.rotulo} metalness={0.42} roughness={0.32} clearcoat={0.6} clearcoatRoughness={0.18} side={THREE.DoubleSide} /></mesh>
					<mesh geometry={baseGeo}><meshStandardMaterial color="#cfd4da" metalness={1} roughness={0.25} side={THREE.DoubleSide} /></mesh>
					<mesh geometry={bordaGeo}><meshStandardMaterial color="#aeb5bf" metalness={1} roughness={0.3} side={THREE.DoubleSide} /></mesh>
					{gotas.map((p, i) => (
						<mesh key={i} geometry={GotasGeo} position={[Math.sin(p.a) * R, p.y, Math.cos(p.a) * R]} rotation={[0, p.a, 0]} scale={[p.r, p.r * 1.25, p.r * 0.5]}>
							<meshStandardMaterial color="#eaf3ff" metalness={0.1} roughness={0.05} transparent opacity={0.42} />
						</mesh>
					))}
				</group>
				<group rotation={[0, g(ry), 0]} position={[0, ALT / 2 - 20, 0]}>
					<mesh position={[0, 1.5, 62]} rotation={[-Math.PI / 2, 0, 0]} scale={[46, 38, 1]}><circleGeometry args={[1, 32]} />{aberta > 0.4 ? <meshBasicMaterial color="#05070d" /> : <meshStandardMaterial color="#8d949e" metalness={1} roughness={0.4} />}</mesh>
					<group position={[0, 6, 14]} rotation={[aberta * 0.95, 0, 0]}><mesh geometry={anelGeo} position={[0, 0, -30]}><meshStandardMaterial color="#2458c9" metalness={0.9} roughness={0.25} /></mesh></group>
				</group>
			</group>
		</ThreeCanvas>
	);
};
