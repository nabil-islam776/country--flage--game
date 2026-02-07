function move(){
  let arenaRadius = 180; // half of arena width/height
  let flagW = 40;
  let flagH = 26;
  let r = arenaRadius - Math.max(flagW, flagH)/2 - 6; // 6 is border width
  let cx = arenaRadius;
  let cy = arenaRadius;

  nodes.forEach((el,i)=>{
    let a = Date.now()/(1000/speed) + i*2*Math.PI/nodes.length;
    el.style.left = cx + r*Math.cos(a) - flagW/2 + "px";
    el.style.top  = cy + r*Math.sin(a) - flagH/2 + "px";
  });
}

