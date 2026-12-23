import {Composition} from 'remotion';
import {GabiLima} from './GabiLima';
import T from './tempo.json';

export const Root = () => (
	<Composition id="GabiLima" component={GabiLima} durationInFrames={Math.round(T.duracao * 30)} fps={30} width={1080} height={1920} />
);
