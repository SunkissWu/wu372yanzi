import {validYardLayout} from './assets/home/courtyard-layout.mjs';

const key='wisdom-courtyard-public-preview-v1';
const crops={
  carrot:{name:'胡蘿蔔',sprout:3500,ripe:9500},
  lettuce:{name:'生菜',sprout:2500,ripe:7000},
  tomato:{name:'番茄',sprout:5000,ripe:14000}
};
const seeds=Object.entries(crops).map(([id,{name}])=>({id,name}));
const durations={chase:7000,nap:12000,meal:9000,perch:10000};
export const visitor=new URLSearchParams(location.search).get('role')==='visitor';
export const home={
  level:2,owned:[0,1,3],show:[0,1,3],public217:true,palette221:0,
  layout219:{},colors222:{},petRestC:{pet:1},
  phaseA:{schemaVersion:2,exterior:'forest',annex:true}
};
export const state={
  lv:1,xp:0,gold:875,hp:100,weapon:0,armor:0,region:'all',guide217:true,
  avatar:{name:'庭院試玩',hair:0,style:0,scarf:0},pet221:1,pets221:{1:{xp:43}},
  home216:structuredClone(home),onboardingG1:{stage:'done'}
};

const empty=()=>({phase:'empty',revision:0,batch:null,crop:null,visible:true,wateredAt:null,sproutAt:null,ripeAt:null});
let memory={layout:{},revision:0,beds:[empty(),empty()],activity:null};
try{memory=JSON.parse(window.localStorage.getItem(key))??memory;}catch{}

function read(){
  try{return JSON.parse(window.localStorage.getItem(key))??memory;}catch{return memory;}
}
function persist(next){
  memory=next;
  try{window.localStorage.setItem(key,JSON.stringify(next));}catch{}
}
function deny(message,kind){throw Object.assign(new Error(message),{kind});}
function snapshot(data,now){
  const beds=data.beds.map(bed=>{
    if(!visitor)return bed;
    if(!bed.visible)return null;
    const {revision,batch,visible,...publicBed}=bed;
    return publicBed;
  });
  return {ok:true,now,beds,seeds};
}
function gardenAction(data,{plot,revision,batch,command,crop,visible},now){
  const bed=data.beds[plot];
  if(![0,1].includes(plot)||bed.revision!==revision||bed.batch!==batch)deny('試玩花圃已更新，請重新讀取。','garden-conflict');
  if(command==='publish'&&typeof visible==='boolean'){
    bed.visible=visible;
  }else if(command==='sow'&&['empty','harvested'].includes(bed.phase)&&Object.hasOwn(crops,crop)){
    Object.assign(bed,{...empty(),visible:bed.visible,revision,batch:crypto.randomUUID(),crop,phase:'seeded'});
  }else if(command==='water'&&bed.phase==='seeded'&&bed.wateredAt===null){
    const {sprout,ripe}=crops[bed.crop];
    Object.assign(bed,{wateredAt:now,sproutAt:now+sprout,ripeAt:now+ripe});
  }else if(command==='harvest'&&bed.phase==='seeded'&&bed.ripeAt!==null&&now>=bed.ripeAt){
    Object.assign(bed,{phase:'harvested',wateredAt:null});
  }else deny('試玩花圃目前無法進行此操作。','garden-stage');
  bed.revision++;
  persist(data);
  return snapshot(data,now);
}
function request(op,extra){
  const data=read(),now=Date.now();
  const activity=data.activity?.endsAt>now?data.activity:null;
  if(op==='yardPetRead')return {ok:true,now,activity};
  if(op==='yardPreviewRead')return {ok:true,layout:data.layout,...(visitor?{}:{revision:data.revision})};
  if(op==='gardenPreviewRead')return snapshot(data,now);
  if(op==='load')return {ok:true,rev:1,state:structuredClone(state)};
  if(visitor)deny('試玩訪客只能觀看。','courtyard-demo-readonly');
  if(op==='save')return {ok:true,rev:1};
  if(op==='yardPetStart'){
    if(activity)deny('請等目前的活動結束。','yard-pet-busy');
    if(!Object.hasOwn(durations,extra.action))deny('庭院活動不明。','yard-pet-input');
    const duration=durations[extra.action];
    data.activity={action:extra.action,pet:1,duration,endsAt:now+duration};
    persist(data);
    return {ok:true,now,activity:data.activity};
  }
  if(op==='yardPreviewWrite'){
    if(extra.revision!==data.revision)deny('試玩庭院已更新，請重新進入。','yard-conflict');
    if(!validYardLayout(extra.layout))deny('庭院布置超出範圍或重疊。','yard-layout');
    data.layout=extra.layout;data.revision++;
    persist(data);
    return {ok:true,layout:data.layout,revision:data.revision};
  }
  if(op==='gardenPreviewWrite')return gardenAction(data,extra,now);
  deny('此功能目前只在正式遊戲提供。','courtyard-demo');
}
export async function rpc(op,extra){
  if(navigator.locks&&['gardenPreviewWrite','yardPreviewWrite','yardPetStart'].includes(op)){
    return navigator.locks.request(key,()=>request(op,extra));
  }
  return request(op,extra);
}
