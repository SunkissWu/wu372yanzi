export const yardFurniture = Object.freeze({
  bench: {name:'庭院長椅', width:1.9, depth:.66, pivot:[-5,-7,0]},
  planter: {name:'庭院花箱', width:1.35, depth:.7, pivot:[2.5,-5.5,0]},
  lamp: {name:'庭院燈', width:.55, depth:.55, pivot:[2,-8.5,0]}
});

export const yardGrid = Object.freeze({left:-7.5,right:7.5,front:-10,back:4});

// Preserve the cottage/side room, fixed furnishings, walking path, crop access and pet lawn.
export const yardReserved = Object.freeze([
  [-3.9,4.25,-3.5,2.25],[-1.13,1.13,-10,-2.25],
  [-6.75,-3.55,-5.13,-3.57],[3.55,6.75,-5.13,-3.57],
  [2.74,6.85,-9.65,-6.13],[-7.5,-6.5,-9.1,-7.9],[6.5,7.5,-9.1,-7.9],
  [-7.5,-6.5,2,3],[6.5,7.5,2,3]
]);

export function yardFootprint(id,[x,z,turn]){
  const {width,depth}=yardFurniture[id];
  const [hx,hz]=(turn%2?[depth,width]:[width,depth]).map(size=>size/2);
  return [x-hx,x+hx,z-hz,z+hz];
}

export function yardPlacementAllowed(id,pose,layout){
  if(!Object.hasOwn(yardFurniture,id)||!Array.isArray(pose)||pose.length!==3)return false;
  const [x,z,turn]=pose;
  if(!Number.isSafeInteger(x*2)||!Number.isSafeInteger(z*2)||![0,1,2,3].includes(turn)||
     typeof x!=='number'||typeof z!=='number')return false;
  const [left,right,front,back]=yardFootprint(id,pose);
  if(left<yardGrid.left||right>yardGrid.right||front<yardGrid.front||back>yardGrid.back)return false;
  const overlaps=([x0,x1,z0,z1])=>left<x1&&right>x0&&front<z1&&back>z0;
  if(yardReserved.some(overlaps))return false;
  return Object.entries(layout).every(([other,p])=>other===id||!overlaps(yardFootprint(other,p)));
}

export function validYardLayout(layout){
  if(!layout||Array.isArray(layout)||typeof layout!=='object')return false;
  const entries=Object.entries(layout);
  return entries.every(([id])=>Object.hasOwn(yardFurniture,id))&&
    entries.every(([id,pose])=>yardPlacementAllowed(id,pose,{}))&&
    entries.every(([id,pose])=>yardPlacementAllowed(id,pose,layout));
}
