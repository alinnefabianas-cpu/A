import {Composition} from 'remotion';
import {GabiLima} from './GabiLima';
import {Desafio} from './Desafio';
import T from './tempo.json';
import D from './desafio.json';

export const Root = () => (
	<>
		<Composition id="GabiLima" component={GabiLima} durationInFrames={Math.round(T.duracao * 30)} fps={30} width={1080} height={1920} />
		<Composition id="Desafio" component={Desafio} durationInFrames={Math.round(D.duracao * 30)} fps={30} width={1080} height={1920} />
	</>
);
