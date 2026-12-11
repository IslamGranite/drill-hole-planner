const DH=require('../src/dhcore.js');let fails=0;
const near=(a,b,tol,msg)=>{const ok=Math.abs(a-b)<=tol;if(!ok)fails++;console.log((ok?'ok  ':'FAIL'),msg,a.toFixed(3),'vs',b)};
const base={dip:55,dd:120,t:1,vertical:false,inc:60,az:300,pm:'slope',g:0,z0:300,haloHW:0,haloFW:0,dDip:0,margin:0,tail:15,tailMethod:'perc',method:'hybrid',cPerc:0,cCore:0,cHole:0};
// 1 hanging-wall holes on level ground (Supplementary B worked example)
[[15,19.2],[30,38.3],[50,63.9]].forEach(([D,x])=>{const r=DH.plan(base,{D});near(r.xc,x,0.05,`HW collar D=${D}`)});
let r=DH.plan(base,{D:50});near(r.beta,65,1e-6,'beta');near(r.lc,1/Math.sin(65*Math.PI/180),1e-6,'core intercept');near(r.sHW,50/Math.sin(Math.PI/3),1e-6,'L_h = D/sin i');
// 2 pad 20 m below the exposure
r=DH.plan({...base,pm:'pad'},{D:50,pz:280});near(r.xc,52.3,0.05,'pad -20 m collar');near(r.sHW,34.6,0.05,'pad -20 m length');
// 3 footwall side, dip 80, i 50
r=DH.plan({...base,dip:80,inc:50,az:120},{D:40});near(r.beta,30,1e-6,'footwall beta = dip - i');console.log('   fwSide',r.fwSide);
r=DH.plan({...base,dip:55,inc:60,az:120,azMode:'fw'},{D:40});console.log('   steep FW hole ->',r.ok?'ok?!':r.err); if(r.ok)fails++;
// 4 vertical holes
const V={...base,vertical:true};
r=DH.plan(V,{D:50});near(r.xc,50/Math.tan(55*Math.PI/180),1e-6,'vertical collar = D cot dip');near(r.sHW,50,1e-6,'vertical length = D');near(r.beta,35,1e-6,'vertical beta = 90-dip');near(r.lc,1/Math.cos(55*Math.PI/180),1e-6,'vertical intercept = t/cos dip');
r=DH.plan({...V,pm:'pad'},{D:50,pz:290});near(r.sHW,40,1e-6,'vertical from pad 10 m lower');
r=DH.plan({...V,pm:'slope',g:10},{D:50});near(r.zc,35.01*Math.tan(10*Math.PI/180),0.01,'vertical on slope: collar elevation');near(r.sHW,50+r.zc,1e-6,'vertical on slope: length');
// fixed pad, vertical: 20 m down dip (dd 120), same elevation
const dd=120*Math.PI/180;r=DH.plan({...V,pm:'fix'},{x:20*Math.sin(dd),y:20*Math.cos(dd),pz:300});near(r.D,20*Math.tan(55*Math.PI/180),1e-6,'vertical fixed pad: depth = x tan dip');
r=DH.plan({...V,pm:'fix'},{x:-5*Math.sin(dd),y:-5*Math.cos(dd),pz:300});console.log('   vertical on footwall ->',r.ok?'ok?!':r.err);if(r.ok)fails++;
// 5 core window with halo and margin
r=DH.plan({...base,haloHW:2,haloFW:1,margin:1},{D:50});
const sb=Math.sin(65*Math.PI/180);near(r.coreFrom,r.sHW-2/sb-1,1e-6,'core starts: halo + margin before HW contact');near(r.coreTo,r.sFW+1/sb+1,1e-6,'core ends: halo + margin past FW contact');
near(r.eoh,r.coreTo+15,1e-6,'EOH');near(r.percM,r.coreFrom+15,1e-6,'percussion metres');
// 6 dip uncertainty widens the window
const r0=DH.plan({...base},{D:50}),r1=DH.plan({...base,dDip:5},{D:50});console.log('   window no dDip',(r0.coreTo-r0.coreFrom).toFixed(2),'with ±5°',(r1.coreTo-r1.coreFrom).toFixed(2));if(!(r1.coreTo-r1.coreFrom>r0.coreTo-r0.coreFrom))fails++;
const v5=DH.plan({...V,dip:75,dDip:5},{D:50});console.log('   vertical, dip 75±5: core window',v5.coreFrom.toFixed(1),'-',v5.coreTo.toFixed(1),'m');
// 7 costs
r=DH.plan({...base,haloHW:2,haloFW:1,margin:1,cPerc:10,cCore:40,cHole:100},{D:50});near(r.cost,100+r.percM*10+r.coreM*40,1e-6,'cost');near(r.costAllCore,100+r.eoh*40,1e-6,'all-core cost');
console.log('   intervals',JSON.stringify(DH.intervals({...base,haloHW:2,haloFW:1,margin:1},r).map(x=>[x.from.toFixed(1),x.to.toFixed(1),x.method,x.unit])));
// 8 UTM round trip and a known point (lat 27.1020, lon 33.2550 -> zone 36)
const u=DH.ll2utm(27.102,33.255,36),b=DH.utm2ll(u.E,u.N,36,false);near(b.lat,27.102,1e-8,'UTM round trip lat');near(b.lon,33.255,1e-8,'UTM round trip lon');console.log('   E,N',u.E.toFixed(2),u.N.toFixed(2),'conv',u.conv.toFixed(4));
console.log(fails?`${fails} FAILED`:'ALL PASSED');process.exit(fails?1:0);
