import * as T from 'three';

// Local vehicle space uses metres, with the nose at -Z. One shared paint and
// sign atlas lets the entire parked fleet fit into one static batch.
const routes = ['22  韶关站','5  市一医院','6  曲仁五矿','4  韶冶四村','26  太阳城','31  龙归','30  韶钢','11  韶关东站'];
const black=0x141b20, rubber=0x21262b, chrome=0xc9d5dc, white=0xffffff;
const regions={}, vehicles=new Map();
let paint;
function getPaint(){
  if(paint)return paint;
  const a=document.createElement('canvas');
  a.width=1024;a.height=1024;
  const c=a.getContext('2d');
  c.fillStyle='#fff'; c.fillRect(0,0,1024,1024);
  function print(name,txt,x,y,w,h,bg,fg,size){
    c.fillStyle=bg;c.fillRect(x,y,w,h);
    c.font='bold '+size+'px "Microsoft YaHei",sans-serif';
    c.textBaseline='middle';c.textAlign='center';c.fillStyle=fg;
    c.fillText(txt,x+w*.5,y+h*.51,w*.92);
    regions[name]=[(x+2)/1024,1-(y+h-2)/1024,(x+w-2)/1024,1-(y+2)/1024];
  }
  routes.forEach((txt,i)=>{
    print('bus'+i,txt,4+512*(i%2),4+104*(i>>1),504,96,'#09171a','#ffac38',77);
    print('car'+i,'粤F·'+['Q1T68','A3N87','L059M','37B61','1P82X','662H3','18N07','T0399'][i],
      4+256*(i%4),440+74*(i>>2),244,66,'#1354b2','#f2f9ff',53);
    print('ev'+i,'粤F·D'+(12685+i*1637),4+256*(i%4),598+74*(i>>2),244,66,'#8add95','#152f39',51);
  });
  print('local','韶 关 公 交',4,754,500,96,'#f6fcff','#09506b',80);
  print('taxi','TAXI',516,754,196,96,'#0a364d','#deffff',69);
  print('flag','空 车',721,754,200,96,'#191f20','#ff493a',77);
  print('side','韶关出租',4,870,406,90,'#fff','#27578d',77);
  const tx=new T.CanvasTexture(a); tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
  paint=new T.MeshStandardMaterial({vertexColors:true,map:tx,roughness:.5,metalness:.15});
  return paint;
}

