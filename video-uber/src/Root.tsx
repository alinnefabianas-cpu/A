import {Composition} from 'remotion';
import {Uber} from './Uber';
import T from './tempo.json';

export const Root = () => (
	<Composition id="Uber" component={Uber} durationInFrames={Math.round(T.duracao * 30)} fps={30} width={1080} height={1920} />
);
