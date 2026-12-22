// Turns quiz.json into timed scenes (seconds). Used by the renderer and the audio mix.
import fs from 'fs';
export function timeline(){
  const q=JSON.parse(fs.readFileSync('quiz.json')); let t=0,n=0; const S=[];
  const add=(o,d)=>{S.push({...o,t0:t,t1:t+=d});};
  add({type:'hook',bg:['#ff9d00','#f07800'],...q.hook,voice:'hook'},3.1);
  q.rounds.forEach((r,i)=>{
    add({type:'round',n:i+1,title:r.title,bg:r.bg,voice:'r'+i},2.0);
    r.items.forEach((x,j)=>{const think=x.level==='HARD'?4.2:3.4;
      add({type:'q',...x,title:r.title,bg:r.bg,idx:n++,think,voice:`a${i}${j}`},think+(x.answer.length>16?1.9:1.55));});});
  add({type:'final',...q.final,idx:n,think:6,voice:'final'},10);
  return {scenes:S,total:t,count:n+1};
}
if(process.argv[1].endsWith('timeline.mjs')) fs.writeFileSync('build/timeline.json',JSON.stringify(timeline()));
