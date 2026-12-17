const wood=0xad7045, dark=0x704632, gold=0xebc16c, cream=0xfaf0db, moss=0x4e785d, blue=0x86b9cc;

function asset(id,legacyId,name,category,size,interaction,availability,build){
  return Object.freeze({id,legacyId,name,category,size:Object.freeze(size),
    footprint:Object.freeze([size[0],size[2]]),anchor:'floor-centre',
    collision:legacyId===null||legacyId==='rug'?'none':'legacy-footprint',
    palette:Object.freeze(['暖木棕','奶油白','森林綠','天空藍','晨光金']),
    interaction,availability,budget:Object.freeze({drawCalls:3,triangles:650,textures:0}),build});
}

export const homeFurnitureE2=Object.freeze([
  asset('wood-bed','bed','木質床鋪','臥室',[1.96,1.34,2.56],'rest','原有床鋪',({round,box,gem})=>{
    round(1.93,.26,2.53,0,.28,0,wood);round(1.83,.23,2.42,0,.47,0,cream,'fabric');
    round(1.84,.17,1.57,0,.62,.36,blue,'fabric');round(1.85,.075,.19,0,.72,-.32,cream,'fabric');
    for(const x of [-.45,.45])round(.73,.14,.44,x,.68,-.84,cream,'fabric');
    round(1.62,.66,.14,0,.89,-1.12,wood);
    for(const x of [-.88,.88])for(const z of [-1.15,1.13]){
      box(.15,z<0?1.06:.53,.16,x,z<0?.57:.3,z,dark);
      gem(.094,x,z<0?1.15:.63,z,gold);
    }
    gem(.136,0,1.03,-1.03,gold);
  }),
  asset('study-desk','desk','智慧書桌','書房',[1.84,1.23,1.60],'study','原有書桌',({round,box,gem})=>{
    round(1.82,.14,.84,0,.9,-.31,wood);
    for(const x of [-.77,.77])for(const z of [-.59,-.03])box(.13,.82,.14,x,.42,z,dark);
    box(1.46,.24,.09,0,.73,.04,wood);box(.63,.16,.04,0,.74,.10,dark);gem(.057,0,.74,.15,gold);
    round(.54,.13,.51,0,.42,.5,moss,'fabric');
    for(const x of [-.20,.20])for(const z of [.33,.67])box(.07,.39,.07,x,.20,z,wood);
    box(.53,.33,.10,0,.65,.72,wood);
    for(const x of [-.22,.22])box(.28,.034,.40,x*.60,.995,-.35,cream,'fabric');
    box(.017,.028,.40,0,1.012,-.35,blue,'fabric');
  }),
  asset('forest-bookcase','3','森林書櫃','書房',[1.28,1.62,.47],'codex','已擺設智慧書架',({round,box,gem})=>{
    round(1.25,.15,.39,0,.12,0,wood);round(1.24,.17,.39,0,1.49,0,dark);
    box(1.16,1.29,.06,0,.82,-.16,dark);
    for(const x of [-.56,.56])box(.10,1.35,.35,x,.81,0,wood);
    const colors=[moss,cream,blue,0xb97458,gold];
    for(const [row,y] of [[0,.22],[1,.69],[2,1.08]]){
      box(1.1,.07,.34,0,y,0,wood);
      for(let i=0;i<5;i++){
        const h=.17+((i+row*2)%3)*.052;
        box(.13,h,.24,-.39+i*.17,y+.035+h/2,.019,colors[(i+row)%colors.length],'fabric',i===4?.12:0);
      }
    }
    gem(.075,0,1.50,.196,gold);
  }),
  asset('pet-nest',null,'寵物小窩','寵物',[1.42,.37,1.32],'pet','已配置寵物休息區',({ellipse,gem})=>{
    ellipse(.71,.135,.66,0,.135,0,wood);
    ellipse(.64,.10,.59,0,.235,0,moss,'fabric');
    ellipse(.51,.071,.46,0,.277,.03,cream,'fabric');
    gem(.081,0,.218,.59,gold);
  }),
  asset('cozy-sofa','sofa','溫馨沙發','客廳',[1.48,1.10,.90],'sit','原有沙發',({round,box})=>{
    for(const x of [-.56,.56])for(const z of [-.26,.26])box(.13,.18,.13,x,.10,z,dark);
    round(1.43,.25,.81,0,.28,0,wood);round(1.34,.21,.68,0,.46,.045,moss,'fabric');
    round(1.4,.58,.24,0,.70,-.29,moss,'fabric');
    for(const x of [-.61,.61])round(.19,.29,.65,x,.56,.01,0x668d67,'fabric');
    round(.32,.29,.125,-.34,.70,-.12,cream,'fabric',-.22);
    round(.30,.30,.125,.35,.71,-.10,blue,'fabric',.19);
  }),
  asset('tea-table','1','木質茶几','客廳',[1.48,.64,.50],null,'已擺設對應茶几',({round,box,cylinder})=>{
    round(1.46,.13,.48,0,.43,0,wood);
    for(const x of [-.56,.56])for(const z of [-.15,.15])box(.105,.39,.105,x,.20,z,dark);
    box(1.03,.05,.28,0,.16,0,wood);
    cylinder(.19,.042,.19,.25,.521,0,cream,'fabric');
    cylinder(.114,.105,.114,.25,.578,0,blue,'fabric');
  }),
  asset('morning-lamp','2','晨光立燈','裝飾',[.55,1.86,.55],null,'已擺設對應立燈',({cylinder,ellipse,gem})=>{
    cylinder(.46,.1,.46,0,.056,0,dark);
    cylinder(.069,1.36,.069,0,.74,0,wood);
    cylinder(.15,.08,.15,0,1.37,0,gold,'metal');
    ellipse(.248,.19,.248,0,1.57,0,gold,'fabric');
    ellipse(.217,.17,.217,0,1.61,0,cream,'fabric');
    gem(.052,0,1.8,0,gold);
  }),
  asset('indoor-planter','0','室內盆栽','裝飾',[.60,.92,.59],null,'已擺設對應盆栽',({cylinder,ellipse})=>{
    cylinder(.45,.29,.45,0,.16,0,0xb97754);
    cylinder(.50,.075,.50,0,.31,0,cream,'fabric');
    cylinder(.41,.035,.41,0,.36,0,dark);
    ellipse(.045,.26,.045,0,.50,0,moss,'fabric');
    ellipse(.19,.098,.12,-.10,.62,.04,0x648755,'fabric',.47);
    ellipse(.19,.08,.09,.10,.73,-.05,0x89a568,'fabric',-.54);
    ellipse(.106,.124,.087,.023,.80,.016,gold,'fabric');
  }),
  asset('woven-rug','rug','編織地毯','裝飾',[2.98,.10,1.98],null,'原有地毯',({round,box})=>{
    round(2.96,.065,1.95,0,.035,0,moss,'fabric');
    round(2.74,.017,1.71,0,.073,0,cream,'fabric');
    round(2.51,.017,1.47,0,.083,0,blue,'fabric');
    const colors=[0xddba78,cream];
    for(const z of [-.41,.41])for(let i=0;i<6;i++)box(.20,.009,.064,-.93+i*.37,.095,z,colors[i%2],'fabric');
  }),
  asset('pet-bowl',null,'寵物食盆','寵物',[.52,.25,.52],null,'已配置寵物休息區',({ellipse,cylinder,gem})=>{
    ellipse(.251,.102,.244,0,.102,0,0xb87951);
    cylinder(.42,.032,.42,0,.177,0,cream,'fabric');
    cylinder(.33,.036,.33,0,.194,0,dark);
    for(const [x,z] of [[-.08,.02],[.02,-.08],[.065,.055]])gem(.034,x,.214,z,gold);
  }),
  asset('honor-stand',null,'榮耀展示架','書房',[1.28,1.60,.56],'awards','已擺設智慧書架，預覽展示座',({round,box,gem})=>{
    round(1.25,.30,.47,0,.25,0,wood);
    box(1.10,.63,.09,0,.67,-.18,dark);
    for(const x of [-.54,.54]){
      box(.12,1.29,.27,x,.68,-.035,wood);
      gem(.075,x,1.35,-.035,gold);
    }
    round(1.20,.15,.40,0,1.22,0,wood);
    box(.73,.055,.18,0,1.31,0,moss,'fabric');
    gem(.063,0,.255,.25,gold);
  }),
  asset('reply-postbox',null,'家園留言箱','家園',[.66,1.46,.61],'mail','室內信箱入口預覽',({round,box,gem})=>{
    round(.52,.12,.46,0,.07,0,dark);
    box(.15,.74,.16,0,.45,0,wood);
    round(.64,.39,.50,0,.97,0,moss,'fabric');
    round(.66,.13,.50,0,1.20,0,wood);
    box(.40,.043,.026,0,1.018,.258,dark);
    box(.21,.12,.03,0,.89,.263,cream,'fabric');
    gem(.055,0,.90,.295,gold);
  })
]);

