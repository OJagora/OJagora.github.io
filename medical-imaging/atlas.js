(()=>{
const mint='#bcebe0',jade='#53b7a5',deep='#145869',pale='#ecf7f5';
function render(g,i){
 g.lineCap='round';g.lineJoin='round';
 const disk=(x,y,r,f,s,w)=>circle(g,x,y,r,f,s,w);
 const stroke=(x,y,X,Y,c=ink,w=1)=>line(g,[x,y],[X,Y],c,w);
 const poly=(p,f,c,w=1)=>path(g,[...p,p[0]],c,w,f);
 function ellipse(x,y,a,b,r,c,edge,width=1){
  g.beginPath();g.ellipse(x,y,a,b,r,0,2*PI);
  if(c){g.fillStyle=c;g.fill()}if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
 }
 const shade=(x,y,X,Y,...stops)=>{const a=g.createLinearGradient(x,y,X,Y);stops.forEach((s,j)=>a.addColorStop(j/(stops.length-1),s));return a};
 const arc=(x,y,r,l,u,c,w)=>{g.beginPath();g.arc(x,y,r,l,u);g.strokeStyle=c;g.lineWidth=w;g.stroke()};
 const points=(n,fn)=>Array.from({length:n},(_,j)=>fn(j/(n-1)));
 function field(){
  ellipse(150,80,74,45,0,mint,sea);
  ellipse(125,69,20,17,.4,jade);
  ellipse(172,86,24,12,-.25,deep);
  disk(182,61,7,sea)
 }
 if(i===0){
  g.save();g.translate(150,76);g.rotate(-.16);
  poly([[-97,25],[28,53],[97,25],[-28,0]],deep,ink,1.3);
  for(let n=0;n<3;n++)ellipse(-34+n*32,25+n*2,8,24,-1.03,n===1?'#e4f9ea':jade);
  poly([[-97,25],[0,-58],[97,25],[28,53]],'#86ddce49');
  for(let n=-5;n<=5;n++)stroke(0,-58,n*16,44-3*Math.abs(n),'#59b6aa',1.05);
  for(let n=0;n<3;n++){
   const x=-27+n*27,y=-9+n*2;
   stroke(x-13,y-8,x+13,y+8,sea,12);stroke(x-13,y-8,x+13,y+8,'#dcf6ec',9);
   for(const k of [-1,1])disk(x+k*14,y+k*8,6.6,'#dcf6ec',sea,1.2)
  }
  stroke(0,-58,28,53,orange,2.4);disk(28,53,4,orange,white,1.2);
  stroke(-19,-59,19,-59,ink,8);g.restore()
 }
 if(i===1){
  g.save();g.translate(-10,22);g.scale(1,.93);
  const fn=(x,y)=>[69+127*x+62*y,96+38*x-75*y];
  for(let j=25;j>=0;j--){
   const x=j/25;
   const pts=points(100,y=>{
    const [u,v]=fn(x,y),z=k=>Math.sqrt(Math.max(0,1-k*k));
    return [u,v-38*z((y-.5)/.43)+10*z((y-.4-.14*Math.sin(x*5))/.13)-17*z((y-.51-.28*Math.cos(3.14*x))/.07)]
   });
   path(g,[fn(x,0),...pts,fn(x,1)],white,.9,shade(68+127*x,0,131+127*x,0,ink,sea,jade,'#f5f8c5',sea,ink));
   path(g,pts,'#1b5962',.6)
  }
  const last=points(90,y=>{const [u,v]=fn(1,y);return [u,v-40*Math.sqrt(Math.max(0,1-((y-.5)/.43)**2))-16*Math.sqrt(Math.max(0,1-((y-.23)/.07)**2))]});
  path(g,[fn(1,0),...last,fn(1,1)],orange,1.7,'#ffefe5');disk(...last[21],4,orange,white,1.5);g.restore()
 }
 if(i===2){
  const center=143;
  ellipse(center,111,82,24,0,pale,ice);
  for(let i=0;i<5;i++){
   const k=i*22;ellipse(center,111-k,58,14,0,null,'#7dc5b981',1);
   arc(center-58,111-k,1,0,6,sea,1)
  }
  arrow(g,center,111,center,10,ink,2.5,8);
  ellipse(center,49,71,22,0,null,sea,1.5);
  for(let i=0;i<9;i++){
   const a=PI*(1.12+i*.092);stroke(center,111,center+71*Math.cos(a),49+22*Math.sin(a),'#56b2a338',1.8)
  }
  arrow(g,center,111,204,38,orange,3.8,11);
  disk(center,111,4,deep);disk(204,38,4,orange);
  line(g,[204,38],[204,99],orange,1.2,[3,4]);stroke(center,111,204,99,jade,2)
 }
 if(i===3){
  g.save();g.translate(150,18);
  const points=[[-.78,1],[-.50,1],[0,1],[.5,1],[.78,1]];
  g.beginPath();g.moveTo(0,0);g.arc(0,0,122,.77,2.37);g.closePath();g.fillStyle=shade(0,0,0,130,mint,deep,ink);g.fill();g.save();g.clip();
  let seed=93;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  for(let j=0;j<3900;j++){const x=rnd()*180-90,y=rnd()*124;g.fillStyle='rgba(205,248,238,'+rnd()*.35+')';g.fillRect(x,y,1.4,1)}
  for(let j=0;j<8;j++)arc(-10,-1,50+j*7,.7,2.5,'#ade7d54d',1.2);
  ellipse(8,78,32,14,-.25,ink,white,1.5);
  stroke(0,0,26,121,orange,2);disk(16,75,3.8,orange,white,1);g.restore();
  arc(0,-5,24,.87,2.27,white,17);arc(0,-5,22,.86,2.28,ink,12);
  for(let j=-5;j<=5;j++)stroke(j*2.7,14-Math.abs(j)*.8,j*3,20-Math.abs(j)*.8,ice,1);
  g.restore()
 }
 if(i===4){
  ellipse(150,114,64,27,0,mint,jade);
  for(let k=0;k<2;k++){
   const x=k?177:124;
   ellipse(x,114,15,20,k?.4:-.4,sea);disk(x,111,6,k?orange:'#e0f5a2',white);
   for(let j=-3;j<=3;j++)stroke(x,111,x+j*13,64,'#00837780',1.25);
   stroke(x,111,x,25,k?orange:sea,2.8)
  }
  for(let k=0;k<22;k++)stroke(69+k*7.7,37,69+k*7.7,63,deep,4.6);
  stroke(65,30,235,30,ice,7);stroke(65,20,235,20,ink,9);
  for(let x of [124,177]){disk(x,27,8,'#fff4c8');disk(x,27,3,orange)}
 }
 if(i===5){
  ellipse(150,77,50,45,0,pale,ice);
  ellipse(133,75,12,23,-.24,mint);ellipse(167,75,12,23,.24,mint);
  for(let j=0;j<56;j++){const a=j*PI/28;
   stroke(150+80*Math.cos(a),77+57*Math.sin(a),150+91*Math.cos(a),77+66*Math.sin(a),j%4?deep:sea,5.1)}
  g.save();g.beginPath();g.ellipse(150,77,84,61,0,0,PI*2);g.clip();
  for(let j=0;j<15;j++){const a=j*PI/15,u=Math.cos(a)*110,v=Math.sin(a)*110;stroke(164-u,69-v,164+u,69+v,'#45b9a784',1.1)}
  stroke(64,126,259,14,orange,2.6);g.restore();
  disk(164,69,6,orange,white,1.6)
 }
 if(i===6){
  const x=141,y=51;
  stroke(52,y,201,y,sea,2);stroke(x,9,x,105,orange,2.3);
  stroke(27,y,61,y,ink,13);stroke(210,y-15,210,y+15,ink,5);
  stroke(x-15,9,x+15,9,deep,4);
  stroke(x-16,y-16,x+16,y+16,ice,8);stroke(x-16,y-16,x+16,y+16,white,1);
  for(let j=0;j<6;j++){
   const p=points(70,t=>[75+t*134,99+j*6+5*Math.sin(6*t)+8*Math.exp(-((t-.52)**2)/.022)]);
   path(g,p,[sea,deep,jade,ink,mint,sea][j],5)
  }
  path(g,points(120,t=>[225+53*t,y+Math.sin(58*t)*14*Math.sin(PI*t)]),orange,1.8);
  disk(x,105,4,orange,white,1.3)
 }
 if(i===7){
  for(const x of [128,172]){
   poly([[x,103],[95,40],[205,40]],x>150?'#ea51222b':'#00796f37');
   for(let i=0;i<5;i++)stroke(x,103,95+27.5*i,40,x>150?'#ea51227a':'#00796f7a',1)
  }
  poly([[106,8],[194,8],[180,34],[120,34]],ink);
  ellipse(150,38,54,8,0,mint,sea,1.6);
  for(let j=0;j<3;j++)stroke(60,106+5*j,240,106+5*j,[ice,deep,mint][j],3)
  for(const x of [128,172]){for(let k=3;k>0;k--)disk(x,103,10*k,null,x===128?'#279c8e66':'#f3724466',1.45);disk(x,103,5.6,x===128?sea:orange,white,1.7)}
 }
}
window.paintAtlas=()=>document.querySelectorAll('.atlas canvas').forEach((canvas,i)=>{
 canvas.width=900;canvas.height=465;
 const g=canvas.getContext('2d');g.scale(3,3);render(g,i);
});
paintAtlas()
})();