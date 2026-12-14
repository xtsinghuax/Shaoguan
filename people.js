import * as T from 'three';

// Lengths are metres. All variants share the same skeleton and gait.
const TAU = Math.PI * 2, ankle = .09, hip = .929, femur = .427, tibia = .416;
const { sin, cos, atan2, sqrt, acos, abs, min, max } = Math;
const mix = (a,b,f) => a + (b-a)*f;
const saturate = a => max(0,min(1,a));
const smooth = a => a*a*(3-2*a);
const cache = new Map();
const cloth = new T.MeshStandardMaterial({vertexColors:true,roughness:.87,metalness:0});
const palettes = [
  // top, trousers, shoes, hair, skin, height multiplier
  [0xe7dfcd,0x293b51,0xf5f1e1,0x251d1d,0xd69671,1],
  [0xb5443c,0x2b384a,0xffecdd,0x261f1d,0xf1b08b,.926],
  [0x669899,0x33404a,0x17232e,0x23222a,0xd08961,1.014],
  [0xdcdcd4,0x717555,0xdad2c5,0x534538,0xc78861,.946],
  [0xb2c4df,0x353240,0x473938,0x1f1720,0xe79c76,.985],
  [0xe8ba5c,0x4a6177,0xf3dfcf,0x352321,0xe7aa87,.934],
  [0x353946,0x8a9082,0x282529,0x292421,0xbc805a,1.025]
];

