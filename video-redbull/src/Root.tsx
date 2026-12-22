import {Composition} from 'remotion';
import {RedBull} from './RedBull';
import T from './tempo.json';

export const Root = () => (
	<Composition id="RedBull" component={RedBull} durationInFrames={Math.round(T.duracao * 30)} fps={30} width={1080} height={1920} />
);
