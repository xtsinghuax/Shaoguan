import fs from 'node:fs'
let f,s;function start(name){f=name;s=fs.readFileSync(name,'utf8').replaceAll('\r','')}function sub(a,b){if(!s.includes(a))throw Error('Missing '+a);s=s.replaceAll(a,b)}function cut(a,b,t=''){let i=s.indexOf(a),j=b?s.indexOf(b,i):s.length;if(i<0||j<0)throw Error('Bad range '+a+' ... '+b);s=s.slice(0,i)+t+s.slice(j)}function done(){fs.writeFileSync(f,s)}
start('people.js')
sub('root.userData.pose = (phase=0,amount=0,running=false,time=0) => {','root.userData.pose = (phase=0,amount=0,running=false,time=0,air=0) => {')
sub('    const motion=saturate(amount), run=!!running','    const motion=saturate(amount)*(1-air*.86), run=!!running')
sub('      f.dz=-f.s*.093*sin(yaw)-f.z;',`      if(air){
        // Flex the knees and counterbalance the leading leg with the opposite arm.
        f.y=mix(f.y,f.s===1?.255:.161,air)
        f.z=mix(f.z,f.s===1?-.22:.195,air)
        f.pitch=mix(f.pitch,f.s===1?-.14:-.475,air)
      }
      f.dz=-f.s*.093*sin(yaw)-f.z;`)
sub('const lean=-.018-(run?.185:.039)*motion+breath*.005;', 'const lean=-.018-(run?.185:.039)*motion+breath*.005-air*.064;')
sub('      elbow.rotation.x=.226+(run?1.018:.139)*motion-s*swing*(run?.215:.143)+breath*.015;',`      elbow.rotation.x=.226+(run?1.018:.139)*motion-s*swing*(run?.215:.143)+breath*.015;
      if(air){
        shoulder.rotation.x=mix(shoulder.rotation.x,s>0?-.48:.76,air)
        shoulder.rotation.z+=air*.27*s
        elbow.rotation.x=mix(elbow.rotation.x,s>0?.88:1.045,air)
      }`)
done()
start('page.html')
sub('#joystick,#run{','#joystick,#run,#leap{')
sub('</style>',`#leap{right:calc(var(--pad) + 26px);bottom:calc(var(--pad) + 137px);width:57px;height:57px;border-radius:50%;font-size:14px;font-weight:600}
#leap:active{background:var(--sun);color:var(--ink)}
#leap:disabled{opacity:.45}
@media(max-height:530px) and (min-width:485px){#leap{right:calc(var(--pad) + 122px);bottom:38px}}
@media(min-width:761px) and (max-width:880px){#keys span:nth-child(5),#keys span:nth-child(6){display:none}}
</style>`)
sub('<kbd>Shift</kbd>跑步</span>','<kbd>Shift</kbd>跑步</span><span><kbd>空格</kbd>跳跃</span>')
sub('id="run" class="glass">跑步</button>', 'id="run" class="glass">跑步</button><button class="glass" id="leap" title="跳跃（空格）">跳跃</button>')
sub('按住 <kbd>Shift</kbd> 跑步。','按住 <kbd>Shift</kbd> 跑步，按 <kbd>空格</kbd> 起跳。')
sub('触屏可用左下摇杆移动，在画面上滑动环视。','触屏可用左下摇杆移动，滑动画面环视，点右下方的跳跃键起跳。落地后可再次起跳。高二楼两侧的楼梯可直接走上楼，沿外廊可以绕回另一侧。')
done()
start('tools/build.mjs')
sub("['田径场看台',31]", "['田径场看台',31],['高二楼广场侧梯',32],['高二楼临街侧梯',33],['高一楼连廊',28]")
done()