function geometry(v) {
  if (cache.has(v)) return cache.get(v);
  const [top,pants,shoe,hair,skin] = palettes[v];
  const hero = !v, narrow = v===1||v===5, armX = narrow?.178:.202;
  const webbing = 0x233243, orange = 0xd66a27, rust = 0x9e4018, cream=0xffedbf;
  const P=[],C=[],I=[],J=[],W=[], col=new T.Color();
  const power = (x,p) => Math.sign(x)*Math.pow(abs(x),p);
  function vertex(bone, color, x,y,z, shade=1) {
    P.push(x,y,z);
    const upper = typeof bone === 'function' ? bone(y) : bone;
    const joint = Math.floor(upper), w = upper-joint;
    J.push(joint,w ? joint+1 : 0,0,0); W.push(1-w,w,0,0);
    col.setHex(color);
    C.push(col.r*shade,col.g*shade,col.b*shade);
    return P.length/3-1;
  }
  function join(a,b,n) {
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      I.push(a+i,a+j,b+i, a+j,b+j,b+i);
    }
  }
  function cap(a,b,n,end){
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      if(end) I.push(a+i,a+j,b);
      else I.push(a+j,a+i,b);
    }
  }
  // Loft a stack of horizontal ellipses [height, half-width, half-depth, z, x, occlusion].
  function loft(bone,color,rows,n=hero?12:7,exp=1) {
    let prev;
    rows.forEach(([y,rx,rz,z=0,x=0,shade=1],r)=>{
      const index=P.length/3;
      for(let i=0;i<n;i++){
        const a=i*TAU/n;
        vertex(bone,color,x+rx*power(sin(a),exp),y,z+rz*power(cos(a),exp),shade);
      }
      if(r) join(prev,index,n);
      if(!r||r===rows.length-1) cap(index,vertex(bone,color,x,y,z,shade),n,r>0);
      prev=index;
    });
  }
  function oval(bone,color,x,y,z,rx,ry,rz,n=hero?8:6) {
    loft(bone,color,[
      [y-ry,.3*rx,.3*rz,z,x,.75],[y-.52*ry,.87*rx,.87*rz,z,x,.93],
      [y+.23*ry,rx,rz,z,x],[y+.76*ry,.73*rx,.73*rz,z,x],[y+ry,.23*rx,.23*rz,z,x]
    ],n);
  }
  function pad(bone,color,x,y,z,dx,dy,dz,b=.002,n=hero?12:8) {
    const a=dx/2,d=dz/2,h=dy/2,be=min(b,h*.85,a*.65,d*.65);
    loft(bone,color,[
      [y-h,a-be,d-be,z,x,.7],[y-h+be,a,d,z,x,.91],
      [y+h-be,a,d,z,x],[y+h,a-be,d-be,z,x]
    ],n,.38);
  }
  function rod(bone,color,p,q,w,d=w,n=hero?6:4){
    const A=new T.Vector3(...p),B=new T.Vector3(...q);
    const t=B.clone().sub(A).normalize(),u=new T.Vector3(0,0,1);
    if(abs(t.z)>.85) u.set(0,1,0);
    u.cross(t).normalize();
    const v=t.clone().cross(u), k=P.length/3;
    for(const o of [A,B]) for(let i=0;i<n;i++){
      const a=i*TAU/n,x=cos(a)*w,z=sin(a)*d;
      vertex(bone,color,o.x+u.x*x+v.x*z,o.y+u.y*x+v.y*z,o.z+u.z*x+v.z*z);
    }
    join(k,k+n,n);
    cap(k,vertex(bone,color,...p),n,false); cap(k+n,vertex(bone,color,...q),n,true);
  }

  // Hip to waist, undershirt, top and soft folds.
  loft(0,pants,[[.823,.056,.032,.002,0,.63],[.861,.119,.067,.004,0,.86],[.92,.155,.101,.004,0,.89],[.961,.157,.111,0,0,.86],[1.032,.132,.093,0,0,.7]]);
  const waist = y=>saturate((y-.917)/.162);
  const sh = armX;
  loft(waist,top,hero?[
    [.949,.17,.126,.003,0,.7],[.958,.179,.132,.002,0,.92],[.98,.177,.132,.004],
    [1.005,.17,.126,.007,0,.81],[1.03,.177,.127,.006],[1.055,.168,.122,.008],
    [1.11,.163,.12,.01],[1.232,.182,.13,.005],[1.328,.196,.132],
    [1.402,.208,.115,0],[1.439,.192,.094,.006],[1.47,.09,.074,.003,0,.82]
  ]:[
    [.93,.168,.125,0,0,.8],[.995,.173,.127],[1.153,.148,.11],[1.325,sh,.121],[1.416,sh,.107],[1.477,.074,.073]
  ],hero?16:9,.92);
  loft(1,skin,[[1.427,.078,.071,.002,0,.64],[1.51,.058,.064,-.009,0,.84],[1.582,.06,.061,-.014,0,.6]],hero?10:6);
  if(hero) {
    loft(1,0xbbb49e,[[1.443,.096,.089],[1.47,.083,.081],[1.478,.076,.073]]);
    loft(1,top,[[1.447,.096,.089],[1.47,.085,.082],[1.476,.079,.076]]);
    pad(1,0xc6bba2,.079,1.311,-.119,.076,.065,.01,.003);
    pad(1,top,.079,1.314,-.122,.073,.061,.012,.003);
    pad(1,0x334351,.092,1.329,-.129,.032,.013,.004);
    pad(1,orange,.098,1.33,-.131,.009,.006,.002);
  }

  // Head, jaw and hair. Forehead and chin project forward, towards negative Z.
  loft(2,skin,[
    [1.519,.04,.047,-.06,0,.8],[1.543,.069,.079,-.037,0,.9],[1.595,.083,.092,-.029],
    [1.642,.085,.096,-.025],[1.686,.078,.09,-.016,0,.88],[1.724,.06,.068,-.013,0,.72]
  ],hero?16:8,.88);
  loft(2,hair,[
    [1.566,.063,.045,.031],[1.622,.09,.077,.012],[1.671,.097,.108,-.019],
    [1.72,.083,.095,-.023],[1.75,.046,.063,-.032,-.017],[1.759,.021,.027,-.034,-.016]
  ],hero?16:8);
  for(const s of [-1,1]){
    oval(2,skin,s*.082,1.602,-.019,.015,.026,.016,hero?8:4);
    if(hero) {
      oval(2,0xaf614e,s*.093,1.603,-.024,.006,.014,.008,6);
      oval(2,hair,s*.082,1.65,-.055,.011,.038,.03);
      rod(2,hair,[s*.015,1.639,-.123],[s*.039,1.642,-.116],.0036,.0034);
      rod(2,hair,[s*.038,1.642,-.116],[s*.054,1.64,-.104],.0034,.0032);
      oval(2,0x2f211f,s*.033,1.62,-.1155,.007,.005,.004,6);
      rod(2,0x563527,[s*.023,1.621,-.12],[s*.043,1.62,-.113],.0018);
      rod(2,0x9c5949,[0,1.563,-.12],[s*.022,1.565,-.113],.0024);
    } else {
      rod(2,hair,[s*.022,1.62,-.118],[s*.043,1.62,-.109],.004);
      rod(2,0x925442,[0,1.563,-.12],[s*.021,1.565,-.11],.0026);
    }
  }
  if(hero){
    loft(2,skin,[[1.585,.014,.011,-.119,0,.7],[1.593,.012,.014,-.122],[1.63,.006,.005,-.117]],7);
    for(let i=0;i<6;i++){
      const x=-.067+i*.025, y=1.66+.028*Math.abs(i-2)/3;
      loft(2,i%2?0x2e2322:hair,[
        [y,.004,.005,-.129+x*x*3.8,x-.005],
        [1.709,.024,.023,-.11+x*x*2.8,x+.006],
        [1.739,.019,.027,-.075+x*x*2.8,x*.73]
      ],7);
    }
  }
  if(narrow){
    oval(2,hair,0,1.628,.072,.095,.108,.054,8);
    if(v===1) oval(2,hair,0,1.643,.122,.056,.057,.053);
    else loft(2,hair,[[1.405,.049,.038,.107],[1.448,.054,.049,.094],[1.582,.03,.032,.111],[1.642,.029,.027,.098]]);
  }
  if(v===3||v===6){
    loft(2,top,[[1.661,.102,.118,-.021],[1.727,.092,.108,-.02],[1.77,.049,.066,-.015]],9);
    pad(2,top,0,1.667,-.138,.167,.014,.091);
  }

  // Padded travel pack, yoke, front zipper pocket, side straps, tag and zip pulls.
  if(hero||v===2) {
    pad(1,webbing,0,1.243,.14,.302,.419,.095,.037);
    loft(1,hero?orange:0x465068,[
      [1.022,.122,.059,.207,0,.58],[1.048,.153,.084,.2,0,.82],
      [1.1,.162,.09,.197],[1.339,.153,.086,.198],
      [1.408,.137,.079,.193],[1.443,.092,.056,.18]
    ],hero?16:8,.55);
    for(const s of [-1,1]){
      rod(1,webbing,[s*.121,1.42,.134],[s*.115,1.464,.052],.026,.016);
      rod(1,webbing,[s*.115,1.461,.066],[s*.108,1.454,-.073],.026,.016);
      rod(1,webbing,[s*.108,1.46,-.067],[s*.122,1.325,-.111],.023,.011);
      rod(1,webbing,[s*.122,1.335,-.111],[s*.145,1.18,-.065],.02,.011);
      rod(1,webbing,[s*.145,1.187,-.066],[s*.167,1.122,.04],.014,.011);
      rod(1,webbing,[s*.167,1.123,.034],[s*.14,1.081,.178],.014,.011);
      if(!hero)continue;
      pad(1,0x475765,s*.132,1.262,-.104,.044,.038,.02,.004);
      pad(1,webbing,s*.132,1.263,-.112,.027,.016,.005);
      rod(1,rust,[s*.136,1.288,.269],[s*.139,1.113,.27],.004);
      pad(1,webbing,s*.154,1.132,.193,.048,.132,.132,.018);
      pad(1,0x455263,s*.155,1.19,.192,.049,.014,.124,.005);
      rod(1,0x344453,[s*.15,1.31,.166],[s*.156,1.277,.242],.012,.008);
      rod(1,0x819292,[s*.146,1.304,.18],[s*.156,1.286,.219],.013,.009);
    }
    if(hero){
      for (const s of [-1,1]) rod(1,webbing,[s*.052,1.419,.17],[s*.038,1.475,.171],.011);
      rod(1,webbing,[-.04,1.474,.17],[.04,1.474,.17],.011);
      pad(1,rust,0,1.164,.276,.259,.198,.058,.028);
      pad(1,0xe37c35,0,1.166,.284,.25,.189,.06,.028);
      pad(1,rust,0,1.215,.314,.21,.011,.006);
      pad(1,0xff9855,0,1.224,.315,.207,.013,.008);
      rod(1,webbing,[.082,1.217,.321],[.087,1.179,.323],.005);
      pad(1,cream,.087,1.178,.322,.011,.018,.006);
      pad(1,webbing,0,1.334,.284,.097,.054,.008,.003);
      pad(1,cream,0,1.334,.29,.088,.045,.005);
      rod(1,webbing,[-.029,1.323,.294],[-.009,1.344,.294],.004);
      rod(1,webbing,[-.009,1.344,.294],[.012,1.323,.294],.004);
      rod(1,webbing,[.005,1.331,.294],[.014,1.339,.294],.004);
      rod(1,webbing,[.014,1.339,.294],[.028,1.323,.294],.004);
      pad(1,webbing,0,1.068,.287,.239,.024,.013,.006);
      loft(1,0x97c2c0,[[1.166,.026,.026,.192,-.164],[1.273,.027,.027,.192,-.164],[1.3,.014,.014,.192,-.164]],10);
      rod(1,0xe4e4d8,[-.164,1.291,.192],[-.164,1.31,.192],.018,.018,10);
    }
  }
  for(let side=0;side<2;side++) {
    const s=side?1:-1, X=s*.093, A=s*sh, upper=3+5*side, lower=upper+1, foot=upper+2;
    const sleeve=upper+3, arm=upper+4;
    // Continuous weights through knee, elbow and shoulder avoid gaps at full extension.
    const legWeight=y=>upper+saturate((.562-y)/.12);
    const legRows=hero?[
      [.14,.055,.057,.003,X,.73],[.15,.061,.062,.002,X],[.169,.06,.062,.005,X],
      [.192,.056,.053,0,X,.78],[.221,.062,.06,-.002,X],[.333,.065,.076,.01,X],
      [.394,.067,.069,.003,X],[.453,.066,.066,0,X,.89],[.481,.071,.072,-.008,X],
      [.498,.068,.073,-.006,X,.87],[.518,.069,.074,-.004,X],
      [.557,.072,.073,0,X],[.698,.083,.092,-.004,X],[.808,.093,.108,.003,X],
      [.873,.096,.115,.004,X*.95,.96],[.949,.081,.106,0,X*.91,.84]
    ]:[
      [.142,.053,.054,0,X,.8],[.322,.061,.067,0,X],[.451,.057,.059,0,X],[.502,.065,.068,-.005,X],
      [.555,.065,.065,0,X],[.792,.09,.095,0,X],[.882,.094,.109,0,X*.95],[.943,.078,.101,0,X*.91,.77]
    ];
    loft(legWeight,pants,legRows,hero?12:7);
    rod(lower,hero?0xd2c9b7:shoe,[X,.081,0],[X,.18,0],.046,.048,hero?10:6);
    if(hero){
      loft(lower,0x415267,[[.139,.061,.061,.003,X,.68],[.149,.063,.064,.003,X],[.171,.063,.064,.003,X],[.173,.057,.06,.003,X]]);
      rod(upper,0x445262,[s*.168,.779,-.032],[s*.174,.879,-.044],.003);
    }
    loft(foot,hero?0xe9e5d6:shoe,[
      [.001,.05,.109,-.047,X,.56],[.014,.057,.122,-.05,X,.74],[.036,.057,.124,-.05,X],[.044,.053,.117,-.051,X]
    ],hero?12:7,.67);
    loft(foot,shoe,[
      [.032,.056,.12,-.05,X,.82],[.063,.056,.117,-.049,X],[.095,.051,.089,-.024,X],[.124,.048,.062,-.001,X,.78]
    ],hero?12:7,.78);
    if(hero){
      pad(foot,webbing,X,.078,.061,.073,.053,.015,.006);
      pad(foot,orange,X,.094,.069,.031,.021,.007);
      rod(foot,webbing,[X+s*.055,.046,-.059],[X+s*.048,.091,.008],.009);
      rod(foot,webbing,[X+s*.055,.046,-.094],[X+s*.051,.088,-.027],.009);
      for(let j=0;j<4;j++) rod(foot,0xbfbdb4,[X-.03,.078+j*.009,-.133+j*.016],[X+.03,.078+j*.009,-.133+j*.016],.0036);
    }
    const armWeight=y=>sleeve+saturate((1.163-y)/.102);
    loft(armWeight,skin,[
      [.857,.027,.033,0,A],[.962,.036,.042,0,A],[1.035,.044,.048,-.005,A],
      [1.108,.04,.045,.003,A],[1.17,.044,.05,0,A],[1.271,.05,.058,0,A,.6]
    ],hero?10:6);
    loft(sleeve,top,[
      [1.196,.065,.071,.003,A,.68],[1.213,.068,.074,.001,A],[1.264,.063,.071,.002,A],
      [1.37,.074,.084,.003,A*.995],[1.423,.062,.062,.001,A*.937],[1.451,.033,.04,.005,A*.774]
    ],hero?12:7);
    loft(arm,skin,[
      [.717,.014,.02,-.02,A,.82],[.736,.022,.036,-.009,A],
      [.785,.027,.045,-.006,A],[.823,.03,.044,-.006,A],[.854,.025,.033,0,A],
      [.879,.026,.032,0,A,.91]
    ],hero?9:5);
    if(hero){
      loft(sleeve,0xc8c3b3,[[1.201,.068,.074,.002,A],[1.211,.07,.075,.002,A],[1.226,.069,.075,.002,A]]);
      rod(arm,skin,[A, .826, -.033],[A-s*.019, .781, -.049],.013);
      if(s===1) {
        rod(arm,webbing,[A,.861,0],[A,.885,0],.032,.035,10);
        pad(arm,0x5e6d74,A+.033,.874,0,.018,.041,.035,.005);
        pad(arm,0x101c26,A+.041,.874,0,.005,.033,.029);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(P,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(C,3));
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(J,4));
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));
  geo.setIndex(I); geo.computeVertexNormals();
  cache.set(v,geo);
  return geo;
}

