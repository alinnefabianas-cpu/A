import React, {useEffect, useState} from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
import {ALTURA, DURACAO_TOTAL, FPS, LARGURA} from './roteiro';

const ComFonte: React.FC = () => {
	const [h] = useState(() => delayRender('fonte'));
	useEffect(() => {
		document.fonts.load('700 40px Fredoka').finally(() => continueRender(h));
	}, [h]);
	return <Video />;
};

export const Root: React.FC = () => (
	<>
		<Composition id="Video" component={ComFonte} durationInFrames={DURACAO_TOTAL} fps={FPS} width={LARGURA} height={ALTURA} />
		<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={LARGURA} height={ALTURA} defaultProps={{v: 1}} />
	</>
);
