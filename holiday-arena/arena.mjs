export const names=['森林隊','晨空隊'];
export const badgeName='晨光假期徽章';
export const loanNames=['森林護腕','晨空肩章','晨光訓練披風'];
const key='wisdom.holidayArena.v1';
const thresholds=3;
const players=()=>names.map((_,index)=>({heat:0,badge:false,gear:index,claimed:0}));
function question(text,answer,distractors,explanation,random){
  const options=[answer,...distractors];
  for(let i=options.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [options[i],options[j]]=[options[j],options[i]];
  }
  return {text,answer,options,explanation};
}
export function makeQuestion(index,random=Math.random){
  const n=2+Math.floor(random()*7),m=2+Math.floor(random()*6);
  if(index%3===0)return question(n+' × '+m+' 等於多少？',n*m,[n*m+n,n*m-1,n*m+n+1],n+' 組各有 '+m+' 個，共 '+n*m+' 個。',random);
  if(index%3===1)return question(n*m+' 個果實平均分給 '+n+' 人，每人幾個？',m,[m-1,m+1,m+2],n*m+' ÷ '+n+' = '+m+'。',random);
  return question('一盒有 '+n+' 顆紅果、'+m+' 顆藍果，再放入 3 顆紅果。現在共有幾顆？',n+m+3,[n+m,n+m+1,n+m+4],n+' + '+m+' + 3 = '+(n+m+3)+'。',random);
}
export function readRecord(storage){
  try{
    const data=JSON.parse(storage.getItem(key));
    if(Array.isArray(data)&&data.length===2)return data.map((entry,i)=>({
      heat:Number.isInteger(entry?.heat)?Math.max(0,Math.min(3,entry.heat)):0,
      gear:Number.isInteger(entry?.gear)&&entry.gear>=0&&entry.gear<loanNames.length?entry.gear:i,
      claimed:Number.isSafeInteger(entry?.claimed)&&entry.claimed>0?Math.min(100000,entry.claimed):0,badge:entry?.badge===true
    }));
  }catch{}
  return players();
}
export function baseline(storage){return {mode:'lobby',record:readRecord(storage),message:''};}
export function action(state,event,random=Math.random){
  const current=state.mode,record=state.record.map(entry=>({...entry}));
  const update=next=>({...state,record,...next});
  const who=event.player;
  const valid=who===0||who===1;
  if(event.type==='lobby')return update({mode:'lobby',message:''});
  if(current==='lobby'&&event.type==='invite'&&valid&&record[who].heat<thresholds){
    return update({mode:'invite',inviter:who,message:names[who]+' 發出邀請，由另一隊決定是否接受。'});
  }
  if(current==='invite'&&(event.type==='decline'||event.type==='accept')){
    const inviter=state.inviter;
    if(event.type==='decline'){
      record[inviter].heat=Math.min(thresholds,record[inviter].heat+1);
      return update({mode:'lobby',message:record[inviter].heat===thresholds?
        names[inviter]+' 已被森林巡守員追緝。請完成和解委託。':'邀請已拒絕。請先和對方確認再發出邀請。'});
    }
    return update({mode:'buzz',round:0,score:[0,0],attempted:[],question:makeQuestion(0,random),message:''});
  }
  if(current==='lobby'&&event.type==='practice'&&valid)return update({mode:'practice',player:who,correct:0,misses:0,
    question:makeQuestion(0,random),message:record[who].heat?'和解委託：答對 3 題解除追緝或警告。':'巡守練習：答對 3 題可領取活動徽章。'});
  if(current==='buzz'&&event.type==='buzz'&&valid&&!state.attempted.includes(who)){
    return update({mode:'answer',player:who,message:names[who]+' 取得答題權。'});
  }
  if(current==='answer'&&event.type==='answer'&&state.question.options.includes(event.value)){
    const score=[...state.score],attempted=[...state.attempted,state.player];
    const correct=event.value===state.question.answer;
    if(correct) score[state.player]++;
    if(!correct&&attempted.length===1)return update({mode:'buzz',attempted,message:'答錯了，換另一隊搶答。'});
    return update({mode:'review',score,message:(correct?'答對了！':'這題先一起訂正。')+' '+state.question.explanation});
  }
  if(current==='review'&&event.type==='next'){
    const round=state.round+1;
    if(round<7)return update({mode:'buzz',round,attempted:[],question:makeQuestion(round,random),message:''});
    for(const entry of record){entry.badge=true;if(entry.heat<thresholds)entry.heat=0;}
    const winner=state.score[0]===state.score[1]?null:state.score[0]>state.score[1]?0:1;
    // Each match loans a replacement first, then offers the losing loan as loot.
    // Transfer and the claim counter apply only once, on the result screen.
    const loot=winner===null?null:record[1-winner].gear;
    if(winner!==null)record[1-winner].gear=(loot+1)%loanNames.length;
    return update({mode:'result',winner,loot,message:winner===null?'平手！兩隊都已取得假期徽章。':names[winner]+' 獲勝！兩隊都已取得假期徽章。'});
  }
  if(current==='result'&&event.type==='claim'&&state.winner!==null&&state.loot!==null){
    record[state.winner].gear=state.loot;
    record[state.winner].claimed=Math.min(100000,record[state.winner].claimed+1);
    return update({loot:null,message:names[state.winner]+' 已拾取 '+loanNames[state.loot]+'。'});
  }
  if(current==='practice'&&event.type==='answer'&&state.question.options.includes(event.value)){
    const correct=event.value===state.question.answer;
    const count=state.correct+Number(correct);
    const chasing=record[state.player].heat===thresholds;
    const misses=state.misses+Number(!correct);
    if(chasing&&misses===3)return update({mode:'lobby',message:'巡守員追上了 '+names[state.player]+'。追緝仍在，準備好就能重試。'});
    if(count===3){
      record[state.player].heat=0;
      record[state.player].badge=true;
      return update({mode:'lobby',message:names[state.player]+' 已完成委託、解除警告，並取得 '+badgeName+'。'});
    }
    return update({mode:'practiceReview',correct:count,misses,message:(correct?'答對了！':'再試一題。')+' '+state.question.explanation});
  }
  if(current==='practiceReview'&&event.type==='next')return update({mode:'practice',
    question:makeQuestion(state.correct,random),message:'解題進度 '+state.correct+'／3。'+(record[state.player].heat===thresholds?' 巡守追近 '+state.misses+'／3。':'')});
  return state;
}
export function mount(doc,storage){
  const by=id=>doc.getElementById(id);
  let state=baseline(storage);
  let sessionOnly=false;
  function dispatch(event){
    const next=action(state,event);
    if(next===state)return;
    const focusInside=by('actions').contains(doc.activeElement);
    const changed=JSON.stringify(state.record)!==JSON.stringify(next.record);
    state=next;
    if(changed){
      try{storage.setItem(key,JSON.stringify(state.record));}catch{sessionOnly=true;}
    }
    render();
    if(focusInside)by('title').focus({preventScroll:true});
  }
  function render(){
    const {mode,record,round,question,winner,loot,player,score,inviter,attempted}=state;
    for(const [i,entry] of record.entries()){
      by('p'+i).textContent=(score&&['buzz','answer','review','result'].includes(mode)?score[i]+' 分 · ':'')+loanNames[entry.gear]+'\n'+
        (entry.heat===thresholds?'巡守追緝中':entry.heat?'警告 '+entry.heat+'／3':'可以邀戰')+' · '+
        (entry.badge?'已取得假期徽章':'未取得徽章');
    }
    by('caption').textContent=mode==='invite'?'邀戰確認':mode.startsWith('practice')?(record[player].heat===thresholds?'森林巡守追緝':'巡守委託'):
      ['buzz','answer','review'].includes(mode)?'第 '+(round+1)+'／7 題':mode==='result'?'比試結果':'活動大廳';
    const title=mode==='lobby'?'選擇比試或練習':mode==='invite'?names[1-inviter]+'，接受邀請嗎？':
      mode==='result'?(winner===null?'平手':names[winner]+'獲勝'):question.text;
    by('title').textContent=title;
    by('message').textContent=state.message+(sessionOnly?' 此瀏覽器無法保存活動進度。':'');
    const actions=by('actions');
    actions.replaceChildren();
    function button(label,event,{primary=false,disabled=false}={}){
      const el=doc.createElement('button');
      el.type='button';
      el.textContent=label;
      el.disabled=disabled;
      if(primary)el.className='primary';
      el.onclick=()=>dispatch(event);
      actions.append(el);
    }
    if(mode==='lobby'){
      for(const [i,name] of names.entries())button(name+'邀戰',{type:'invite',player:i},{primary:true,disabled:record[i].heat===thresholds});
      for(const [i,name] of names.entries())button(name+(record[i].heat?'和解委託':'巡守練習'),{type:'practice',player:i});
    }else if(mode==='invite'){
      button('接受比試',{type:'accept'},{primary:true});button('拒絕邀請',{type:'decline'});
    }else if(mode==='buzz'){
      for(const [i,name] of names.entries())button(name+'搶答（'+['Q','P'][i]+'）',{type:'buzz',player:i},{primary:true,disabled:attempted.includes(i)});
    }else if(mode==='answer'||mode==='practice'){
      for(const option of question.options)button(String(option),{type:'answer',player,value:option});
    }else if(mode==='review'||mode==='practiceReview'){
      button(mode==='review'&&round===6?'查看結算':'下一題',{type:'next'},{primary:true});
    }else if(mode==='result'&&loot!==null){
      button('拾取 '+loanNames[loot],{type:'claim'},{primary:true});
    }
    if(mode!=='lobby'&&mode!=='invite')button('返回活動大廳',{type:'lobby'});
  }
  doc.addEventListener('keydown',event=>{
    if(state.mode!=='buzz'||event.repeat||event.ctrlKey||event.altKey||event.metaKey)return;
    const index=['KeyQ','KeyP'].indexOf(event.code);
    if(index>=0){event.preventDefault();dispatch({type:'buzz',player:index});}
  });
  render();
}
if(typeof document!=='undefined'){
  let storage;
  try{storage=window.localStorage;}catch{}
  mount(document,storage);
}