export function createFurnitureWorkshop(T){
  const sources=new Map(),kits=new Map();
  const materials=Object.freeze({
    wood:new T.MeshStandardMaterial({vertexColors:true,roughness:.93}),
    fabric:new T.MeshStandardMaterial({vertexColors:true,roughness:1}),
    metal:new T.MeshStandardMaterial({vertexColors:true,roughness:.47,metalness:.26})
  });
  for(const material of Object.values(materials))material.userData.sharedHomeE=true;
  const source=(kind)=>{
    if(sources.has(kind))return sources.get(kind);
    let raw;
    if(kind==='round'){
      const outline=new T.Shape();
      for(let i=0;i<12;i++){
        const corner=Math.floor(i/3),angle=corner*Math.PI/2+(i%3)*Math.PI/4;
        const x=Math.sign(Math.cos(corner*Math.PI/2+.4))*.36+Math.cos(angle)*.14;
        const z=Math.sign(Math.sin(corner*Math.PI/2+.4))*.36+Math.sin(angle)*.14;
        if(i===0)outline.moveTo(x,z);else outline.lineTo(x,z);
      }
      outline.closePath();
      raw=new T.ExtrudeGeometry(outline,{depth:1,bevelEnabled:false,steps:1});
      raw.rotateX(-Math.PI/2);raw.translate(0,-.5,0);
    }else if(kind==='ellipse')raw=new T.SphereGeometry(1,10,5);
    else if(kind==='cylinder')raw=new T.CylinderGeometry(.5,.5,1,10);
    else if(kind==='gem')raw=new T.OctahedronGeometry(1);
    else raw=new T.BoxGeometry(1,1,1);
    const data=raw.index?raw.toNonIndexed():raw;
    if(data!==raw)raw.dispose();
    sources.set(kind,data);
    return data;
  };
  function compile(spec){
    const out=new Map(),normalMatrix=new T.Matrix3(),matrix=new T.Matrix4();
    const normal=new T.Vector3(),point=new T.Vector3(),origin=new T.Vector3(),scale=new T.Vector3();
    const quat=new T.Quaternion(),vertical=new T.Vector3(0,0,1);
    function add(kind,w,h,d,x,y,z,hex,finish='wood',tilt=0){
      if(!out.has(finish))out.set(finish,{positions:[],normals:[],colors:[]});
      const {positions,normals,colors}=out.get(finish);
      matrix.compose(origin.set(x,y,z),quat.setFromAxisAngle(vertical,tilt),scale.set(w,h,d));
      normalMatrix.getNormalMatrix(matrix);
      const geometry=source(kind),color=new T.Color(hex);
      const position=geometry.attributes.position,segmentNormal=geometry.attributes.normal;
      for(let i=0;i<position.count;i++){
        point.fromBufferAttribute(position,i).applyMatrix4(matrix);
        normal.fromBufferAttribute(segmentNormal,i).applyMatrix3(normalMatrix).normalize();
        positions.push(point.x,point.y,point.z);normals.push(normal.x,normal.y,normal.z);
        colors.push(color.r,color.g,color.b);
      }
    }
    spec.build({
      round:(...args)=>add('round',...args),box:(...args)=>add('box',...args),
      ellipse:(...args)=>add('ellipse',...args),cylinder:(...args)=>add('cylinder',...args),
      gem:(r,x,y,z,c)=>add('gem',r,r,r,x,y,z,c,'metal')
    });
    return Array.from(out,([finish,{positions,normals,colors}])=>{
      const geometry=new T.BufferGeometry();
      geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
      geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      geometry.computeBoundingSphere();
      return {geometry,finish};
    });
  }
  function create(id,tintable=false){
    const spec=homeFurnitureE2.find(item=>item.id===id);
    if(!spec)return null;
    if(!kits.has(id))kits.set(id,compile(spec));
    const group=new T.Group();
    group.name='home-e2:'+id;
    for(const {geometry,finish} of kits.get(id)){
      const sourceMaterial=materials[finish];
      const material=tintable?sourceMaterial.clone():sourceMaterial;
      if(tintable)material.userData.sharedHomeE=false;
      const part=new T.Mesh(geometry,material);
      part.userData.sharedGeometry236=true;
      part.userData.fixedFurnitureFinishE2=finish==='metal'||((id==='wood-bed'||id==='cozy-sofa')&&finish==='wood');
      group.add(part);
    }
    return group;
  }
  return {create};
}
