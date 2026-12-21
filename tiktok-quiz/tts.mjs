// Generates the narration (Kokoro, runs locally and free)
import {KokoroTTS} from 'kokoro-js'; import fs from 'fs';
const q=JSON.parse(fs.readFileSync('quiz.json'));
const L={hook:q.hook.say,final:q.final.say,cta:q.final.sayCta};
q.rounds.forEach((r,i)=>{L['r'+i]=r.say;r.items.forEach((x,j)=>L[`a${i}${j}`]=x.say)});
const t=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'fp32',device:'cpu'});
for(const [k,s] of Object.entries(L)){const a=await t.generate(s,{voice:q.voice,speed:1.12});await a.save(`build/${k}.wav`);console.log(k,(a.audio.length/a.sampling_rate).toFixed(2))}