function build(type,n){
  const mat=getPaint(),bus=type==='bus',taxi=type==='taxi';
  const pos=[],col=[],uv=[],farSkip=[],colors=new Map();
  const shade=(value,k)=>new T.Color(value).multiplyScalar(k).getHex();
  function vert(p,v,u=.764,t=.065){
    if(!colors.has(v))colors.set(v,new T.Color(v).toArray());
    pos.push(...p);col.push(...colors.get(v));uv.push(u,t);
  }
  function tri(a,b,c,v){vert(a,v);vert(b,v);vert(c,v)}
  function face(a,b,c,d,v,top=v,label){
    const [l,h,r,k]=regions[label]||[.764,.065,.764,.065];
    vert(a,v,l,h);vert(b,v,r,h);vert(c,top,r,k);vert(a,v,l,h);vert(c,top,r,k);vert(d,top,l,k);
  }
  function side(x,y,z,w,h,v,top=v,sticker){
    const d=Math.sign(x)*w/2;
    face([x,y-h/2,z+d],[x,y-h/2,z-d],[x,y+h/2,z-d],[x,y+h/2,z+d],v,top,sticker);
  }
  function end(z,y,x,w,h,v,top=v,sticker){
    const d=Math.sign(z)*w/2;
    face([x-d,y-h/2,z],[x+d,y-h/2,z],[x+d,y+h/2,z],[x-d,y+h/2,z],v,top,sticker);
  }
  function box(x,y,z,w,h,d,v){
    const a=x-w/2,b=x+w/2,k=z-d/2,m=z+d/2,l=y-h/2,r=y+h/2;
    face([a,l,k],[a,r,k],[b,r,k],[b,l,k],v);face([a,l,m],[b,l,m],[b,r,m],[a,r,m],v);
    face([a,l,k],[a,l,m],[a,r,m],[a,r,k],v);face([b,l,m],[b,l,k],[b,r,k],[b,r,m],v);
    face([a,r,k],[a,r,m],[b,r,m],[b,r,k],v);face([a,l,k],[b,l,k],[b,l,m],[a,l,m],v);
  }
  // Rounded horizontal sections, joined into panels with an optional two-tone finish.
  function ring(y,w,f,r,b,c=b,x=0){
    return [[-w+b,f],[w-b,f],[w-b*.29,f+c*.29],[w,f+c],[w,r-c],[w-b*.29,r-c*.29],
      [w-b,r],[-w+b,r],[-w+b*.29,r-c*.29],[-w,r-c],[-w,f+c],[-w+b*.29,f+c*.29]]
      .map(([u,z])=>[x+u,y,z]);
  }
  function loft(rows,cap){
    let prev;
    for(const [r,v,h=v] of rows){
      if(prev)for(let i=0;i<12;i++){
        const j=(i+1)%12;
        face(prev[j],prev[i],r[i],r[j],v,h);
      }
      prev=r;
    }
    if(cap)for(let i=1;i<11;i++)tri(prev[0],prev[i+1],prev[i],cap);
  }
  function wheel(s,z,r,dist){
    const N=16,ringAt=(f,d)=>Array.from({length:N},(_,j)=>{
      const t=j*2*Math.PI/N;
      return [s*(dist+r*d),r+r*f*Math.cos(t),z+s*r*f*Math.sin(t)];
    });
    const a=ringAt(1.065,-.005),b=ringAt(1.16,-.019);
    for(let j=0;j<N;j++) {
      const k=(j+1)%N;
      if(Math.max(a[j][1],a[k][1])>=r*.85)
        face(a[k],a[j],b[j],b[k],0x10151b);
    }
    let edge=ringAt(1,-.62);
    const rimStart=pos.length/3+N*6;
    for(const [rad,offset,v] of [[1,.008,0x171b21],[.89,.068,0x31363b],[.64,.068,rubber],[.59,.074,chrome],
                                [.5,.041,0x758491],[.25,.082,null],[.19,.088,0xd4dce3]]){
      const next=ringAt(rad,offset);
      for(let i=0;i<N;i++){
        const j=(i+1)%N;
        face(edge[i],edge[j],next[j],next[i],v??(i%2?0x35404a:0xa8b8c4));
      }
      edge=next;
    }
    for(let j=1;j<N-1;j++)tri(edge[0],edge[j],edge[j+1],0x6a7885);
    farSkip.push([rimStart,pos.length/3]);
    const disc=ringAt(1.085,-.01);
    for(let j=1;j<N-1;j++)tri(disc[0],disc[j],disc[j+1],0x11171d);
  }
  function plate(sign,y,z){
    end(sign*z,y,0,.473,.153,black);
    end(sign*(z+.004),y,0,.441,.13,white,white,(bus||taxi?'ev':'car')+n);
  }
  const horizon=0x425f70;
  if(bus){
    const tint=n%2?0x7bbd47:0x42b1d6,trim=n%2?0x138675:0x0877a8;
    const section=(y,w=1.25,z=5.24)=>ring(y,w,-z,z,.22,.26);
    loft([
      [section(.21,1.15,5.13)],[section(.29,1.23,5.21),trim],[section(.41),tint],
      [section(1.14),tint],[section(1.2),0xf5faf8],[section(1.27),0xebf7fc],
      [section(2.8),black],[section(2.91,1.246,5.23),black],[section(3,1.19,5.18),tint],
      [section(3.05,1.09,5.07),0xe3ecec]
    ],0xecefee);
    box(0,.25,0,2.15,.22,9.95,black);
    loft([[ring(3.03,.91,-2.4,2.2,.16)],[ring(3.18,.90,-2.33,2.1,.18),0xa1afb0],
          [ring(3.25,.79,-2.2,2,.19),0xdddfdf]],0xf0f4f3);
    for(let i=0;i<8;i++)box(0,3.256,-1.64+.27*i,1.21,.008,.079,0x737e84);
    for(const s of [-1,1]){
      const X=s*1.253;
      side(X,.91,0,9.96,.06,n%2?0xfbdb62:0xfacc3b);
      side(X,.81,0,9.96,.105,n%2?0x1d9487:0x83c756);
      side(X,.36,0,9.96,.095,trim);
      side(X,.51,0,9.96,.04,0xd1eced);
      const segments=[-4.94,-3.85,-2.45,-1.05,.37,1.68,3.25,4.9];
      for(let i=0;i<segments.length-1;i++){
        const z=(segments[i]+segments[i+1])/2,len=segments[i+1]-segments[i]-.085;
        if(s===1&&(i===0||i===4)){
          side(X+s*.003,1.55,z,len+.07,2.52,black);
          for(const q of [-1,1]){
            side(X+s*.006,1.63,z+q*len*.25,len*.5-.065,2.21,0x122c39,horizon);
            side(X+s*.009,1.28,z+q*len*.25,len*.5-.065,.043,0xecbe3a);
          }
          side(X+s*.009,.35,z,len,.042,0xf8dc5b);
        }else{
          side(X,1.96,z,len,1.17,i%2?0x172d37:0x223643,horizon);
          side(X,2.67,z,len,.204,horizon,0x658494);
          side(X+s*.003,2.67,z,.038,.204,black);
          side(X+s*.003,1.49,z,len,.035,0x4c6872);
        }
      }
      side(X+s*.005,1.04,-.97,1.68,.22,white,white,'local');
      side(X+s*.005,2.38,-3.03,1.03,.22,white,white,'bus'+n);
      for(let i=0;i<7;i++)side(X+s*.005,.46+i*.047,4.22,1.16,.021,0x293738);
      for(const z of [-3.05,2.81])wheel(s,z,.478,1.265);
      for(const z of [-4.91,-1.88,1.89,4.82])side(X+s*.012,.615,z,.13,.048,0xfdad2a);
      // Front corners, mirrors and tail lamps.
      box(s*1.279,2.59,-4.95,.36,.055,.069,black);
      box(s*1.421,2.408,-4.966,.117,.41,.174,0x222c32);
      end(-5.244,.67,s*.827,.341,.434,black);
      end(-5.247,.72,s*.827,.295,.21,0xd0e0df,white);
      end(-5.247,.53,s*.827,.18,.067,0xffbd49);
      end(-5.248,2.79,s*.914,.095,.035,0xffc94f);
      end(5.244,.869,s*.925,.135,.65,0xa50f20);
      end(5.247,.954,s*.925,.114,.096,0xffba3e);
      end(5.247,.723,s*.925,.114,.068,0xf1edef);
      end(5.247,2.76,s*.924,.108,.062,0xfe3e36);
      end(-5.248,1.484,s*.468,.76,.023,0x141c20);
    }
    end(-5.244,1.92,0,1.99,1.278,0x1c2c35,0x6a90a1);
    end(-5.248,2.73,0,1.58,.286,white,white,'bus'+n);
    end(-5.244,1.102,0,2.06,.356,black);
    end(-5.248,.939,0,1.93,.039,chrome);
    end(-5.249,.88,0,.31,.101,0xd3dadd);
    end(-5.247,.49,0,1.17,.194,0x1a2a31);
    end(5.244,2.03,0,1.916,1.234,0x203945,horizon);
    end(5.248,2.711,0,1.12,.22,white,white,'bus'+n);
    for(let k=0;k<6;k++)end(5.244,.763+k*.058,0,1.32,.03,0x1c3540);
    plate(-1,.493,5.252);plate(1,.536,5.252);
  }else{
    const base=taxi?0x1e7abc:[0xe3e5e5,0x344554,0x919fa8,0xa82e2a,0x1c2429,0xc3b9a4,0x255982,0xeff2f2][n];
    const tint=taxi?0xf1f3f4:base;
    const dark=shade(base,.7),accent=shade(base,1.09);
    const c=(y,w,z)=>ring(y,w,-z,z,.283,.273);
    loft([[c(.149,.791,2.198)],[c(.198,.859,2.28),black],[c(.306,.89,2.337),dark],
      [c(.428,.9,2.35),base],[c(.678,.9,2.334),base,accent],
      [c(.777,.884,2.309),accent],[c(.826,.853,2.236),tint],
      [ring(.894,.809,-1.177,1.7,.156,.162),tint],
      [ring(.926,.792,-1.142,1.646,.152,.162),chrome],
      [ring(1.376,.668,-.39,1.006,.149,.161),0x263a47,0x608294],
      [ring(1.414,.65,-.342,.949,.148,.146),0x222b30],
      [ring(1.476,.56,-.225,.839,.141,.126),tint],
      [ring(1.496,.408,-.08,.675,.141,.126),tint]],tint);
    box(0,.21,0,1.61,.155,4.35,black);
    for(const s of [-1,1]){
      for(const z of [-1.402,1.401])wheel(s,z,.327,.908);
      function post(a,b,w,d,col){
        const x=s*.8,h=s*.675;
        face([x,.925,a+s*w],[x,.925,a-s*w],[h,1.381,b-s*d],[h,1.381,b+s*d],col);
      }
      post(.172,.158,.057,.044,black);
      post(-.974,-.225,.048,.044,tint);
      post(1.436,.803,.115,.078,tint);
      side(s*.903,.493,.22,.007,.37,dark);
      side(s*.903,.493,-.974,.007,.37,dark);
      side(s*.903,.34,-.014,1.981,.031,dark);
      for(const z of [.022,.856]){
        box(s*.896,.738,z,.035,.038,.167,0x6d7881);
        box(s*.913,.747,z,.016,.021,.141,chrome);
      }
      box(s*.878,1.005,-.792,.22,.049,.071,black);
      box(s*.964,1.038,-.815,.157,.09,.147,tint);
      box(s*.976,1.039,-.739,.117,.061,.009,0x5b7886);
      if(taxi)side(s*.904,.541,-.317,.57,.166,white,white,'side');
      // Lamp lenses continue around the rounded corners.
      for(const q of [-1,1]){
        const lamp=q<0?0xe2eef1:0xc21e26;
        end(q*2.352,.669,s*.506,.216,.119,lamp,q<0?white:0xf34745);
        const pts=[[s*.612,2.35],[s*.816,2.275],[s*.897,2.068]];
        for(let j=0;j<2;j++){
          const [x,z]=pts[j],[a,b]=pts[j+1];
          const start=[x,.606+j*.043,q*z],stop=[a,.649+j*.043,q*b];
          const u=[a,.763,q*(b-.006)],v=[x,.763,q*(z-.006)];
          const k=j===1&&q<0?0xf4ac39:lamp;
          if(s*q>0)face(start,stop,u,v,k);else face(stop,start,v,u,k);
        }
      }
      end(-2.355,.364,s*.507,.133,.049,0xe5f1f2);
      end(2.355,.332,s*.501,.167,.052,0xaa1620);
    }
    end(-2.354,.61,0,.789,.239,0x151f27);
    end(-2.354,.358,0,.715,.112,0x1c252b);
    for(let k=0;k<3;k++)end(-2.356,.539+k*.067,0,.73,.014,0x909eae);
    end(-2.359,.677,0,.099,.046,0xdde1e2);
    end(2.354,.667,0,.799,.022,chrome);
    end(2.354,.721,0,.103,.044,chrome);
    plate(-1,.469,2.362);plate(1,.517,2.355);
    if(taxi){
      loft([[ring(1.478,.356,.04,.244,.041)],[ring(1.515,.346,.043,.243,.04),black],
        [ring(1.67,.285,.064,.226,.031),0xf4f7f5],[ring(1.682,.26,.074,.22,.023),white]],white);
      face([.22,1.53,.04],[-.22,1.53,.04],[-.22,1.656,.057],[.22,1.656,.057],white,white,'taxi');
      end(.248,1.596,0,.446,.127,white,white,'flag');
    }
  }
  const g=new T.BufferGeometry();
  for(const [name,data,count] of [['position',pos,3],['color',col,3],['uv',uv,2]])
    g.setAttribute(name,new T.Float32BufferAttribute(data,count));
  g.userData.farSkip=farSkip;
  g.computeVertexNormals();
  return new T.Mesh(g,mat);
}
export function makeVehicle(type,variant=0){
  const n=(variant|0)&7,k=type+n;
  if(!vehicles.has(k))vehicles.set(k,build(type,n));
  const m=vehicles.get(k).clone();
  m.name=type+' '+n;
  m.castShadow=m.receiveShadow=true;
  return m;
}

