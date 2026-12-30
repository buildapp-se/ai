
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const game = $("game");
  const canvas = $("sky");
  const ctx = canvas.getContext("2d", {alpha:false});
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PI = Math.PI;
  const TAU = PI * 2;
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const random = (a,b) => a + Math.random() * (b-a);
  const makeCanvas = (w,h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const rect = (c,x,y,w,h,color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  };

  function seeded(seed) {
    return () => {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function sprite(rows,palette) {
    const c = makeCanvas(Math.max(...rows.map(r=>r.length)),rows.length);
    const g = c.getContext("2d");
    rows.forEach((row,y) => {
      [...row].forEach((ch,x) => {
        if(palette[ch]) rect(g,x,y,1,1,palette[ch]);
      });
    });
    return c;
  }

  const starRows = [
    ".......kkk.......",
    "......kwwwk......",
    "......kwyyk......",
    ".....kwyyyyk.....",
    ".....kwyyyyk.....",
    ".kkkkwyyyyyykkkk.",
    "kwwwwyyyyyyyyywwk",
    "kwyyyyyyyyyyyyyok",
    ".koyyeyyyyye yyok.".replace(" ",""),
    "..koyeyyyy yeyok..".replace(" ",""),
    "...kyyyyyyyyyk...",
    "...kyyyoooyyyk...",
    "...kwyyyyyyyok...",
    "..kwyyyoooyyyok..",
    "..kyyookkkooyok..",
    "..kookk...kkook..",
    "...kk.......kk..."
  ];
  const gold = sprite(starRows,{
    k:"#472344",w:"#fffbd0",y:"#ffdc46",o:"#f59b27",e:"#44263c"
  });
  const pink = sprite(starRows,{
    k:"#4b1f56",w:"#fff0f8",y:"#ff83c4",o:"#e34491",e:"#522248"
  });
  const hourglass = sprite([
    "..kkkkkkkkkkkkk..",
    "..kwwwwwwwwwwwk..",
    "..koooooooooook..",
    "...kbbbbbbbbbk...",
    "...kbwllllllbk...",
    "....kbwyyyybk....",
    ".....kbyyybk.....",
    "......kbybk......",
    ".......kyk.......",
    "......kbybk......",
    ".....kblylbk.....",
    "....kblyyylbk....",
    "...kbltyyytlbk...",
    "...kbyyyyyyybk...",
    "..kkkkkkkkkkkkk..",
    "..kwwwwwwwwwwwk..",
    "..koooooooooook.."
  ],{
    k:"#161336",w:"#fff2b0",o:"#ef9d4c",b:"#9de5ff",
    l:"#4c4a89",y:"#ffdc58",t:"#ffe99c"
  });
  function icon(id,img) {
    const c = $(id);
    const g = c.getContext("2d");
    g.imageSmoothingEnabled=false;
    g.drawImage(img,0,0,c.width,c.height);
  }
  icon("scoreIcon",gold);
  icon("goldIcon",gold);
  icon("pinkIcon",pink);
  icon("timeIcon",hourglass);

  function sparkle(c,x,y,r,color) {
    rect(c,x,y-r,1,2*r+1,color);
    rect(c,x-r,y,2*r+1,1,color);
    if(r>=3)rect(c,x-1,y-1,3,3,color);
    rect(c,x,y,1,1,"#fffde6");
  }

  function drawMascot() {
    const c = $("mascot").getContext("2d");
    const half = [1,2,2,3,3,4,4,5,5,6,6,9,15,18,19,19,18,17,16,15,14,13,12,11,11,11,11,12,12,12,12,13,13,13,12,11];
    const inside = (x,y) => y>=0 && y<half.length &&
      Math.abs(x)<=half[y] && (y<30 || Math.abs(x)>=(y-29)*1.75);
    for(let y=0;y<36;y++){
      for(let x=-19;x<=19;x++){
        if(!inside(x,y))continue;
        rect(c,40+x-2,4+y-1,5,6,"#29183e");
      }
    }
    for(let y=0;y<36;y++){
      for(let x=-19;x<=19;x++){
        if(!inside(x,y))continue;
        let color = y>23 ? "#ffcc32" : "#ffdf43";
        if(!inside(x,y-2)||!inside(x-2,y-1)) color="#fff4a1";
        if(!inside(x+1,y+3)) color="#f79724";
        if(!inside(x+1,y+1)) color="#e66f28";
        if(!inside(x,y-1) && y<17)color="#fffbd0";
        rect(c,40+x,4+y,1,1,color);
      }
    }
    for(const x of [32,45]){
      rect(c,x,20,4,6,"#412442");
      rect(c,x+1,19,2,8,"#412442");
      rect(c,x+1,20,2,2,"#fffef1");
    }
    rect(c,29,26,5,2,"#ff9470");
    rect(c,47,26,5,2,"#ff9470");
    rect(c,37,26,2,2,"#572840");
    rect(c,42,26,2,2,"#572840");
    rect(c,38,28,5,1,"#572840");
    rect(c,39,29,3,1,"#572840");
    rect(c,28,17,5,1,"#fffbd0");
    rect(c,35,12,2,3,"#fffbd0");
    sparkle(c,12,14,4,"#ffe67a");
    sparkle(c,6,27,2,"#fff8cc");
    sparkle(c,20,34,2,"#fcbf53");
    sparkle(c,66,9,2,"#fff8c0");
    sparkle(c,70,25,4,"#ffdf67");
    sparkle(c,76,15,1,"#fff2c3");
    rect(c,15,7,2,2,"#f8b444");
    rect(c,63,34,2,2,"#f8b444");
  }
  drawMascot();

  const font = {
    A:["0111110","1111111","1100011","1100011","1111111","1111111","1100011","1100011","1100011"],
    B:["1111110","1111111","1100011","1100011","1111110","1100011","1100011","1111111","1111110"],
    D:["1111100","1111110","1100111","1100011","1100011","1100011","1100111","1111110","1111100"],
    E:["1111111","1111111","1100000","1100000","1111110","1111110","1100000","1111111","1111111"],
    F:["1111111","1111111","1100000","1100000","1111110","1111110","1100000","1100000","1100000"],
    G:["0111110","1111111","1100011","1100000","1101111","1101111","1100011","1111111","0111110"],
    I:["1111","1111","0110","0110","0110","0110","0110","1111","1111"],
    J:["0011111","0011111","0000011","0000011","0000011","0000011","1100011","1111111","0111110"],
    L:["1100000","1100000","1100000","1100000","1100000","1100000","1100000","1111111","1111111"],
    N:["1100011","1110011","1110011","1111011","1111111","1101111","1100111","1100111","1100011"],
    P:["1111110","1111111","1100011","1100011","1111111","1111110","1100000","1100000","1100000"],
    R:["1111110","1111111","1100011","1100011","1111110","1111100","1101110","1100111","1100011"],
    S:["0111110","1111111","1100000","1100000","0111110","0000011","0000011","1111111","0111110"],
    T:["1111111","1111111","0011100","0011100","0011100","0011100","0011100","0011100","0011100"],
    U:["1100011","1100011","1100011","1100011","1100011","1100011","1100011","1111111","0111110"],
    "!":["111","111","111","111","111","010","000","111","111"],
    " ":["000","000","000","000","000","000","000","000","000"]
  };

  function drawTitle(text) {
    const target = $("titleArt");
    const cells = [];
    let left = 0;
    const accent = /[ÄÅ]/.test(text);
    const top = accent ? 4 : 0;
    for(const letter of text){
      const shape = font[letter==="Ä"||letter==="Å"?"A":letter];
      if(!shape)continue;
      shape.forEach((row,y)=>{
        [...row].forEach((bit,x)=>{
          if(bit==="1")cells.push([left+x,top+y]);
        });
      });
      if(letter==="Ä"){
        for(let x of [1,2,4,5]){
          cells.push([left+x,1],[left+x,2]);
        }
      }
      if(letter==="Å"){
        for(let x of [2,3,4]){
          cells.push([left+x,0],[left+x,2]);
        }
        cells.push([left+2,1],[left+4,1]);
      }
      left+=shape[0].length+1;
    }
    target.width=left*3+9;
    target.height=(top+9)*3+14;
    const g = target.getContext("2d");
    const paint = (dx,dy,pad,color) => {
      for(const [x,y] of cells){
        rect(g,5+x*3+dx-pad,4+y*3+dy-pad,3+pad*2,3+pad*2,color);
      }
    };
    paint(0,5,4,"#100e2d");
    paint(0,0,4,"#100e2d");
    paint(0,4,2,"#6b335d");
    paint(0,3,1,"#bf562a");
    paint(0,2,0,"#ec8529");
    const grad=g.createLinearGradient(0,top*3+4,0,top*3+31);
    grad.addColorStop(0,"#fffce0");
    grad.addColorStop(.21,"#fff3a7");
    grad.addColorStop(.49,"#ffe66e");
    grad.addColorStop(.5,"#ffd34a");
    grad.addColorStop(.82,"#ffc338");
    grad.addColorStop(1,"#ffa72c");
    paint(0,0,0,grad);
    const set = new Set(cells.map(([x,y])=>x+","+y));
    for(const [x,y] of cells){
      if(!set.has(x+","+(y-1))){
        rect(g,5+x*3,4+y*3,3,1,y<top+4?"#fffde1":"#ffe68b");
      }
    }
    $("heading").textContent=text[0]+text.slice(1).toLowerCase();
  }
  drawTitle("STJÄRNFÅNGST");

  function makeBasket() {
    const c=makeCanvas(43,23);
    const g=c.getContext("2d");
    const outline="#271a38";
    for(let y=4;y<22;y++){
      const inset=2+Math.floor((y-4)/4);
      rect(g,inset,y,43-2*inset,1,outline);
      if(y<20){
        rect(g,inset+2,y,39-2*inset,1,"#a34e32");
        for(let x=inset+3;x<40-inset;x++){
          const row=Math.floor((y-5)/4);
          const col=(x+(row%2)*4)%8;
          let color=col===0?"#9e4c30":col===1?"#ffce69":"#e99743";
          if((y-5)%4===3)color="#bc6032";
          if(x>34-inset)color=col===0?"#7f3b2e":"#c07138";
          rect(g,x,y,1,1,color);
        }
      }
    }
    rect(g,6,20,31,2,outline);
    rect(g,8,19,27,1,"#f0a345");
    rect(g,3,0,37,1,outline);
    rect(g,1,1,41,2,outline);
    rect(g,0,3,43,5,outline);
    rect(g,2,2,39,4,"#ffbf57");
    rect(g,4,1,35,1,"#ffe38b");
    rect(g,5,2,33,3,"#57293b");
    rect(g,7,2,29,1,"#2f1e36");
    rect(g,2,5,39,2,"#ffcb64");
    rect(g,3,5,36,1,"#fff0a1");
    rect(g,4,8,35,4,outline);
    rect(g,5,8,33,3,"#de5068");
    rect(g,5,8,33,1,"#ff8b89");
    rect(g,6,10,31,1,"#ac3558");
    rect(g,17,7,9,6,outline);
    rect(g,18,6,7,8,outline);
    rect(g,18,8,7,4,"#f9b735");
    rect(g,19,7,5,6,"#ffdc62");
    rect(g,20,8,3,3,"#fff4a5");
    return c;
  }
  const basketSprite=makeBasket();

  let W=1,H=1,dpr=1,BW=1,BH=1;
  let bg,twinkles=[],fireflies=[],ripples=[];
  let basketWidth=100,basketHeight=52,starSize=42;
  let catchY=0,playW=0,playLeft=0;
  let state="ready";
  let elapsed=0,score=0,caught=0,best=0,streak=0;
  let nextSpawn=0,spawnCount=0,lastSpawnX=.5;
  let basketX=.5,targetX=.5;
  let bounce=0,animTime=0;
  let stars=[],particles=[],labels=[];
  let showerUntil=0,showerIndex=0;
  let activePointer=null;
  let inputMode="pointer";
  const keys=new Set();
  const duration=60;

  function buildBackground() {
    const rand=seeded(497223);
    const between=(a,b)=>a+rand()*(b-a);
    const scale=Math.max(1.1,Math.min(W/215,H/325));
    BW=Math.ceil(W/scale);
    BH=Math.ceil(H/scale);
    bg=makeCanvas(BW,BH);
    const g=bg.getContext("2d");
    g.imageSmoothingEnabled=false;
    const w=BW,h=BH;
    const horizon=Math.round(h*.79);
    const gradient=g.createLinearGradient(0,0,0,horizon);
    gradient.addColorStop(0,"#0b1034");
    gradient.addColorStop(.27,"#191952");
    gradient.addColorStop(.53,"#36317f");
    gradient.addColorStop(.76,"#7046a0");
    gradient.addColorStop(.9,"#bc629f");
    gradient.addColorStop(1,"#f79d88");
    g.fillStyle=gradient;
    g.fillRect(0,0,w,horizon+1);

    function glow(x,y,r,color) {
      const gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,color);
      gr.addColorStop(1,"transparent");
      g.fillStyle=gr;
      g.fillRect(x-r,y-r,r*2,r*2);
    }
    glow(w*.27,h*.35,h*.45,"#414eaf2c");
    glow(w*.81,h*.23,h*.3,"#6766bd22");
    glow(w*.56,h*.76,h*.48,"#ff9b9f30");

    twinkles=[];
    for(let i=0;i<w*h/240;i++){
      const x=Math.floor(rand()*w),y=Math.floor(rand()*h*.73);
      const bright=rand();
      g.globalAlpha=between(.28,.92);
      const color=rand()<.25?"#ebd4ff":rand()<.33?"#a0cafa":"#fff7dd";
      if(bright>.977){
        sparkle(g,x,y,2,color);
      }else if(bright>.91){
        sparkle(g,x,y,1,color);
      }else{
        rect(g,x,y,1,1,color);
      }
      if(bright>.91)twinkles.push({x,y,phase:rand()*TAU,r:bright>.977?2:1});
    }
    g.globalAlpha=1;

    const moonX=Math.round(w*(W<600?.84:.81));
    const moonY=Math.round(h*.213);
    const moonR=Math.round(Math.min(w*.052,h*.044));
    glow(moonX,moonY,moonR*4.2,"#bec8ff30");
    glow(moonX,moonY,moonR*2,"#fff2b925");
    for(let y=-moonR;y<=moonR;y++){
      for(let x=-moonR;x<=moonR;x++){
        const a=x*x+y*y;
        const b=(x-moonR*.46)**2+(y+moonR*.28)**2;
        if(a<=moonR**2 && b>(moonR*.87)**2){
          const color=a>(moonR-1.5)**2?"#edc99b":
            y>moonR*.4?"#ffe5aa":"#fff6ce";
          rect(g,moonX+x,moonY+y,1,1,color);
        }
      }
    }
    sparkle(g,moonX+moonR+4,moonY-4,2,"#ffe8aa");
    sparkle(g,moonX+moonR,moonY+6,1,"#fff1c8");

    function cloud(x,y,length,thickness,color,highlight) {
      x=Math.floor(x);y=Math.floor(y);length=Math.floor(length);
      const segments=[];
      let pos=0;
      while(pos<length){
        const sw=Math.floor(between(5,16));
        const lh=Math.max(1,Math.round((.25+Math.sin(PI*pos/length)*.75)*between(.4,1)*thickness));
        segments.push({pos,sw,lh});
        pos+=sw;
      }
      for(const s of segments){
        rect(g,x+s.pos,y-s.lh,s.sw+1,s.lh,color);
      }
      rect(g,x+3,y,length-4,1,highlight);
      rect(g,x+Math.floor(.2*length),y+2,Math.floor(.55*length),1,highlight);
      rect(g,x-7,y+3,Math.floor(.17*length),1,color);
      rect(g,x+length+3,y-1,Math.floor(.12*length),1,color);
    }
    const clouds=[
      [-.09,.29,.26,.026,"#302b716e","#51448970"],
      [.89,.34,.21,.023,"#302b716e","#51448970"],
      [.02,.48,.21,.021,"#62419366","#9d62b04d"],
      [.73,.5,.34,.038,"#744c996e","#bd6caf55"],
      [-.12,.59,.44,.047,"#77479a","#ab5aa5"],
      [.78,.62,.34,.037,"#8e4d9d","#ce6ba6"],
      [.19,.655,.19,.018,"#a75b9f","#ed86a8"],
      [.54,.685,.24,.018,"#ae5ca1","#f78ca5"],
      [-.06,.7,.25,.026,"#b564a3","#fb9b9f"]
    ];
    for(const [x,y,len,t,col,hi] of clouds)cloud(x*w,y*h,len*w,t*h,col,hi);

    function pine(x,y,size,color,light) {
      x=Math.round(x);y=Math.round(y);size=Math.round(size);
      const width=Math.max(1,Math.round(size*.055));
      rect(g,x-Math.floor(width/2),y-size,width,size,color);
      for(let j=0;j<5;j++){
        const yy=y-size+Math.round(j*size*.14);
        const hh=Math.max(2,Math.round(size*(.22+j*.018)));
        const ww=size*(.075+j*.027);
        for(let a=0;a<hh;a++){
          let spread=Math.floor(ww*(a/hh));
          if(a>hh*.8&&j>1)spread+=Math.floor(rand()*2);
          rect(g,x-spread,yy+a,spread*2+1,1,color);
          if(light&&spread>1&&a%3!==0){
            rect(g,x+spread-1,yy+a,2,1,light);
          }
        }
      }
    }

    function ridge(points,base,color,edge,trees) {
      let index=0,noise=0;
      const heights=[];
      for(let x=0;x<w;x++){
        const fraction=x/w;
        while(index<points.length-2&&fraction>points[index+1][0])index++;
        const [ax,ay]=points[index];
        const [bx,by]=points[index+1];
        const t=(fraction-ax)/(bx-ax);
        noise=noise*.8+(rand()-.5)*1.7;
        const y=Math.round(h*(ay+(by-ay)*t)+noise);
        heights.push(y);
        rect(g,x,y,1,base-y+1,color);
        if(edge&&by>ay)rect(g,x,y,1,1+Math.floor(rand()*2),edge);
      }
      if(trees){
        for(let x=0;x<w;x+=Math.floor(between(2,5))){
          pine(x,heights[x]+2,between(3,trees),color);
        }
      }
      return heights;
    }
    ridge([[0,.67],[.08,.61],[.16,.68],[.23,.638],[.36,.721],[.45,.688],[.55,.743],[.67,.66],[.73,.69],[.85,.615],[1,.68]],
      horizon,"#684888","#9960a3",0);
    ridge([[0,.69],[.12,.726],[.22,.683],[.32,.74],[.45,.758],[.58,.72],[.66,.745],[.8,.69],[.9,.73],[1,.65]],
      horizon,"#493977","#69488a",6);
    ridge([[0,.722],[.1,.747],[.19,.738],[.31,.773],[.46,.767],[.53,.783],[.69,.759],[.78,.74],[.88,.75],[1,.7]],
      horizon,"#292958",null,10);

    const water=g.createLinearGradient(0,horizon,0,h);
    water.addColorStop(0,"#a66c9f");
    water.addColorStop(.15,"#655398");
    water.addColorStop(.48,"#353c79");
    water.addColorStop(1,"#161d49");
    g.fillStyle=water;
    g.fillRect(0,horizon,w,h-horizon);
    rect(g,0,horizon,w,1,"#e398aa");

    ripples=[];
    for(let i=0;i<w*.83;i++){
      const y=Math.floor(between(horizon+2,h));
      const x=Math.floor(rand()*w);
      const len=Math.floor(between(2,15));
      const lit=Math.abs(x-w*.55)<w*.1+rand()*w*.12;
      rect(g,x,y,len,1,lit?"#e8a4c02c":"#121e4b33");
      if(i%8===0)ripples.push({x,y,len,phase:rand()*TAU});
    }
    for(let i=0;i<38;i++){
      const y=horizon+Math.floor(rand()**1.5*h*.14);
      const x=w*.55+between(-1,1)*(y-horizon+5)*1.1;
      rect(g,x,y,between(2,11),1,"#ffd2aa55");
    }

    function bank(side,width,level,color,treeColor) {
      for(let j=0;j<width;j++){
        const t=j/width;
        const x=side===1?j:w-1-j;
        const y=Math.round(level-(1-t)*h*.04+Math.sin(t*7)*2);
        rect(g,x,y,1,level-y+3,color);
        if(j%4===0){
          pine(x,y+2,between(6,16)*(1.3-t*.6),treeColor);
        }
        if(rand()<.4)rect(g,x,level+4+rand()*3,between(2,6),1,"#26234d55");
      }
    }
    bank(1,Math.round(w*.3),horizon+4,"#1d224b","#1d224b");
    bank(-1,Math.round(w*.24),horizon+7,"#232452","#232452");

    const cabinX=Math.round(w*.145);
    const cabinY=horizon-2;
    const u=Math.max(1,Math.round(Math.min(w/310,h/290)));
    const block=(x,y,bw,bh,color)=>rect(g,cabinX+x*u,cabinY+y*u,bw*u,bh*u,color);
    glow(cabinX,cabinY-5*u,19*u,"#ffac6444");
    block(-12,-10,24,11,"#231b3e");
    block(-11,-9,22,9,"#683a4c");
    for(let j=-8;j<0;j+=2)block(-11,j,22,1,"#492a44");
    block(5,-18,3,8,"#37213f");
    block(4,-18,5,1,"#8d4a57");
    for(let j=0;j<9;j++){
      block(-5-j,-18+j,10+j*2,1,"#231d40");
      block(-4-j,-18+j,8+j*2,1,"#573258");
      block(-5-j,-18+j,2,1,"#ab6073");
    }
    block(-14,-10,28,2,"#211a3a");
    block(-10,-8,6,6,"#341e3b");
    block(-9,-7,4,4,"#ffb35f");
    block(-9,-7,4,1,"#ffe9a7");
    block(-7,-7,1,4,"#ad5942");
    block(-9,-5,4,1,"#ad5942");
    block(2,-8,6,6,"#331e39");
    block(3,-7,4,4,"#ffbd67");
    block(3,-7,4,1,"#fff0b7");
    block(5,-7,1,4,"#b35949");
    block(3,-5,4,1,"#b35949");
    block(-2,-6,3,6,"#2b1d3d");
    block(-1,-4,1,1,"#ffca73");
    block(-2,-15,4,3,"#ffaf5d");
    block(0,-15,1,3,"#8a4053");
    block(-13,0,26,2,"#1c1b3d");
    for(let j=0;j<5;j++){
      block(5-j*2,-20-j*2,3+j,1,"#d8a4ca45");
    }
    for(let j=0;j<14;j++){
      rect(g,cabinX+between(-10,8)*u,horizon+6+rand()*12,between(1,5)*u,1,"#ffb76955");
    }

    const edgeSize=Math.min(w*.14,h*.17);
    for(let side of [-1,1]){
      const root=side===1?0:w-1;
      for(let i=0;i<10;i++){
        const x=root+side*edgeSize*between(0,1.4);
        const size=edgeSize*between(.3,1.05);
        pine(x,h*.94+between(-3,12),size,"#181c43","#282958");
      }
      for(let j=0;j<edgeSize*1.8;j++){
        const x=root+side*j;
        const y=h*.925+Math.pow(j/(edgeSize*1.8),1.2)*h*.085+between(-2,2);
        rect(g,x,y,1,h-y+3,"#101634");
        if(rand()<.25)rect(g,x,y-3,1,4,"#1d2750");
        if(rand()<.08)rect(g,x,y-3,1,1,"#ed9aab");
      }
      pine(root+side*edgeSize*.18,h*.97,edgeSize*1.65,"#101632","#222b52");
      pine(root+side*edgeSize*.61,h*.99,edgeSize*.96,"#111833","#222b52");
    }
    fireflies=[];
    for(let i=0;i<24;i++){
      const x=(i%2===0?rand()*.21:1-rand()*.21)*w;
      fireflies.push({x,y:between(.82,.98)*h,phase:rand()*TAU});
    }
  }

  function resize() {
    W=game.clientWidth;
    H=game.clientHeight;
    dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(W*dpr);
    canvas.height=Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.imageSmoothingEnabled=false;
    playW=Math.min(W,H*1.65);
    playLeft=(W-playW)/2;
    basketWidth=clamp(playW*.155,Math.min(83,W*.24),Math.min(172,H*.27,W*.28));
    if(W<600)basketWidth=Math.min(W*.25,102);
    basketHeight=basketWidth*23/43;
    starSize=clamp(basketWidth*.34,24,49);
    catchY=Math.min(H*.835,H-basketHeight-Math.max(25,H*.055));
    buildBackground();
  }

  function drawScenery(t) {
    ctx.drawImage(bg,0,0,W,H);
    ctx.save();
    ctx.scale(W/BW,H/BH);
    for(const s of twinkles){
      const glow=.5+.5*Math.sin(t*1.7+s.phase);
      ctx.globalAlpha=.15+glow*.7;
      sparkle(ctx,s.x,s.y,s.r,"#fff5d1");
    }
    for(const r of ripples){
      ctx.globalAlpha=.06+.12*(1+Math.sin(t*1.4+r.phase));
      rect(ctx,r.x+Math.sin(r.phase+t*.6)*2,r.y,r.len,1,"#f2b8c2");
    }
    for(const f of fireflies){
      ctx.globalAlpha=.1+.75*Math.max(0,Math.sin(t*1.8+f.phase));
      rect(ctx,f.x+Math.sin(t*.8+f.phase)*3,f.y+Math.cos(t+f.phase)*2,1,1,"#ffda78");
    }
    ctx.globalAlpha=1;
    if(!reduced){
      for(let i=0;i<2;i++){
        const p=((t+2.7*i)%8)/1.4;
        if(p<1){
          const x=BW*(i?.86:.33)-p*42;
          const y=BH*(i?.22:.11)+p*21;
          for(let j=0;j<18;j++){
            ctx.globalAlpha=(1-j/18)*Math.sin(p*PI)*.65;
            rect(ctx,x+j*2,y-j,2,1,"#ebd9ff");
          }
          sparkle(ctx,Math.round(x),Math.round(y),1,"#fff8ea");
        }
      }
    }
    ctx.restore();
  }

  function softGlow(x,y,r,color) {
    const glow=ctx.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,color);
    glow.addColorStop(1,"transparent");
    ctx.fillStyle=glow;
    ctx.fillRect(x-r,y-r,r*2,r*2);
  }

  function drawStar(x,y,size,isPink,phase,trail=1) {
    const img=isPink?pink:gold;
    const unit=size/17;
    const color=isPink?"#ff91cd":"#ffdf64";
    softGlow(x,y,size*.93,isPink?"#ff4bbd50":"#ffb52e42");
    if(trail){
      ctx.save();
      for(let i=0;i<4;i++){
        const offset=(i-1.5)*unit*2.7;
        const length=unit*(5+((i*3+2)%7))*trail;
        const yy=y-size*.28-length;
        ctx.globalAlpha=.24-i*.025;
        rect(ctx,x+offset,yy,Math.max(1,unit),length,color);
      }
      ctx.globalAlpha=.78;
      for(let i=0;i<3;i++){
        const f=(phase*.75+i*.33)%1;
        const px=x+Math.sin(phase*2+i*4)*size*.36;
        const py=y-size*(.5+f*.9)*trail;
        ctx.globalAlpha=(1-f)*.86;
        rect(ctx,px,py,Math.max(2,unit),Math.max(2,unit),color);
      }
      ctx.restore();
    }
    const s=size*(1+.025*Math.sin(phase*4));
    ctx.drawImage(img,Math.round(x-s/2),Math.round(y-s/2),Math.round(s),Math.round(s));
  }

  function drawIdleStars(t) {
    const desktop=W/H>1.12;
    const positions=desktop?
      [[.13,.37,1.02,0,false],[.855,.51,.91,2,true],[.24,.61,.7,4,false],[.72,.23,.55,1,false]]:
      [[.105,.245,.78,0,false],[.906,.567,.72,2,true],[.15,.68,.59,4,false],[.81,.69,.52,1,false]];
    for(const [x,y,s,phase,isPink] of positions){
      const size=starSize*s;
      drawStar(W*x,H*y+Math.sin(t*1.25+phase)*5,size,isPink,t+phase,.7);
    }
  }

  function basketCenter() {
    return playLeft+basketWidth/2+basketX*(playW-basketWidth);
  }

  function drawBasket(t) {
    const x=basketCenter();
    const y=catchY;
    const squish=Math.max(0,bounce);
    const bw=basketWidth*(1+squish*.09);
    const bh=basketHeight*(1-squish*.12);
    ctx.save();
    ctx.globalAlpha=.4;
    ctx.fillStyle="#101135";
    ctx.beginPath();
    ctx.ellipse(x,y+bh*.94,bw*.5,bh*.13,0,0,TAU);
    ctx.fill();
    ctx.restore();
    softGlow(x,y,bw*.76,squish>0?"#ffcd5538":"#ffc56c16");
    ctx.drawImage(basketSprite,Math.round(x-bw/2),Math.round(y-bh*.13+squish*4),Math.round(bw),Math.round(bh));
    if(state==="ready"){
      const unit=clamp(basketWidth/38,2,4);
      for(const d of [-1,1]){
        const left=x+d*(basketWidth*.65+Math.sin(t*3)*4);
        for(let i=0;i<5;i++){
          const xx=left+d*(2-Math.abs(2-i))*unit;
          rect(ctx,xx-unit,y+bh*.25+i*unit,unit*2,unit,"#292349");
          rect(ctx,xx-unit,y+bh*.25+i*unit-2,unit*2,unit,"#ffe69c");
        }
      }
    }
  }

  function setState(next) {
    state=next;
    game.dataset.state=next;
    $("menu").hidden=next==="playing";
    $("pause").hidden=next!=="playing";
    $("legend").hidden=next!=="playing";
    $("shade").hidden=next!=="paused"&&next!=="ended";
    $("result").hidden=next!=="ended";
    $("controls").hidden=next==="ended";
    $("banner").hidden=true;
    keys.clear();
    activePointer=null;
  }

  function updateHud() {
    $("score").textContent=String(score);
    const remaining=Math.max(0,Math.ceil(duration-elapsed));
    $("time").textContent=Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0");
    $("time").classList.toggle("urgent",remaining<=10&&remaining>0);
  }

  function start() {
    elapsed=0;
    score=0;caught=0;best=0;streak=0;
    nextSpawn=.05;spawnCount=0;lastSpawnX=.5;
    basketX=.5;targetX=.5;bounce=0;
    showerIndex=0;showerUntil=0;
    stars=[];particles=[];labels=[];
    inputMode="pointer";
    $("action").blur();
    setState("playing");
    updateHud();
    $("status").textContent="Spelet har börjat. Du har 60 sekunder.";
  }

  function pause() {
    if(state!=="playing")return;
    setState("paused");
    drawTitle("PAUS");
    $("description").textContent="Ta en liten paus under stjärnorna.";
    $("actionText").textContent="Fortsätt";
    $("status").textContent="Spelet är pausat.";
    $("action").focus({preventScroll:true});
  }

  function resume() {
    if(state!=="paused")return;
    $("action").blur();
    setState("playing");
    targetX=basketX;
    $("status").textContent="Spelet fortsätter.";
  }

  function finish() {
    elapsed=duration;
    updateHud();
    setState("ended");
    stars=[];particles=[];labels=[];
    drawTitle("TIDEN ÄR UTE!");
    $("result").textContent=score+" poäng";
    const countText=caught===1?"1 stjärna":caught+" stjärnor";
    $("description").textContent=caught===0?
      "Försök igen och fånga din första stjärna!":
      "Du fångade "+countText+". Som mest "+best+" i rad!";
    $("actionText").textContent="Spela igen";
    $("status").textContent="Tiden är ute. Du fick "+score+" poäng.";
    $("action").focus({preventScroll:true});
  }

  function announce(text) {
    const el=$("banner");
    el.textContent=text;
    el.hidden=false;
    el.classList.remove("show");
    void el.offsetWidth;
    el.classList.add("show");
  }
  $("banner").addEventListener("animationend",()=>{$("banner").hidden=true});

  function spawn() {
    const progress=elapsed/duration;
    const shower=elapsed<showerUntil;
    const isPink=spawnCount>0&&spawnCount%7===5;
    const travel=3.25-progress*1.18+random(-.12,.12);
    if(elapsed+travel>duration+.1)return;
    const margin=starSize*.7/playW;
    let x;
    if(spawnCount===0)x=.51;
    else if(shower)x=random(margin,1-margin);
    else{
      const reach=.45-progress*.09;
      x=random(Math.max(margin,lastSpawnX-reach),Math.min(1-margin,lastSpawnX+reach));
      if(Math.abs(x-lastSpawnX)<.1){
        x=clamp(x+(x<.5?.14:-.14),margin,1-margin);
      }
    }
    lastSpawnX=x;
    const drift=random(-.027,.027);
    stars.push({
      x,drift,age:0,travel,
      phase:random(0,TAU),
      size:isPink?1.12:random(.91,1.06),
      pink:isPink,missed:false
    });
    spawnCount++;
  }

  function starPosition(s) {
    const p=s.age/s.travel;
    const y=-starSize*.65+(catchY+starSize*.65)*(.78*p+.22*p*p);
    const x=playLeft+playW*(s.x+s.drift*Math.sin(p*PI));
    return {x,y};
  }

  function collect(s,x,y) {
    const value=s.pink?5:1;
    score+=value;
    caught++;
    streak++;
    best=Math.max(best,streak);
    bounce=1;
    $("score").textContent=String(score);
    $("score").classList.remove("pop");
    void $("score").offsetWidth;
    $("score").classList.add("pop");
    const colors=s.pink?["#ff83c4","#ffe0f4","#ee72fa","#ffffff"]:
      ["#fff1a1","#ffce3c","#fffced","#ffa448"];
    const amount=reduced?4:(s.pink?24:15);
    for(let i=0;i<amount;i++){
      const angle=random(-PI,-.05);
      const speed=random(.7,3.5)*starSize;
      particles.push({
        x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
        size:random(2,5),age:0,life:random(.35,.8),
        color:colors[Math.floor(Math.random()*colors.length)]
      });
    }
    labels.push({
      x:clamp(x,35,W-35),y:y-starSize*.45,
      text:"+"+value,age:0,pink:s.pink
    });
    if(streak%5===0&&elapsed>=showerUntil){
      announce(streak+" i rad!");
    }
  }

  function update(dt) {
    const oldTime=Math.ceil(duration-elapsed);
    elapsed+=dt;
    if(elapsed>=duration){finish();return}
    if(Math.ceil(duration-elapsed)!==oldTime)updateHud();

    const rainTimes=[19,43];
    if(showerIndex<rainTimes.length&&elapsed>=rainTimes[showerIndex]){
      showerUntil=elapsed+5;
      showerIndex++;
      announce("Stjärnregn!");
    }

    const left=keys.has("ArrowLeft")||keys.has("a");
    const right=keys.has("ArrowRight")||keys.has("d");
    if(inputMode==="keyboard"){
      basketX=clamp(basketX+(Number(right)-Number(left))*dt*1.05,0,1);
      targetX=basketX;
    }else{
      basketX+=(targetX-basketX)*(1-Math.exp(-35*dt));
    }
    bounce=Math.max(0,bounce-dt*4.5);

    if(elapsed>=nextSpawn){
      spawn();
      const cadence=elapsed<showerUntil?.29:.88-.39*elapsed/duration;
      nextSpawn=elapsed+cadence*random(.89,1.11);
    }

    const center=basketCenter();
    for(let i=stars.length-1;i>=0;i--){
      const s=stars[i];
      s.age+=dt;
      const p=starPosition(s);
      const radius=starSize*s.size*.34;
      if(!s.missed&&p.y+radius>=catchY&&p.y-radius<=catchY+basketHeight*.22&&
        Math.abs(p.x-center)<basketWidth*.45+radius){
        collect(s,p.x,catchY);
        stars.splice(i,1);
        continue;
      }
      if(!s.missed&&p.y-radius>catchY+basketHeight*.22){
        s.missed=true;
        streak=0;
      }
      if(p.y>H+starSize)stars.splice(i,1);
    }
    for(let i=particles.length-1;i>=0;i--){
      const p=particles[i];
      p.age+=dt;
      p.x+=p.vx*dt;
      p.y+=p.vy*dt;
      p.vy+=starSize*6*dt;
      if(p.age>=p.life)particles.splice(i,1);
    }
    for(let i=labels.length-1;i>=0;i--){
      const l=labels[i];
      l.age+=dt;
      l.y-=dt*65;
      if(l.age>.75)labels.splice(i,1);
    }
  }

  function drawEffects() {
    ctx.save();
    for(const p of particles){
      ctx.globalAlpha=1-p.age/p.life;
      rect(ctx,p.x,p.y,p.size,p.size,p.color);
    }
    ctx.textAlign="center";
    ctx.textBaseline="middle";
    ctx.lineJoin="round";
    for(const l of labels){
      ctx.globalAlpha=Math.min(1,(.75-l.age)*3);
      const size=clamp(starSize*.78,21,34)*(l.pink?1.18:1);
      ctx.font="900 "+Math.round(size)+"px 'Trebuchet MS',Arial,sans-serif";
      ctx.lineWidth=5;
      ctx.strokeStyle="#251938";
      ctx.strokeText(l.text,l.x,l.y);
      ctx.fillStyle=l.pink?"#ffb4de":"#fff39b";
      ctx.fillText(l.text,l.x,l.y);
    }
    ctx.restore();
  }

  function render() {
    const t=reduced?0:animTime;
    drawScenery(t);
    if(state==="ready"){
      drawIdleStars(t);
    }else{
      if(elapsed<showerUntil&&state==="playing"){
        const light=ctx.createLinearGradient(0,0,0,H*.7);
        light.addColorStop(0,"#9350cd32");
        light.addColorStop(1,"#eb9afa00");
        ctx.fillStyle=light;
        ctx.fillRect(0,0,W,H*.7);
      }
      for(const s of stars){
        const p=starPosition(s);
        ctx.save();
        if(s.missed)ctx.globalAlpha=.45;
        drawStar(p.x,p.y,starSize*s.size,s.pink,s.phase+s.age*2);
        ctx.restore();
      }
    }
    drawBasket(t);
    drawEffects();
  }

  function movePointer(e) {
    if(state!=="playing")return;
    const bounds=canvas.getBoundingClientRect();
    const x=e.clientX-bounds.left;
    targetX=clamp((x-playLeft-basketWidth/2)/(playW-basketWidth),0,1);
    inputMode="pointer";
  }

  canvas.addEventListener("pointerdown",e=>{
    if(state!=="playing"||!e.isPrimary)return;
    activePointer=e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    movePointer(e);
  });
  canvas.addEventListener("pointermove",e=>{
    if(e.pointerType==="mouse"||activePointer===e.pointerId)movePointer(e);
  });
  function release(e) {
    if(activePointer===e.pointerId)activePointer=null;
  }
  canvas.addEventListener("pointerup",release);
  canvas.addEventListener("pointercancel",release);
  canvas.addEventListener("lostpointercapture",release);

  $("action").addEventListener("click",()=>{
    if(state==="paused")resume();
    else if(state==="ready"||state==="ended")start();
  });
  $("pause").addEventListener("click",pause);

  window.addEventListener("keydown",e=>{
    const key=e.key.length===1?e.key.toLowerCase():e.key;
    if(key==="Escape"||key==="p"){
      if(e.repeat)return;
      if(state==="playing"){e.preventDefault();pause()}
      else if(state==="paused"){e.preventDefault();resume()}
      return;
    }
    if(key===" "||key==="Enter"){
      if(e.repeat){e.preventDefault();return}
      if(document.activeElement instanceof HTMLButtonElement)return;
      e.preventDefault();
      if(state==="ready"||state==="ended")start();
      else if(state==="paused")resume();
      else if(state==="playing")pause();
      return;
    }
    if(["ArrowLeft","ArrowRight","a","d"].includes(key)&&state==="playing"){
      e.preventDefault();
      inputMode="keyboard";
      keys.add(key);
    }
  });
  window.addEventListener("keyup",e=>{
    keys.delete(e.key.length===1?e.key.toLowerCase():e.key);
  });
  window.addEventListener("blur",()=>{if(state==="playing")pause()});
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden&&state==="playing")pause();
  });
  window.addEventListener("resize",resize);
  window.addEventListener("contextmenu",e=>{
    if(e.target===canvas)e.preventDefault();
  });

  resize();
  updateHud();
  let previous=performance.now();
  function frame(now) {
    let dt=Math.max(0,(now-previous)/1000);
    previous=now;
    if(state!=="paused")animTime+=Math.min(.1,dt);
    if(state==="playing"){
      if(dt>1){
        pause();
      }else{
        while(dt>0&&state==="playing"){
          const step=Math.min(dt,1/60);
          update(step);
          dt-=step;
        }
      }
    }
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
