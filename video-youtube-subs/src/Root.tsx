import React, {useEffect, useState} from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
import {ALTURA, DURACAO_TOTAL, FPS, LARGURA} from './roteiro';

const ComFonte: React.FC<{children: React.ReactNode}> = ({children}) => {
	const [h] = useState(() => delayRender('fontes'));
	useEffect(() => {
		Promise.all([document.fonts.load('40px Anton'), document.fonts.load('900 40px InterX'), document.fonts.load('700 40px InterX')]).finally(() => continueRender(h));
	}, [h]);
	return <>{children}</>;
};
const V: React.FC = () => <ComFonte><Video /></ComFonte>;
const T: React.FC<{v: number}> = ({v}) => <ComFonte><Thumb v={v} /></ComFonte>;

export const Root: React.FC = () => (
	<>
		<Composition id="Video" component={V} durationInFrames={DURACAO_TOTAL} fps={FPS} width={LARGURA} height={ALTURA} />
		<Composition id="Thumb" component={T} durationInFrames={1} fps={FPS} width={LARGURA} height={ALTURA} defaultProps={{v: 1}} />
	</>
);