// Stance and flight are separate parts of the same foot trajectory. The planted
// foot travels backwards by the distance the root covers over the same interval.
function step(f,u,run,weight,side) {
  const duty=run?.34:.555;
  const start=run?-.32:-.365, span=(run?2.30:1.38)*duty;
  let z,pitch,up=0;
  if(u<duty) {
    const k=u/duty;
    z=start+span*k;
    pitch=(run?.052:.15)*(1-smooth(saturate(k*4))) - (run?.66:.56)*smooth(saturate((k-.69)/.31));
  } else {
    const k=(u-duty)/(1-duty);
    z=start+span*(1-smooth(k))+(run?.189:.067)*sin(TAU*k);
    up=(run?.268:.056)*sin(Math.PI*k)**2*(1+.52*cos(Math.PI*k));
    pitch=mix(run?-.66:-.56,run?.052:.15,smooth(k))-(run?.52:.22)*sin(Math.PI*k);
  }
  f.z=mix(side*.027,z,weight);
  f.pitch=pitch*weight;
  f.y=ankle*cos(f.pitch)+(f.pitch>0?.064:-.155)*sin(f.pitch)+up*weight;
}

/** Root at ground level, facing -Z. One cycle covers 1.38 m walking or 2.30 m running. */
export function createPerson(variant=0) {
  const v=Math.abs(variant|0)%palettes.length;
  const root=new T.Group();
  root.name=v?'旅客 '+v:'旅行者';
  const body=new T.SkinnedMesh(geometry(v),cloth);
  body.name='行人';
  body.castShadow=body.receiveShadow=true;
  const bones=[], limbs=[];
  function joint(parent,x,y,z){
    const b=new T.Bone();
    b.position.set(x,y,z);
    bones.push(b);
    parent.add(b);
    return b;
  }
  const pelvis=joint(body,0,hip,0), spine=joint(pelvis,0,1.007-hip,0), head=joint(spine,0,.503,-.011);
  const sh=(v===1||v===5)?.178:.202;
  for(const s of [-1,1]){
    const thigh=joint(pelvis,s*.093,0,0);
    const shin=joint(thigh,0,-femur,0);
    const foot=joint(shin,0,-tibia,0);
    const shoulder=joint(spine,s*sh,.387,0);
    const elbow=joint(shoulder,0,-.283,0);
    limbs.push({s,thigh,shin,foot,shoulder,elbow,y:0,z:0,pitch:0});
  }
  root.add(body);
  body.bind(new T.Skeleton(bones));
  body.boundingSphere=new T.Sphere(new T.Vector3(0,.90,0),1.15);
  body.scale.setScalar(palettes[v][5]);
  root.userData.pose = (phase=0,amount=0,running=false,time=0,air=0) => {
    const motion=saturate(amount)*(1-air*.86), run=!!running, cycle=phase/TAU;
    const beat=cos(phase-.085), breath=sin(time*2.2+v), idle=sin(time*.96+v);
    const swing=beat*motion;
    const yaw=(run?.22:.136)*swing;
    const sway=(run?.017:.025)*sin(phase-.16)*motion+idle*.005*(1-motion);
    let level=mix(hip-.001+breath*.001,
      run?.89-.061*cos(2*(phase-1.06)):.896-.029*cos(2*(phase-.08)),motion);
    for(const f of limbs){
      const u=cycle+(f.s<0?.5:0);
      step(f,u-Math.floor(u),run,motion,f.s);
      if(air){
        // Flex the knees and counterbalance the leading leg with the opposite arm.
        f.y=mix(f.y,f.s===1?.255:.161,air)
        f.z=mix(f.z,f.s===1?-.22:.195,air)
        f.pitch=mix(f.pitch,f.s===1?-.14:-.475,air)
      }
      f.dz=-f.s*.093*sin(yaw)-f.z;
      level=min(level,f.y+sqrt(max(0,(femur+tibia-.001)**2-f.dz**2)));
    }
    pelvis.position.set(sway,level,0);
    pelvis.rotation.y=yaw;
    const lean=-.018-(run?.185:.039)*motion+breath*.005-air*.064;
    spine.rotation.set(lean,-yaw-(run?.155:.108)*swing,-sway*.64,'YXZ');
    head.rotation.set(-lean*.79-.018+.015*sin(time*.78+v),.087*swing+.102*idle*(1-motion),sway*.42);
    for(const f of limbs){
      const {s,thigh,shin,foot,shoulder,elbow,dz,y,pitch}=f;
      const dy=level-y;
      const r=sqrt(dz*dz+dy*dy);
      const bend=acos(max(-1,min(1,(r*r-femur*femur-tibia*tibia)/(2*femur*tibia))));
      const forward=atan2(dz,dy)+atan2(tibia*sin(bend),femur+tibia*cos(bend));
      thigh.rotation.set(forward,-yaw,(-sway+.011*s*(1-motion))/max(.4,dy),'YZX');
      shin.rotation.x=-bend;
      foot.rotation.set(pitch-forward+bend,-s*(.074-.05*motion),0);
      shoulder.rotation.set(-.114-(run?.39:.033)*motion-s*swing*(run?.69:.423)-lean,
        s*(run?.292:.035)*motion,s*(.109+.027*motion)+sway*.4,'ZYX');
      elbow.rotation.x=.226+(run?1.018:.139)*motion-s*swing*(run?.215:.143)+breath*.015;
      if(air){
        shoulder.rotation.x=mix(shoulder.rotation.x,s>0?-.48:.76,air)
        shoulder.rotation.z+=air*.27*s
        elbow.rotation.x=mix(elbow.rotation.x,s>0?.88:1.045,air)
      }
    }
  };
  root.userData.pose();
  return root;
}
