// 360 degree exercise guide: a jointed figure drawn on a canvas.
// Axes in metres: x sideways, y up, z forward. A pose gives pelvis p:[y,z], torso lean t (degrees, 90 = face down, -90 = face up),
// hands h / hl, ankles f / fl ([x,y,z]; the other side mirrors when hl or fl is left out). ep, kp: where elbows and knees point.
const GUIDE=(()=>{
const rad=Math.PI/180,add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(...a),unit=a=>mul(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mx=a=>[-a[0],a[1],a[2]];
const B={p:[.92,0],t:0,h:[.24,.87,.05],f:[.11,.07,0],ep:[.3,-.3,-1],kp:[.15,0,1],o:[0,-.25,1]};
const P=(...o)=>Object.assign({},B,...o);
const SIT={p:[.52,0],f:[.18,.07,.42],kp:[.1,1,.6]},LIE={p:[.5,.25],t:-90,f:[.22,.07,.66],kp:[.2,1,.4],ep:[1,-1,0]},INC={p:[.5,.2],t:-55,f:[.22,.07,.62],kp:[.2,1,.4],ep:[1,-1,0]};
const SUP={p:[.11,0],t:-90,h:[.26,.06,-.05],kp:[0,1,0],ep:[1,0,0],o:[0,1,.2]};
const HINGE={p:[.85,-.25],t:55,ep:[.5,.3,-1]};
const plank=(sy,hx,hz=.55,o={})=>{const ay=.12,az=-.73,dy=sy-ay,dz=Math.sqrt(1.35**2-dy*dy);return P({p:[ay+.63*dy,az+.63*dz],t:Math.acos(dy/1.35)/rad,h:[hx,.05,hz],ep:[.7,.1,-1],f:[.1,ay,az],kp:[0,-1,0],o:[0,-1,.35]},o)};
const two=(base,a,b,x={})=>({k:[P(base,a),P(base,b)],...x});
const curl=(x={},base={})=>two(base,{h:[.19,.9,.14],ep:[0,-1,-.15]},{h:[.19,1.33,.2],ep:[0,-1,-.15]},x);
const ST={f:[.12,.07,.2],fl:[-.12,.07,-.2]};
const row=(hx,x,o={})=>two({...HINGE,...o},{h:[hx,.6,.2]},{h:[hx+.03,.9,-.02]},x);
const down=(hx,x,o={})=>two({...SIT,t:-12,...o},{h:[hx,1.52,.1],ep:[.5,-1,0]},{h:[hx*.9,1.1,.2],ep:[.6,-1,-.2]},x);
const gait=(s,l,lean,arm,fast)=>{const f=(a,b,la,lb,y)=>P({p:[y,0],t:lean,f:[.09,.07+la,a],fl:[-.09,.07+lb,b],h:arm?[.22,1.12,b>a?.25:-.12]:[.24,.9,b*.7],hl:arm?[-.22,1.12,a>b?.25:-.12]:[-.24,.9,a*.7],ep:[.2,-.5,-1]});return{k:[f(s,-s,0,l*.6,.88),f(0,-.1,0,l,.91),f(-s,s,l*.6,0,.88),f(-.1,0,l,0,.91)],ms:fast,loop:1}};
const seat={bx:[[0,.19,0,.08,.38,.08],[0,.43,0,.36,.08,.36]]},seatB={bx:[[0,.19,0,.08,.38,.08],[0,.43,0,.36,.08,.36],[0,.8,-.17,.3,.62,.06]]},bench={bx:[[0,.37,-.05,.3,.08,1.2],[0,.17,.4,.06,.32,.06],[0,.17,-.5,.06,.32,.06]]},incB={bx:[[0,.4,.2,.3,.08,.36]],sl:[[0,.43,.08],[0,.86,-.5]]};
const kick=(...pts)=>({k:[P({h:[.12,1.9,.05],hl:[-.12,1.9,.05],f:[.11,.07,-.2],fl:[-.11,.07,0],ep:[1,0,0]}),...pts.map(f=>P({h:[.12,1.9,.05],hl:[-.12,1.9,.05],ep:[1,0,0],f,fl:[-.11,.07,0],o:[0,.6,.6],t:-4}))]});
const guard={h:[.12,1.28,.26],hl:[-.12,1.28,.3],ep:[.4,-1,0]};
const L={
bench:two(LIE,{h:[.34,1.04,-.2]},{h:[.42,.64,-.16]},{bar:1,...bench}),incline:two(INC,{h:[.34,1.31,-.12]},{h:[.42,.9,.02]},{bar:1,...incB}),
fly:two(LIE,{h:[.1,1.03,-.25],ep:[1,-.2,0]},{h:[.66,.52,-.25],ep:[0,-1,0]},{db:'z',...bench}),pullover:two(LIE,{h:[.05,1.04,-.25],ep:[1,0,0]},{h:[.05,.56,-.77],ep:[1,.6,0]},{db1:1,...bench}),
pecdeck:two(SIT,{h:[.64,1.02,.2],ep:[.4,-1,-.5]},{h:[.08,1.02,.5],ep:[1,-.4,0]},{grip:1,...seatB}),
smithbench:two(LIE,{h:[.34,1.04,-.2]},{h:[.42,.64,-.2]},{bar:1,rail:-.2,...bench}),smithincline:two(INC,{h:[.34,1.31,-.1]},{h:[.42,.9,-.1]},{bar:1,rail:-.1,...incB}),
ironcross:two({t:5},{h:[.68,1.5,.12],ep:[0,-1,-.3]},{h:[.07,1.0,.44],ep:[1,-.2,0]},{cab:[[1.1,2,0],[-1.1,2,0]]}),highfly:two({...ST,t:10},{h:[.66,1.48,.15],ep:[0,-1,-.3]},{h:[.07,.86,.4],ep:[1,0,0]},{cab:[[1.1,2,0],[-1.1,2,0]]}),lowfly:two(ST,{h:[.5,.98,.08]},{h:[.08,1.36,.48],ep:[1,-.5,0]},{cab:[[1.1,.15,0],[-1.1,.15,0]]}),
pushup:{k:[plank(.58,.27),plank(.2,.3)]},knuckle:{k:[plank(.58,.24),plank(.22,.26)]},fingertip:{k:[plank(.6,.27),plank(.24,.3)]},closepush:{k:[plank(.58,.07),plank(.22,.07)]},
yogapush:{k:[plank(.58,.25),plank(.2,.28),plank(.58,.25),P({p:[.8,-.25],t:134,h:[.25,.05,.55],f:[.1,.12,-.73],o:[0,-.7,.7],ep:[1,0,0]})],loop:1},
pecdip:two({f:[.08,.5,-.3],h:[.27,1.12,0],ep:[0,0,-1]},{p:[1.16,0]},{p:[1.08,0],s:.08},{pb:1}),
cablecurl:curl({cab:[[0,.1,.55]],cb:1}),curl:curl({bar:1}),revcablecurl:curl({cab:[[0,.1,.55]],cb:1}),hammer:curl({db:'z'}),
preacher:two({p:[.52,-.12],t:20,f:[.24,.07,.28],kp:[.5,1,.6],ep:[0,-1,.5]},{h:[.14,.64,.46]},{h:[.14,1.02,.34]},{cab:[[0,.1,1]],cb:1,bx:[[0,.19,-.12,.08,.38,.08],[0,.43,-.12,.34,.08,.32]],sl:[[0,.78,.16],[0,.55,.42]]}),
conccurl:two({p:[.5,0],t:38,f:[.24,.07,.36],kp:[.4,1,.6],ep:[0,-1,.1]},{h:[.11,.42,.56]},{h:[.11,.88,.5]},{cab:[[0,.1,1]],cb:1,bx:[[0,.18,.12,.24,.36,.06],[0,.18,-.55,.24,.36,.06],[0,.4,-.2,.3,.08,.9]]}),
dbrevcurl:two({...SIT,ep:[0,-1,-.15]},{h:[.2,.62,.3]},{h:[.19,.93,.22]},{db:'x',...seat}),altrevcurl:{k:[P({h:[.2,1.33,.2],hl:[-.22,.87,.08],ep:[0,-1,-.15]}),P({h:[.22,.87,.08],hl:[-.2,1.33,.2],ep:[0,-1,-.15]})],db:'x'},
backwristcurl:two({h:[.16,.87,-.15],ep:[.3,0,-1]},{hd:[0,-1,0]},{hd:[0,-.3,-1]},{cab:[[0,.1,-.6]],cb:1}),
wristcurl:two({p:[.5,0],t:38,f:[.16,.07,.4],kp:[.1,1,.6],h:[.15,.58,.46],ep:[.5,-.3,-1]},{hd:[0,-.8,.6]},{hd:[0,.8,.5]},{cab:[[0,.1,1.1]],cb:1,bx:[[0,.18,.12,.24,.36,.06],[0,.18,-.55,.24,.36,.06],[0,.4,-.2,.3,.08,.9]]}),
ohtriceps:two({...SIT,ep:[.3,1,.3]},{h:[.05,1.55,0]},{h:[.05,1.2,-.22]},{db1:1,...seat}),
triceps:two({t:8,ep:[.1,-.2,-1]},{h:[.1,1.22,.32]},{h:[.2,.9,.14]},{cab:[[0,2.1,.5]],cb:1}),lowpulley:two({...ST,ep:[.2,1,.4]},{h:[.1,1.94,.08]},{h:[.1,1.6,-.2]},{cab:[[0,.15,-.6]],cb:1}),
singledip:two({f:[.1,.07,.72],o:[0,1,.4],h:[.22,.5,-.2],ep:[0,0,-1],kp:[0,1,0]},{p:[.56,0],t:-4},{p:[.3,.03],t:-2},{bx:[[0,.43,-.32,1,.08,.28],[.38,.2,-.32,.06,.4,.2],[-.38,.2,-.32,.06,.4,.2]]}),
benchdip:two({f:[.1,.52,.8],o:[0,1,.2],h:[.22,.5,-.2],ep:[0,0,-1],kp:[0,1,0]},{p:[.56,0],t:-4},{p:[.3,.03],t:-2},{bx:[[.38,.2,-.32,.06,.4,.2],[-.38,.2,-.32,.06,.4,.2],[0,.43,-.32,1,.08,.28],[.3,.2,.86,.06,.4,.2],[-.3,.2,.86,.06,.4,.2],[0,.42,.86,.8,.08,.26]]}),
pulldown:down(.42,{cab:[[0,2.25,.1]],wb:1,...seat}),vbar:down(.06,{cab:[[0,2.25,.1]],cb:1,...seat}),underhand:down(.14,{cab:[[0,2.25,.1]],cb:1,...seat}),
neckpulldown:two({...SIT,t:8},{h:[.42,1.5,.02],ep:[.5,-1,-.2]},{h:[.42,1.2,-.1],ep:[.4,-1,0]},{cab:[[0,2.25,0]],wb:1,...seat}),
ropepulldown:two({p:[.9,-.08],t:25,ep:[.6,0,-.4]},{h:[.12,1.5,.6]},{h:[.2,.88,.16]},{cab:[[0,2.1,.9]],cb:1}),
cablerow:{k:[P({p:[.42,0],t:18,f:[.13,.34,.74],o:[0,1,.2],kp:[0,1,0],h:[.06,.78,.64],ep:[.2,-.5,-.6]}),P({p:[.42,0],t:-5,f:[.13,.34,.74],o:[0,1,.2],kp:[0,1,0],h:[.08,.68,.2],ep:[.3,-.2,-1]})],cab:[[0,.6,1.3]],cb:1,bx:[[0,.14,-.05,.08,.28,.3],[0,.32,-.05,.3,.08,.5],[0,.34,.85,.5,.4,.04]]},
tbar:row(.06,{land:[0,.05,-1]},{t:48}),row:row(.26,{bar:1}),revrow:row(.22,{bar:1},{t:48}),pendlay:two({p:[.74,-.34],t:78,ep:[.6,.4,-1]},{h:[.3,.28,.2]},{h:[.32,.7,.06]},{bar:1}),
kayak:{k:[P({t:8,r:22,h:[.32,.95,.18],hl:[0,1.3,.5],ep:[.3,-.3,-.5]}),P({t:8,r:-22,h:[0,1.3,.5],hl:[-.32,.95,.18],ep:[.3,-.3,-.5]})],cab:[[0,2.1,.5]],cb:1},
smithdeadlift:two({h:[.28,.42,.14],ep:[1,0,0]},{p:[.6,-.28],t:50},{p:[.92,-.01],h:[.28,.87,.14]},{bar:1,rail:.14}),
superman:two({p:[.13,0],ep:[1,.3,0],kp:[0,-1,0],o:[0,-.2,-1]},{t:90,h:[.12,.26,.06],f:[.1,.1,-.85]},{t:70,h:[.12,.3,.06],f:[.1,.34,-.82]}),
legpress:two({p:[.42,0],t:-50,h:[.3,.42,.03],ep:[.3,0,-1],kp:[.2,1,-.5],o:[0,.8,-.6]},{f:[.14,1.0,.6]},{f:[.16,.74,.36]},{sled:1,sl:[[0,.36,.1],[0,.75,-.5]]}),
toeraise45:two({p:[.42,0],t:-50,h:[.3,.42,.03],ep:[.3,0,-1],kp:[.1,1,-.5]},{f:[.12,.97,.6],o:[0,1,-.35]},{f:[.12,1.01,.6],o:[0,.75,.65]},{sled:1,sl:[[0,.36,.1],[0,.75,-.5]]}),
deepsquat:two({f:[.2,.07,0],kp:[.5,0,1],ep:[.3,-1,-.6]},{h:[.38,1.42,-.07]},{p:[.4,-.24],t:36,h:[.38,.84,-.02]},{bar:1}),
goblet:two({f:[.2,.07,0],kp:[.5,0,1],ep:[.4,-1,0]},{h:[.05,1.2,.2]},{p:[.4,-.2],t:20,h:[.05,.7,.2]},{db1:1}),
rdl:two({ep:[1,0,0]},{h:[.23,.87,.1]},{p:[.84,-.3],t:72,h:[.23,.45,.14]},{bar:1}),
hop:{k:[P({p:[.76,-.15],t:25,f:[.04,.07,-.1],fl:[-.1,.36,-.4],h:[.28,.85,-.2],hl:[-.28,.85,-.2]}),P({p:[1.08,.05],t:8,f:[.04,.24,-.02],fl:[-.1,.6,-.3],h:[.25,1.2,.3],hl:[-.25,1.2,.3]})],ms:500},
calf:two({h:[.3,1.5,.16],ep:[.6,-1,0]},{p:[.97,0],f:[.11,.12,0],o:[0,.15,1]},{p:[1.08,0],h:[.3,1.6,.16],f:[.11,.23,.03],o:[0,-.65,.75]},{pad:1,bx:[[0,.07,.14,.5,.14,.16]]}),
lateral:two({ep:[0,-.5,-1]},{h:[.25,.88,.06]},{h:[.73,1.42,.1]},{db:'z'}),
shpress:two({...SIT,t:-4,ep:[.8,-1,0]},{h:[.36,1.12,.04]},{h:[.2,1.55,0]},{db:'x',...seatB}),
reardelt:two({p:[.85,-.25],t:65,ep:[.3,.6,-.4]},{h:[.1,.55,.25]},{h:[.7,1.08,.15]},{db:'z'}),
seatedrear:two({p:[.5,0],t:58,f:[.14,.07,.4],kp:[.1,1,.6],ep:[.3,.6,-.4]},{h:[.2,.3,.46]},{h:[.7,.78,.36]},{db:'z',bx:[[0,.18,.12,.24,.36,.06],[0,.18,-.55,.24,.36,.06],[0,.4,-.2,.3,.08,.9]]}),
inclinerear:two({p:[.6,-.2],t:42,f:[.24,.07,-.45],kp:[.2,-.2,1],ep:[.3,.6,-.4]},{h:[.22,.45,.24]},{h:[.7,.98,.12]},{db:'z',sl:[[0,.48,-.1],[0,.88,.26]]}),
frontraise:two({ep:[.8,-.4,0]},{h:[.15,.88,.12]},{h:[.15,1.42,.53]},{cab:[[0,.1,-.4]],cb:1}),uprightrow:two({ep:[1,.5,.1]},{h:[.1,.89,.14]},{h:[.1,1.3,.16]},{cab:[[0,.1,.45]],cb:1}),
shrug:two({},{h:[.25,.87,.04]},{h:[.25,.95,.04],s:.08},{db:'z'}),
sideplank:{k:[.3,.36].map((y,i)=>P({L:[0,-1,0],p:[y,-.01],t:i?74:80,h:[-.26,.05,.46],hl:[-.06,.58,.02],ep:[0,-1,0],epl:[-.4,1,.3],f:[0,.07,-.86],fl:[0,.16,-.86],kp:[-1,0,0],o:[-1,0,-.2]}))},
plank:{k:[plank(.34,.12,.8,{ep:[0,-1,-.1]}),plank(.36,.12,.8,{ep:[0,-1,-.1]})]},
declinesitup:two({p:[.62,0],f:[.1,.5,.6],kp:[0,1,0],o:[0,.5,1],hr:[.13,.24,.02],ep:[1,0,0]},{t:-105},{t:-20},{sl:[[0,.56,.12],[0,.34,-.85]]}),
altlegraise:{k:[P(SUP,{f:[.1,.82,.46],fl:[-.1,.16,.85]}),P(SUP,{f:[.1,.16,.85],fl:[-.1,.82,.46]})]},
pendulum:{k:[P(SUP,{h:[.7,.06,-.5],f:[.5,.78,.25],fl:[.36,.8,.25]}),P(SUP,{h:[.7,.06,-.5],f:[-.36,.8,.25],fl:[-.5,.78,.25]})]},
romanknee:two({p:[1.02,0],h:[.27,1.26,.26],ep:[.1,-1,-.4]},{f:[.1,.18,.02]},{f:[.1,.66,.36],t:-6},{bx:[[.27,1.18,.08,.09,.06,.42],[-.27,1.18,.08,.09,.06,.42],[0,.55,-.2,.4,1.1,.06],[0,1.25,-.16,.34,.5,.06]]}),
legraise:two(SUP,{f:[.08,.16,.85]},{f:[.08,.95,.1]}),
sidebend:{k:[P({g:1,b:22}),P({g:1,b:-22})],db:'z'},
landmine:{k:[P({r:30,h:[.5,1.12,.3],hl:[.42,1.06,.34],ep:[0,-1,0],f:[.22,.07,0]}),P({h:[.04,1.42,.5],hl:[-.04,1.36,.5],ep:[.3,-1,0],f:[.22,.07,0]}),P({r:-30,h:[-.42,1.06,.34],hl:[-.5,1.12,.3],ep:[0,-1,0],f:[.22,.07,0]}),P({h:[.04,1.42,.5],hl:[-.04,1.36,.5],ep:[.3,-1,0],f:[.22,.07,0]})],loop:1,lm:[0,.04,1.5]},
core:two({...SIT,hr:[.16,.08,.16],ep:[.3,-1,.2]},{t:-4},{t:48},{...seatB}),
jumprope:{k:[P({h:[.36,1.02,.08],p:[.9,0]}),P({h:[.36,1.06,.08],p:[1.0,0],f:[.09,.18,0],o:[0,-.7,.7]})],ms:260,jr:1},
walk:gait(.3,.1,2,0,420),jog450:gait(.36,.3,6,1,260),run100:gait(.46,.45,12,1,190),sprint:gait(.5,.5,16,1,160),
swim:{k:[0,1,2,3].map(i=>P({p:[.5,0],t:88,r:[15,0,-15,0][i],h:[[.16,.52,1.04],[.2,.1,.75],[.24,.45,-.02],[.4,.85,.5]][i],hl:[[-.24,.45,-.02],[-.4,.85,.5],[-.16,.52,1.04],[-.2,.1,.75]][i],ep:[.5,1,0],f:[.08,i%2?.6:.4,-.84],fl:[-.08,i%2?.4:.6,-.84],kp:[0,-1,0],o:[0,0,-1]})),loop:1,ms:450,water:1},
hip:two({f:[.11,.07,.5],fl:[-.11,.06,-.42],kpl:[0,-1,.35],ol:[0,0,-1],h:[.12,.62,.42],ep:[1,0,0]},{p:[.5,0]},{p:[.45,.13],t:-6}),
ham:two({p:[.9,0],f:[.1,.5,.74],fl:[-.1,.07,0],o:[0,1,.2],ol:[0,-.25,1],kp:[0,1,.1]},{h:[.2,.95,.3]},{t:52,p:[.9,-.06],h:[.14,.62,.7]},{bx:[[0,.43,.8,.4,.06,.3],[0,.2,.8,.06,.42,.06]]}),
butterfly:two({p:[.12,0],f:[.05,.08,.34],kp:[1,.15,.1],o:[.2,0,1],h:[.06,.14,.36],ep:[1,0,0]},{t:0},{t:28}),
frog:two({f:[.46,.06,-.35],kp:[1,-.5,.8],o:[.6,0,-.6],h:[.14,.05,.72],ep:[.2,-1,0]},{p:[.4,.02],t:80},{p:[.34,-.14],t:82}),
half:two({p:[.5,-.12],f:[.11,.08,.66],o:[0,1,.2],fl:[-.11,.06,-.52],kpl:[0,-1,.3],ol:[0,0,-1],kp:[0,1,0]},{t:8,h:[.24,.5,.3]},{t:62,h:[.22,.1,.6],p:[.5,-.18]}),
fullstretch:two({ep:[1,0,0]},{h:[.14,1.95,0]},{p:[.9,-.16],t:128,h:[.14,.14,.2]}),
'st-chest':two({ep:[.2,-1,0],h:[.5,1.62,.1]},{p:[.92,0],h:[.5,1.62,.18]},{p:[.92,.06],h:[.52,1.62,-.14]},{bx:[[.62,1,-.02,.06,2,.1],[-.62,1,-.02,.06,2,.1]]}),
'st-sh':two({},{h:[.1,1.4,.5],hl:[-.24,.87,.05]},{h:[-.34,1.4,.28],hl:[.02,1.36,.36],ep:[0,-1,.6]}),
nerkaal:kick([.11,1.62,.46]),konkaal:kick([-.28,1.56,.48]),
akamkaal:{...kick([.72,1.05,.4],[.05,1.62,.5],[-.45,1.1,.6],[.11,.1,.15]),loop:1},veethukaal:{...kick([-.42,1.05,.6],[.05,1.62,.5],[.74,1.05,.35],[.2,.1,0]),loop:1},
duck:{k:[P({p:[.36,0],t:14,f:[.16,.07,.28],fl:[-.16,.1,-.08],h:[.2,.95,.25],ep:[1,-1,0],kp:[.4,.2,1]}),P({p:[.36,0],t:14,f:[.16,.1,-.08],fl:[-.16,.07,.28],h:[.2,.95,.25],ep:[1,-1,0],kp:[.4,.2,1]})],ms:600},
frogjump:{k:[P({p:[.36,-.1],t:40,f:[.2,.07,0],kp:[.6,.2,1],h:[.1,.2,.35],ep:[1,0,0]}),P({p:[1.14,.1],f:[.13,.3,-.02],o:[0,-.8,.5],h:[.2,1.9,.25],ep:[1,0,0]})],ms:520},
lizard:{k:[P({p:[.24,0],t:86,h:[.3,.05,.85],hl:[-.34,.05,.42],ep:[1,.5,-.3],f:[.14,.1,-.8],fl:[-.42,.1,-.2],kp:[1,0,.3],o:[0,-1,.3]}),P({p:[.24,0],t:86,h:[.34,.05,.42],hl:[-.3,.05,.85],ep:[1,.5,-.3],f:[.42,.1,-.2],fl:[-.14,.1,-.8],kp:[1,0,.3],o:[0,-1,.3]})],ms:900},
burpee:{k:[P(),P({p:[.4,-.3],t:78,h:[.2,.05,.3],f:[.12,.07,-.18],ep:[1,0,0]}),plank(.58,.25),plank(.2,.28),plank(.58,.25),P({p:[.4,-.3],t:78,h:[.2,.05,.3],f:[.12,.07,-.18],ep:[1,0,0]}),P({p:[1.12,0],f:[.11,.28,0],o:[0,-.8,.5],h:[.18,1.95,.1],ep:[1,0,0]})],loop:1,ms:520},
frontkick:{k:[P(guard,{f:[.11,.07,-.25],fl:[-.11,.07,.05]}),P(guard,{f:[.1,.72,.2],fl:[-.11,.07,.05],o:[0,-.4,1]}),P(guard,{f:[.08,1.12,.8],fl:[-.11,.07,.05],t:-12,o:[0,1,.3]}),P(guard,{f:[.1,.72,.2],fl:[-.11,.07,.05],o:[0,-.4,1]})],loop:1,ms:650},
sidekick:{k:[P(guard,{f:[.14,.07,0],fl:[-.11,.07,0]}),P(guard,{f:[.2,.72,.16],fl:[-.11,.07,0],b:-8}),P(guard,{f:[.92,1.02,.05],fl:[-.11,.07,0],b:-28,kp:[0,.3,1],o:[0,0,1]}),P(guard,{f:[.2,.72,.16],fl:[-.11,.07,0],b:-8})],loop:1,ms:650}};
L.revwristcurl=L.wristcurl;L.revpreacher=L.preacher;L.revtriceps=L.triceps;L['st-hip']=L.hip;L.walk235=L.walk;
L.thirichukaal={k:[...L.nerkaal.k,{...L.nerkaal.k[0],y:180},{...L.nerkaal.k[1],y:180},{...L.nerkaal.k[0],y:360}],loop:1};
L.iruthikaal={k:[...L.nerkaal.k,P({p:[.22,-.18],t:18,f:[.12,.1,.64],o:[0,1,.2],fl:[-.16,.07,.02],kpl:[-.4,1,.6],kp:[0,1,0],h:[.2,.8,.45],hl:[-.2,.8,.45],ep:[1,0,0]}),P()],loop:1};
const turn=k=>k.map(q=>({...q,y:180})),swap=q=>({...q,f:mx(q.fl),fl:mx(q.f)}),SPL=P({p:[.16,0],t:6,f:[.11,.06,.84],fl:[-.11,.06,-.84],o:[0,1,.2],ol:[0,0,-1],kp:[0,1,.1],kpl:[0,-1,.3],h:[.3,.06,.12],hl:[-.3,.06,.12],ep:[1,0,0]});
L.nerkonveethu={k:[...L.nerkaal.k,...L.konkaal.k,...L.veethukaal.k],loop:1};L.pakarchakaal={k:[...L.nerkaal.k,...L.nerkaal.k.map(swap)],loop:1};
L.thirinjuiruthi={k:[...L.iruthikaal.k,...turn(L.iruthikaal.k)],loop:1};L.soochikaal={k:[...L.nerkaal.k,SPL,P()],loop:1};L.thirinjusoochi={k:[...L.soochikaal.k,...turn(L.soochikaal.k)],loop:1};
const HOT={chest:['pec'],back:['lat'],abs:['abd'],biceps:['ua'],triceps:['ua'],forearms:['fa'],shoulders:['del'],legs:['th']};
// ---- maths: pose to joints
function mixv(a,b,u){if(typeof a==='number'||typeof b==='number')return(a||0)+((b||0)-(a||0))*u;if(!a||!b)return u<.5?a:b;return a.map((v,i)=>v+(b[i]-v)*u)}
function joint(a,c,l1,l2,pole){let d=sub(c,a),n=Math.min(len(d),(l1+l2)*.999),u=unit(d);const e=add(a,mul(u,n)),x=(l1*l1-l2*l2+n*n)/(2*n||1),h=Math.sqrt(Math.max(0,l1*l1-x*x));let q=sub(pole,mul(u,dot(pole,u)));q=len(q)<.01?[0,0,1]:unit(q);return[add(add(a,mul(u,x)),mul(q,h)),e]}
function solve(o){const t=(o.t||0)*rad,b=(o.b||0)*rad,hip=[0,o.p[0],o.p[1]],Lx=unit(o.L||[Math.cos(b),-Math.sin(b),0]),T=o.L?[0,Math.cos(t),Math.sin(t)]:unit([Math.sin(b),Math.cos(t)*Math.cos(b),Math.sin(t)]),F=unit(cross(Lx,T)),r=(o.r||0)*rad,Ls=add(mul(Lx,Math.cos(r)),mul(F,-Math.sin(r))),Fs=unit(cross(Ls,T));
 const nk=add(hip,mul(T,.5)),s=o.s||0,J={hip,nk,T,F:Fs,Ls,Lx,head:add(nk,add(mul(T,.2),mul(Fs,.02)))};
 for(const[sd,k]of[['R',1],['L',-1]]){const l=k<0,sh=add(add(nk,mul(Ls,.185*k)),mul(T,s-.03)),hj=add(hip,mul(Lx,.1*k));let h=l?(o.hl||mx(o.h)):o.h;if(o.hr)h=add(nk,add(add(mul(Ls,o.hr[0]*k),mul(T,o.hr[1])),mul(Fs,o.hr[2])));if(o.g)h=add(sh,[.02*k,-.55,.03]);const m=v=>l?mx(v):v;
  const[el,wr]=joint(sh,h,.29,.27,l&&o.epl?o.epl:m(o.ep)),f=l?(o.fl||mx(o.f)):o.f,[kn,an]=joint(hj,f,.43,.43,l&&o.kpl?o.kpl:m(o.kp)),hd=o.hd?unit(o.hd):unit(sub(wr,el));
  Object.assign(J,{['sh'+sd]:sh,['el'+sd]:el,['wr'+sd]:wr,['hd'+sd]:add(wr,mul(hd,.08)),['hj'+sd]:hj,['kn'+sd]:kn,['an'+sd]:an,['to'+sd]:add(an,mul(unit(l&&o.ol?o.ol:(o.ol||!l?o.o:m(o.o))),.19))})}
 if(o.y){const a=o.y*rad,c=Math.cos(a),z=Math.sin(a);for(const k in J){const v=J[k];J[k]=[v[0]*c+v[2]*z,v[1],v[2]*c-v[0]*z]}}return J}
function at(g,ms){const k=g.k,d=g.ms||1100,hold=g.ms?0:350,n=k.length,seq=g.loop||n>2?k.map((_,i)=>i):[0,1],m=seq.length,c=(ms/(d+hold)),i=Math.floor(c)%m,j=(i+1)%m;let u=Math.min(1,(c%1)*(d+hold)/d);u=u*u*(3-2*u);const a=k[seq[i]],b=k[seq[j]],o={};for(const q of new Set([...Object.keys(a),...Object.keys(b)]))o[q]=q==='y'&&j===0?mixv(a[q],360*Math.round((a[q]||0)/360),u):mixv(a[q],b[q],u);
 if((a.hl||b.hl)&&!(a.hl&&b.hl))o.hl=mixv(a.hl||mx(a.h),b.hl||mx(b.h),u);if((a.fl||b.fl)&&!(a.fl&&b.fl))o.fl=mixv(a.fl||mx(a.f),b.fl||mx(b.f),u);return o}
// ---- drawing
function bounds(g){if(g.bb)return g.bb;let y1=0,y0=9,zs=[],r=.3;const js=[];for(const k of g.k){const J=solve(k);for(const n in J)if(!/^(T|F|Ls|Lx)$/.test(n))js.push(J[n])}zs=js.map(v=>v[2]);const cz=(Math.min(...zs)+Math.max(...zs))/2;for(const v of js){y1=Math.max(y1,v[1]);r=Math.max(r,Math.hypot(v[0],v[2]-cz))}return g.bb={cz,r:r+.16,y1:Math.max(y1+.14,.7)}}
function draw(cv,g,ms,yaw,hot){const dpr=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=H*dpr}const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#e9e2de';c.fillRect(0,0,W,H);
 const bb=bounds(g),S=Math.min((W-20)/(2*bb.r),(H-34)/(bb.y1+.34*bb.r)),a=yaw*rad,ca=Math.cos(a),sa=Math.sin(a),pit=.2,cp=Math.cos(pit),sp=Math.sin(pit),by=H-12-S*bb.r*.34*.6,oy=(H-S*(bb.y1*cp+bb.r*.34))/2;
 const X=v=>{const z=v[2]-bb.cz,x=v[0]*ca-z*sa,d=v[0]*sa+z*ca;return[W/2+x*S,by-Math.max(0,oy*.6)-(v[1]*cp-d*sp)*S,d*cp+v[1]*sp]};
 c.fillStyle='#d8cdc7';c.beginPath();const q=X([0,0,bb.cz]);c.ellipse(q[0],q[1],bb.r*S,bb.r*S*sp,0,0,7);c.fill();
 const o=at(g,ms),J=solve(o),Q=[],put=(d,f)=>Q.push([d,f]);
 const cap=(p,q,w,w2,col,bias=0)=>{const A=X(p),E=X(q);put((A[2]+E[2])/2+bias,()=>{const n=14;for(const[k,cl]of[[2.4,'#3a2a24'],[0,col]]){c.fillStyle=cl;c.beginPath();for(let i=0;i<=n;i++){const t=i/n,x=A[0]+(E[0]-A[0])*t,y=A[1]+(E[1]-A[1])*t,r=(w+(w2-w)*t)*S/2+k/2;c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill();if(n){c.strokeStyle=cl;c.lineCap='round';c.lineWidth=Math.min(w,w2)*S+k;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(E[0],E[1]);c.stroke()}}})};
 const rod=(p,q,w,col,bias=0)=>{const n=4;for(let i=0;i<n;i++){const u=add(p,mul(sub(q,p),i/n)),v=add(p,mul(sub(q,p),(i+1)/n)),A=X(u),E=X(v);put((A[2]+E[2])/2+bias,()=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(E[0],E[1]);c.stroke()})}};
 const disc=(p,ax,r,col)=>{const u=unit(Math.abs(ax[1])>.9?[1,0,0]:cross(ax,[0,1,0])),v=cross(ax,u),pts=[];for(let i=0;i<22;i++){const t=i/22*6.283;pts.push(X(add(p,add(mul(u,Math.cos(t)*r),mul(v,Math.sin(t)*r)))))}put(X(p)[2]+.02,()=>{c.fillStyle=col;c.strokeStyle='#1d1310';c.lineWidth=3;c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.stroke()})};
 const poly=(pts,col,bias)=>{const R=pts.map(X);put(Math.min(...R.map(p=>p[2]))*.5+R.reduce((s,p)=>s+p[2],0)/R.length*.5+bias,()=>{c.fillStyle=col;c.strokeStyle='#2c3f66';c.lineWidth=1;c.beginPath();R.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.stroke()})};
 const box=(x,y,z,w,h,d)=>{const f=(sx,sy,sz)=>[x+sx*w/2,y+sy*h/2,z+sz*d/2],F=[[[0,1,0],[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],'#5b7fc4'],[[1,0,0],[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],'#4668a8'],[[-1,0,0],[[-1,-1,-1],[-1,1,-1],[-1,1,1],[-1,-1,1]],'#4668a8'],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],'#3c5a94'],[[0,0,-1],[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],'#3c5a94']];for(const[n,v,cl]of F)if((n[0]*sa+n[2]*ca)*cp+n[1]*sp>0)poly(v.map(p=>f(...p)),cl,-.22)};
 const slab=(p,q,w=.3)=>{const h=w/2,n=[0,-.06,0];poly([add(p,[h,0,0]),add(p,[-h,0,0]),add(q,[-h,0,0]),add(q,[h,0,0])],'#5b7fc4',-.25);for(const k of[h,-h])poly([add(p,[k,0,0]),add(q,[k,0,0]),add(add(q,[k,0,0]),n),add(add(p,[k,0,0]),n)],'#4668a8',-.25);const m=mul(add(p,q),.5);rod(add(m,[0,-.05,0]),[0,0,m[2]],5,'#777',-.3)};
 const fc=(J.F[0]*sa+J.F[2]*ca)*cp+J.F[1]*sp,skin='#d9a27e',skin2='#c98f6b',shirt='#8d9aa3',short='#3d454b',RED='#e0402a',is=k=>hot.includes(k);
 // body
 for(const s of['R','L']){const sg=s==='R'?1:-1;
  cap(J['hj'+s],J['kn'+s],.17,.12,is('th')?RED:short);cap(J['kn'+s],J['an'+s],.115,.07,is('sn')?RED:skin);cap(J['an'+s],J['to'+s],.075,.06,'#26201d');
  cap(J['sh'+s],J['el'+s],.105,.08,is('ua')?RED:skin);cap(J['el'+s],J['wr'+s],.08,.055,is('fa')?RED:skin);cap(J['wr'+s],J['hd'+s],.065,.055,skin2);
  cap(J['sh'+s],J['sh'+s],.14,.14,is('del')?RED:shirt,.015);
  cap(add(J.nk,add(mul(J.Ls,.1*sg),mul(J.T,-.06+(o.s||0)*.4))),add(J.hip,mul(J.Lx,.065*sg)),.19,.17,shirt);
  if(is('pec')&&fc>-.15)cap(add(J.nk,add(add(mul(J.Ls,.085*sg),mul(J.T,-.1)),mul(J.F,.055))),add(J.nk,add(add(mul(J.Ls,.06*sg),mul(J.T,-.13)),mul(J.F,.06))),.14,.13,RED,.03);
  if(is('lat')&&fc<.15)cap(add(J.nk,add(add(mul(J.Ls,.11*sg),mul(J.T,-.1)),mul(J.F,-.055))),add(J.nk,add(add(mul(J.Ls,.07*sg),mul(J.T,-.3)),mul(J.F,-.05))),.14,.1,RED,.03)}
 if(is('abd')&&fc>-.15)cap(add(J.nk,add(mul(J.T,-.25),mul(J.F,.065))),add(J.nk,add(mul(J.T,-.42),mul(J.F,.06))),.13,.11,RED,.03);
 cap(J.nk,add(J.nk,mul(J.T,.1)),.09,.09,skin);cap(J.head,add(J.head,mul(J.T,.05)),.19,.2,skin);cap(add(J.head,add(mul(J.T,.07),mul(J.F,-.03))),add(J.head,add(mul(J.T,.09),mul(J.F,-.01))),.2,.17,'#2b211d',-.02);
 for(const k of[-1,1]){const e=add(J.head,add(add(mul(J.F,.095),mul(J.Lx,.035*k)),mul(J.T,.035))),E=X(e);if((J.F[0]*sa+J.F[2]*ca)*cp+J.F[1]*sp>.15)put(E[2]+.08,()=>{c.fillStyle='#1d1310';c.beginPath();c.arc(E[0],E[1],Math.max(1.4,.014*S),0,7);c.fill()})}
 // equipment
 const hR=J.hdR,hL=J.hdL,mid=mul(add(hR,hL),.5),ax=[1,0,0],iron='#4a4a4d',plate='#2d2d30';
 (g.bx||[]).forEach(b=>box(...b));if(g.sl)slab(...g.sl);
 if(g.bar){const y=mid[1],z=mid[2];rod([-.95,y,z],[.95,y,z],4,iron,.02);for(const x of[-.78,.78]){disc([x,y,z],ax,.2,plate);disc([x*1.05,y,z],ax,.12,'#555')}}
 if(g.rail!==undefined)for(const x of[-.66,.66])rod([x,0,g.rail],[x,1.75,g.rail],4,'#9aa0a6',-.05);
 if(g.db)for(const h of[hR,hL]){const v=g.db==='x'?[1,0,0]:[0,0,1];rod(add(h,mul(v,-.1)),add(h,mul(v,.1)),5,iron,.04);for(const k of[-.11,.11])disc(add(h,mul(v,k)),v,.065,plate)}
 if(g.db1){rod(add(mid,[0,-.12,0]),add(mid,[0,.12,0]),6,iron,.04);for(const k of[-.13,.13])disc(add(mid,[0,k,0]),[0,1,0],.08,plate)}
 if(g.cb||g.wb){const e=unit(sub(hR,hL)),n=g.wb?.12:.07;rod(add(hL,mul(e,-n)),add(hR,mul(e,n)),5,iron,.04)}
 (g.cab||[]).forEach((p,i,l)=>{const h=l.length>1?(p[0]>0?hR:hL):mid;rod(p,h,2,'#222',.01);const top=p[1]>1,pz=p[2]+(top&&l.length<2?.6:0),pc=(pz-bb.cz)*ca>.2&&Math.abs(sa)<.5?'rgba(120,128,136,.22)':'#9aa0a6';rod([p[0],0,pz],[p[0],top?p[1]:.7,pz],7,pc,-.1);if(pz!==p[2])rod([p[0],p[1],pz],p,6,'#9aa0a6',-.1);cap(p,p,.07,.07,'#777')});
 if(g.grip)for(const h of[hR,hL]){rod(add(h,[0,-.16,0]),add(h,[0,.4,0]),7,'#777',.04);rod(add(h,[0,.4,0]),[h[0]>0?.3:-.3,1.5,-.1],5,'#9aa0a6')}
 if(g.land||g.lm){const p=g.land||g.lm,e=unit(sub(mid,p)),x=add(mid,mul(e,g.land?.45:.1));rod(p,x,5,iron,.03);if(g.land)disc(add(mid,mul(e,.28)),e,.2,plate)}
 if(g.sled){const m=mul(add(J.anR,J.anL),.5),n=unit([0,.7,.7]),u=[0,.7,-.7],k=add(m,mul(n,.08));poly([[.3,-.2],[-.3,-.2],[-.3,.28],[.3,.28]].map(([x,v])=>add(add(k,[x,0,0]),mul(u,v))),'#a9afb5',.02);for(const x of[-.36,.36]){rod([x,.3,-.05],[x,1.35,1],4,'#9aa0a6',-.05);disc([x*1.25,k[1]+.05,k[2]+.05],ax,.18,plate)}}
 if(g.pad)for(const s of['R','L']){const p=add(J['sh'+s],[0,.1,0]);rod(add(p,[0,0,-.12]),add(p,[0,0,.2]),11,'#3c5a94',.05);rod(add(p,[0,0,.2]),[p[0],p[1],.5],4,'#9aa0a6')}
 if(g.pb)for(const x of[-.27,.27]){rod([x,1.06,-.35],[x,1.06,.35],6,'#777',-.02);for(const z of[-.3,.3])rod([x,0,z],[x,1.06,z],4,'#9aa0a6',-.05)}
 if(g.jr){const w=ms/520*6.283,pts=[];for(let i=0;i<=18;i++){const t=i/18,b=Math.sin(t*Math.PI)*1.0;pts.push([hL[0]+(hR[0]-hL[0])*t+(t-.5)*Math.sin(t*Math.PI)*.35,Math.max(.02,mid[1]-Math.cos(w)*b),mid[2]+Math.sin(w)*b])}for(let i=0;i<18;i++){const A=X(pts[i]),E=X(pts[i+1]);put((A[2]+E[2])/2,()=>{c.strokeStyle='#a8321b';c.lineWidth=3;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(E[0],E[1]);c.stroke()})}}
 Q.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
 if(g.water){const y=X([0,.5,bb.cz])[1];c.fillStyle='rgba(60,130,190,.28)';c.fillRect(0,y,W,H-y)}
}
return{has:id=>!!L[id],ids:()=>Object.keys(L),draw:(cv,id,ms,yaw,x)=>draw(cv,L[id],ms,yaw,(/calf|toeraise/.test(id)?['sn']:HOT[x&&x.g]||[])),time:id=>{const g=L[id];return((g.ms||1100)+(g.ms?0:350))}};
})();
