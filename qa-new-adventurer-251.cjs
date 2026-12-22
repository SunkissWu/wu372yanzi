const fs=require('fs'),assert=require('assert'),vm=require('vm');const src=fs.readFileSync(require('path').join(__dirname,'index.html'),'utf8');
// The tested functions are loaded from the actual candidate source; deterministic environment stubs.
const cut=(start,end)=>src.slice(src.indexOf(start),src.indexOf(end,src.indexOf(start)));
const c={Math,Number,Array,String,Set,JSON,performance:{now:()=>1},document:{},localStorage:{getItem:()=>null,setItem:()=>{}},state:{lv:1,region:'all'},bonus:()=>0,jobDefense:()=>0,ri:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),petHint229:()=> 'generic', $:()=>({value:'all'}),question:()=>({u:'circle',v:78.5,t:'半徑 5 公分的圓，面積是多少平方公分？',opts:[78.5]})};
vm.createContext(c);
vm.runInContext(cut('function incoming227(m){','let hurtTimer227;')+cut('function hint251(q){','function recordWrong(q,o)')+';globalThis.api={incoming227,hint251,explain251,basicFactor251,battleQuestion251,studyPref251};',c);
const a=c.api;
assert.equal(a.incoming227({type:0,level:1}),8);
assert.equal(a.incoming227({type:0,level:1,elite:true}),44.8);
for(let i=0;i<300;i++){const q=a.basicFactor251();const n=Number(q.t.match(/\d+/)[0]);assert.equal(q.opts.length,4);assert.equal(new Set(q.opts).size,4);assert.deepEqual(q.opts.filter(v=>n%v===0),[q.v]);assert(a.explain251(q).includes(n+' ÷ '+q.v));}
assert.equal(a.battleQuestion251().u,'factor');
a.studyPref251.unit='circle';assert.equal(a.battleQuestion251().u,'circle');
const checks=[
 ['圓的半徑是 5 公分，面積是多少平方公分？（π＝3.14）',78.5,'3.14 × 5 × 5 ＝ 78.5'],
 ['半徑 6 公分、圓心角 180 度的扇形，弧長是多少公分？（π＝3.14）',18.84,'2 × 3.14 × 6 × 180 ÷ 360'],
 ['地圖比例尺 1：300，圖上 4 公分，實際多少公尺？',12,'4 × 300 ÷ 100 ＝ 12'],
 ['每分鐘走 5 公尺，相當於每小時多少公尺？',300,'5 × 60 ＝ 300'],
 ['以每小時 6 公里的速率走了 24 公里，需要幾小時？',4,'24 ÷ 6 ＝ 4'],
 ['3/8 ＋ 1/4 ＝？（不必約分）','5/8','3/8 ＋ 2/8'],
 ['3/7 × 2/7 ＝？（不必約分）','6/49','(3 × 2) / (7 × 7)'],
 ['12/5 ÷ 3 ＝？（以分母 5 表示，不必約分）','4/5','(12 ÷ 3) / 5']
];for(const [t,v,expect] of checks) assert(a.explain251({t,v}).includes(expect),a.explain251({t,v}));
assert(src.includes('if(m.type===3&&!safeZone()&&dist<2.1&&damageClock<=0&&jump<.7)'));
assert(src.includes('if(hit.defeated)return;$'), 'stale modal guard');
assert(src.includes("$('hud').append(guide217)"));
console.log('PASS: 300 generated factor questions, eight explanation templates, beginner damage, unit routing; source guards present.');
