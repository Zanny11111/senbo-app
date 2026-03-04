import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  forest: "#1B4332", forestMid: "#2D6A4F", moss: "#52B788", mossLight: "#95D5B2",
  mossPale: "#D8F3DC", cream: "#FFF9F0", peach: "#FFE8D6", peachDeep: "#F4A261",
  blush: "#FFB4A2", pink: "#FFCCD5", lavender: "#E2D4F0", lilac: "#C9B1FF",
  amber: "#FBBF24", amberPale: "#FEF3C7", brown: "#5C4033", darkBrown: "#3E2723",
  body: "#44403C", muted: "#A8A29E", light: "#D6D3D1", bg: "#FDF8F3",
  cardBg: "#FFFFFF", night: "#1a1a2e", nightLight: "#2A2940",
};

const sid = "senbo-css";
if (typeof document !== "undefined" && !document.getElementById(sid)) {
  const s = document.createElement("style"); s.id = sid;
  s.textContent = `
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
    @keyframes breathe{0%,100%{opacity:.35;transform:scale(1)}50%{opacity:.6;transform:scale(1.08)}}
    @keyframes sparkle{0%,100%{opacity:0;transform:scale(0) rotate(0deg)}50%{opacity:1;transform:scale(1) rotate(180deg)}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
    @keyframes blink{0%,42%,46%,100%{ry:0}44%{ry:11}}
    @keyframes wiggle{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
    @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(82,183,136,.25)}50%{box-shadow:0 0 0 10px rgba(82,183,136,0)}}
    @keyframes drift{0%{transform:translateY(0) translateX(0)}33%{transform:translateY(-8px) translateX(4px)}66%{transform:translateY(2px) translateX(-3px)}100%{transform:translateY(0) translateX(0)}}
    .ct{transition:transform .15s,box-shadow .15s}.ct:active{transform:scale(.97)!important}
    input[type=range]{-webkit-appearance:none;height:4px;border-radius:2px;outline:none;background:#E7E5E4}
    input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:10px;background:white;border:2px solid #52B788;box-shadow:0 2px 6px rgba(0,0,0,.12);cursor:pointer}
  `;
  document.head.appendChild(s);
}

function Particles({ colors = [C.mossLight, C.peach, C.amber], count = 6 }) {
  return (<div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: `${10 + Math.random() * 80}%`, top: `${10 + Math.random() * 80}%`, width: 4 + Math.random() * 6, height: 4 + Math.random() * 6, borderRadius: "50%", background: colors[i % colors.length], opacity: .2 + Math.random() * .2, animation: `drift ${4 + Math.random() * 4}s ease-in-out infinite`, animationDelay: `${Math.random() * 3}s` }} />
    ))}
  </div>);
}

function SenboCharacter({ expression, ledColor, size = 200, animate = true }) {
  const E = {
    happy:{ lidH:.3,pupR:.7,dx:0,dy:-1,mouth:"bigSmile",cheeks:true,earW:true },
    sleepy:{ lidH:.65,pupR:.45,dx:0,dy:2,mouth:"wavy",cheeks:false,earW:false },
    curious:{ lidH:.1,pupR:.9,dx:4,dy:-2,mouth:"small-o",cheeks:false,earW:false },
    excited:{ lidH:0,pupR:1,dx:0,dy:-3,mouth:"open",cheeks:true,earW:true,sparkles:true },
    calm:{ lidH:.35,pupR:.55,dx:0,dy:0,mouth:"gentle",cheeks:false,earW:false },
    shy:{ lidH:.45,pupR:.5,dx:3,dy:2,mouth:"tiny",cheeks:true,earW:false,blushBig:true },
    angry:{ lidH:.25,pupR:.55,dx:0,dy:0,mouth:"pout",cheeks:false,earW:false,brow:18 },
    sad:{ lidH:.35,pupR:.55,dx:0,dy:3,mouth:"sad",cheeks:false,earW:false,brow:-12 },
    love:{ lidH:.2,pupR:.85,dx:0,dy:-1,mouth:"bigSmile",cheeks:true,earW:true,hearts:true },
    surprised:{ lidH:0,pupR:1,dx:0,dy:-4,mouth:"big-o",cheeks:false,earW:false },
    mischief:{ lidH:.2,pupR:.7,dx:3,dy:-1,mouth:"smirk",cheeks:false,earW:true },
    zen:{ lidH:.75,pupR:.35,dx:0,dy:0,mouth:"gentle",cheeks:false,earW:false },
  };
  const e = E[expression] || E.calm;
  const cx = size/2, cy = size*.52, eyeR = size*.1, gap = size*.22;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={animate ? { animation:"float 4s ease-in-out infinite" } : {}}>
      <defs>
        <radialGradient id="gl"><stop offset="0%" stopColor={ledColor} stopOpacity=".2"/><stop offset="100%" stopColor={ledColor} stopOpacity="0"/></radialGradient>
        <radialGradient id="bg"><stop offset="0%" stopColor="#F5E6D3"/><stop offset="100%" stopColor="#E8D5C4"/></radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={size*.42} fill="url(#gl)" style={{ animation:"breathe 3s ease-in-out infinite" }}/>
      <g style={e.earW && animate ? { animation:"wiggle 1.5s ease-in-out infinite", transformOrigin:`${cx}px ${cy-size*.2}px` } : {}}>
        <ellipse cx={cx-size*.22} cy={cy-size*.3} rx={size*.08} ry={size*.18} fill="#E8D5C4" transform={`rotate(-20 ${cx-size*.22} ${cy-size*.3})`}/>
        <ellipse cx={cx-size*.22} cy={cy-size*.3} rx={size*.045} ry={size*.12} fill={C.peach} transform={`rotate(-20 ${cx-size*.22} ${cy-size*.3})`}/>
        <ellipse cx={cx+size*.22} cy={cy-size*.3} rx={size*.08} ry={size*.18} fill="#E8D5C4" transform={`rotate(20 ${cx+size*.22} ${cy-size*.3})`}/>
        <ellipse cx={cx+size*.22} cy={cy-size*.3} rx={size*.045} ry={size*.12} fill={C.peach} transform={`rotate(20 ${cx+size*.22} ${cy-size*.3})`}/>
      </g>
      <ellipse cx={cx} cy={cy+size*.05} rx={size*.3} ry={size*.28} fill="url(#bg)"/>
      <g transform={`translate(${cx-14},${cy-size*.33})`}>
        <polygon points="0,12 4,0 8,8 12,2 16,8 20,0 24,8 28,12" fill={C.amber} opacity=".7"/>
      </g>
      <ellipse cx={cx} cy={cy+size*.08} rx={size*.16} ry={size*.13} fill={C.mossPale} opacity=".4" stroke={C.mossLight} strokeWidth=".5"/>
      <text x={cx} y={cy+size*.1} textAnchor="middle" fontSize={size*.045} fill={C.moss} opacity=".6">🌱</text>
      {[cx-gap, cx+gap].map((ex,i)=>{
        const ey=cy-size*.05, ddx=i===0?e.dx:(expression==="curious"?-e.dx*.3:e.dx);
        return(<g key={i}>
          <ellipse cx={ex} cy={ey} rx={eyeR} ry={eyeR*1.05} fill="white"/>
          <circle cx={ex+ddx} cy={ey+e.dy} r={eyeR*e.pupR*.7} fill={C.brown}/>
          <circle cx={ex+ddx} cy={ey+e.dy} r={eyeR*e.pupR*.35} fill={C.darkBrown}/>
          <circle cx={ex+ddx-eyeR*.2} cy={ey+e.dy-eyeR*.2} r={eyeR*.18} fill="white" opacity=".9"/>
          <circle cx={ex+ddx+eyeR*.12} cy={ey+e.dy-eyeR*.08} r={eyeR*.08} fill="white" opacity=".5"/>
          {e.lidH>0&&<ellipse cx={ex} cy={ey-eyeR*.4} rx={eyeR*1.15} ry={eyeR*e.lidH*1.1} fill="#E8D5C4"/>}
          {animate&&e.lidH<.5&&<ellipse cx={ex} cy={ey} rx={eyeR*1.1} ry="0" fill="#E8D5C4" style={{ animation:`blink 4s ease-in-out infinite`, animationDelay:`${i*.1}s` }}/>}
          {e.brow&&<line x1={ex-eyeR*.7} y1={ey-eyeR*1.4} x2={ex+eyeR*.7} y2={ey-eyeR*1.4} stroke="#C4A882" strokeWidth="2" strokeLinecap="round" transform={`rotate(${i===0?e.brow:-e.brow} ${ex} ${ey-eyeR*1.4})`}/>}
        </g>);
      })}
      {(e.cheeks||e.blushBig)&&<><ellipse cx={cx-gap-eyeR*.8} cy={cy+size*.01} rx={eyeR*(e.blushBig?.8:.55)} ry={eyeR*(e.blushBig?.5:.35)} fill={C.blush} opacity={e.blushBig?".5":".35"}/><ellipse cx={cx+gap+eyeR*.8} cy={cy+size*.01} rx={eyeR*(e.blushBig?.8:.55)} ry={eyeR*(e.blushBig?.5:.35)} fill={C.blush} opacity={e.blushBig?".5":".35"}/></>}
      {(()=>{const mx=cx,my=cy+size*.06;switch(e.mouth){
        case"bigSmile":return<path d={`M${mx-10} ${my} Q${mx} ${my+10} ${mx+10} ${my}`} stroke={C.brown} strokeWidth="2" fill="none" strokeLinecap="round"/>;
        case"gentle":return<path d={`M${mx-6} ${my} Q${mx} ${my+5} ${mx+6} ${my}`} stroke={C.brown} strokeWidth="1.5" fill="none" strokeLinecap="round"/>;
        case"small-o":return<ellipse cx={mx} cy={my+2} rx="3.5" ry="3" fill={C.brown} opacity=".7"/>;
        case"big-o":return<ellipse cx={mx} cy={my+2} rx="6" ry="5" fill={C.brown} opacity=".7"/>;
        case"open":return<><ellipse cx={mx} cy={my+3} rx="7" ry="5" fill={C.brown}/><ellipse cx={mx} cy={my+5} rx="5" ry="2.5" fill="#E88B8B"/></>;
        case"pout":return<ellipse cx={mx} cy={my+2} rx="4" ry="3.5" fill={C.brown} opacity=".6"/>;
        case"sad":return<path d={`M${mx-7} ${my+4} Q${mx} ${my-1} ${mx+7} ${my+4}`} stroke={C.brown} strokeWidth="1.8" fill="none" strokeLinecap="round"/>;
        case"smirk":return<path d={`M${mx-3} ${my+1} Q${mx+5} ${my+1} ${mx+8} ${my-3}`} stroke={C.brown} strokeWidth="1.8" fill="none" strokeLinecap="round"/>;
        case"tiny":return<line x1={mx-3} y1={my+1} x2={mx+3} y2={my+1} stroke={C.brown} strokeWidth="1.5" strokeLinecap="round"/>;
        case"wavy":return<path d={`M${mx-6} ${my+1} Q${mx-3} ${my+3} ${mx} ${my+1} Q${mx+3} ${my-1} ${mx+6} ${my+1}`} stroke={C.brown} strokeWidth="1.5" fill="none" strokeLinecap="round"/>;
        default:return null;
      }})()}
      {e.hearts&&<><text x={cx-size*.32} y={cy-size*.15} fontSize="14" style={{animation:"drift 3s ease-in-out infinite"}}>💕</text><text x={cx+size*.25} y={cy-size*.2} fontSize="11" style={{animation:"drift 4s ease-in-out infinite",animationDelay:".5s"}}>💗</text><text x={cx+size*.1} y={cy-size*.32} fontSize="9" style={{animation:"drift 3.5s ease-in-out infinite",animationDelay:"1s"}}>💖</text></>}
      {e.sparkles&&[[cx-size*.35,cy-size*.18,8,0],[cx+size*.33,cy-size*.22,6,.4],[cx-size*.1,cy-size*.38,7,.8],[cx+size*.2,cy-size*.35,5,1.2]].map(([x,y,s,d],i)=>(
        <text key={i} x={x} y={y} fontSize={s} fill={C.amber} style={{animation:`sparkle 2s ease-in-out infinite`,animationDelay:`${d}s`}}>✦</text>
      ))}
    </svg>
  );
}

function MoonVis({ phase, size=56 }) {
  const ps=["新月","蛾眉月","上弦月","盈凸月","满月","亏凸月","下弦月","残月"];
  const idx=ps.indexOf(phase);
  return(<svg width={size} height={size} viewBox="0 0 56 56"><circle cx="28" cy="28" r="26" fill="#2A2940"/><circle cx="28" cy="28" r="24" fill="#F5F0E8" opacity={idx===0?.08:.9}/>{idx>0&&idx<4&&<rect x={28-(4-idx)*12} y="4" width={(4-idx)*12} height="48" fill="#2A2940" rx="2"/>}{idx>4&&<rect x="28" y="4" width={(idx-4)*12} height="48" fill="#2A2940" rx="2"/>}</svg>);
}

function Radar({ traits, size=230 }) {
  const ctr=size/2,r=size*.37,ls=Object.keys(traits),n=ls.length;
  const pt=(i,v)=>{const a=(Math.PI*2*i)/n-Math.PI/2;return{x:ctr+r*v*Math.cos(a),y:ctr+r*v*Math.sin(a)};};
  return(<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
    {[.25,.5,.75,1].map(s=>(<polygon key={s} points={ls.map((_,i)=>{const p=pt(i,s);return`${p.x},${p.y}`;}).join(" ")} fill="none" stroke={C.mossLight} strokeWidth=".5" opacity=".3"/>))}
    <polygon points={ls.map((_,i)=>{const p=pt(i,traits[ls[i]]/100);return`${p.x},${p.y}`;}).join(" ")} fill={C.moss} fillOpacity=".15" stroke={C.moss} strokeWidth="2" strokeLinejoin="round"/>
    {ls.map((_,i)=>{const p=pt(i,traits[ls[i]]/100);return<circle key={`d${i}`} cx={p.x} cy={p.y} r="4" fill={C.moss}/>;})}
    {ls.map((l,i)=>{const p=pt(i,1.25);return<text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fill={C.body} fontSize="11" fontWeight="500">{l}</text>;})}
  </svg>);
}

function Dial({ value, onChange, max=100, color, label, emoji }) {
  const r=34,circ=2*Math.PI*r,prog=(value/max)*circ;
  return(<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
    <div style={{position:"relative",width:84,height:84}}>
      <svg width="84" height="84" viewBox="0 0 84 84" style={{transform:"rotate(-90deg)"}}><circle cx="42" cy="42" r={r} fill="none" stroke={C.mossPale} strokeWidth="5"/><circle cx="42" cy="42" r={r} fill="none" stroke={color} strokeWidth="5" strokeDasharray={circ} strokeDashoffset={circ-prog} strokeLinecap="round" style={{transition:"stroke-dashoffset .25s"}}/></svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:16}}>{emoji}</span><span style={{fontSize:14,fontWeight:700,color:C.body}}>{value}</span></div>
    </div>
    <input type="range" min={0} max={max} value={value} onChange={e=>onChange(+e.target.value)} style={{width:76}}/>
    <span style={{fontSize:11,color:C.muted,fontWeight:500}}>{label}</span>
  </div>);
}

function Bubble({ text }) {
  return(<div style={{background:C.cardBg,borderRadius:"18px 18px 18px 4px",padding:"10px 16px",boxShadow:"0 2px 12px rgba(0,0,0,.04)",border:`1px solid ${C.mossPale}`,fontSize:13,color:C.body,lineHeight:1.5,maxWidth:260,margin:"0 auto",animation:"fadeUp .4s ease-out"}}>{text}</div>);
}

function Sec({ children, emoji }) {
  return(<div style={{display:"flex",alignItems:"center",gap:6,margin:"22px 0 10px"}}>{emoji&&<span style={{fontSize:15}}>{emoji}</span>}<h3 style={{fontSize:15,fontWeight:700,margin:0,color:C.forest}}>{children}</h3></div>);
}

function Bar({ title, onBack }) {
  return(<div style={{display:"flex",alignItems:"center",gap:10,padding:"14px 0",marginBottom:4}}>
    <div onClick={onBack} style={{cursor:"pointer",color:C.body,padding:4}}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg></div>
    <h2 style={{fontSize:18,fontWeight:700,margin:0,color:C.forest}}>{title}</h2>
  </div>);
}

function HomePage({ senbo, nav }) {
  const h=new Date().getHours();
  const g=h<6?"夜深了，小森在打瞌睡 💤":h<9?"早安～小森伸了个懒腰 🌅":h<12?"上午好！小森精神满满 ☀️":h<14?"午后阳光真好呀 🍃":h<18?"下午好～小森在安静生长 🌿":h<21?"晚上好，今天辛苦啦 🌙":"夜晚模式，小森陪你 ✨";
  const msgs=["今天我的叶子又长了一点点哦～","你摸我头顶的时候我好开心！","月亮快满了，我感觉活力充沛！","下雨天的声音让我特别安心…"];
  const [mi]=useState(Math.floor(Math.random()*msgs.length));
  return(<div style={{padding:"0 20px 100px"}}>
    <div style={{padding:"12px 0 4px",animation:"fadeUp .5s ease-out"}}>
      <p style={{fontSize:12,color:C.muted,margin:0,letterSpacing:.5}}>Day 47</p>
      <h1 style={{fontSize:21,fontWeight:700,margin:"2px 0 0",color:C.forest}}>{g}</h1>
    </div>
    <div onClick={()=>nav("expression")} className="ct" style={{background:`linear-gradient(145deg,${C.forest} 0%,${C.forestMid} 60%,${C.moss}44 100%)`,borderRadius:24,padding:"24px 20px 20px",marginTop:14,cursor:"pointer",position:"relative",overflow:"hidden"}}>
      <Particles colors={[C.mossLight,C.amber,"rgba(255,255,255,.3)"]} count={8}/>
      <div style={{display:"flex",justifyContent:"center",position:"relative",zIndex:1}}><SenboCharacter expression={senbo.expression} ledColor={senbo.ledColor} size={170}/></div>
      <div style={{position:"relative",zIndex:1,marginTop:-4}}><Bubble text={msgs[mi]}/></div>
      <div style={{display:"flex",justifyContent:"center",gap:8,marginTop:14,position:"relative",zIndex:1}}>
        {[{e:"🌡",v:`${senbo.temp}°C`},{e:"💧",v:`${senbo.humidity}%`},{e:senbo.lightOn?"💡":"🌑",v:senbo.lightOn?"ON":"OFF"},{e:"🌿",v:"92%"}].map((s,i)=>(
          <div key={i} style={{background:"rgba(255,255,255,.12)",borderRadius:20,padding:"4px 10px",display:"flex",alignItems:"center",gap:4,backdropFilter:"blur(4px)"}}>
            <span style={{fontSize:12}}>{s.e}</span><span style={{fontSize:11,color:"rgba(255,255,255,.85)",fontWeight:600}}>{s.v}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:14}}>
      {[{e:"📸",l:"拍摄今日",s:"生长档案",p:"camera",bg:C.amberPale},{e:"🎨",l:"灯光控制",s:"情绪光色",p:"led",bg:C.mossPale},{e:"😊",l:"表情互动",s:"12种情绪",p:"expression",bg:C.pink},{e:"🧬",l:"性格档案",s:"8维成长",p:"personality",bg:C.lavender}].map((it,i)=>(
        <div key={i} onClick={()=>nav(it.p)} className="ct" style={{background:C.cardBg,borderRadius:18,padding:"16px 14px",cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.03)",border:`1px solid ${C.light}22`,animation:`fadeUp .5s ease-out`,animationDelay:`${.1+i*.06}s`,animationFillMode:"both"}}>
          <div style={{width:42,height:42,borderRadius:14,background:it.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,marginBottom:8}}>{it.e}</div>
          <p style={{fontSize:14,fontWeight:700,margin:0,color:C.body}}>{it.l}</p>
          <p style={{fontSize:11,margin:"2px 0 0",color:C.muted}}>{it.s}</p>
        </div>
      ))}
    </div>
    <div onClick={()=>nav("moon")} className="ct" style={{background:C.night,borderRadius:18,padding:"16px 18px",marginTop:12,cursor:"pointer",display:"flex",alignItems:"center",gap:14}}>
      <MoonVis phase={senbo.moonPhase} size={48}/><div style={{flex:1}}><p style={{color:"#E2E0DD",fontSize:14,fontWeight:600,margin:0}}>{senbo.moonPhase} · 第{senbo.moonDay}天</p><p style={{color:"#7B7670",fontSize:11,margin:"3px 0 0"}}>性格正在随月亮缓慢变化中…</p></div><span style={{fontSize:18}}>🌙</span>
    </div>
    <div onClick={()=>nav("sound")} className="ct" style={{background:C.cardBg,borderRadius:18,padding:"14px 18px",marginTop:10,cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.03)",display:"flex",alignItems:"center",gap:14}}>
      <div style={{width:40,height:40,borderRadius:12,background:C.mossPale,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🎵</div>
      <div style={{flex:1}}><p style={{fontSize:13,fontWeight:600,margin:0,color:C.body}}>声景感知</p><p style={{fontSize:11,margin:"2px 0 0",color:C.muted}}>环境音正在影响小森的心情</p></div>
      <span style={{color:C.light,fontSize:18}}>›</span>
    </div>
  </div>);
}

function CameraPage({ onBack, photos, onTakePhoto }) {
  const[flash,setFlash]=useState(false);const[preview,setPreview]=useState(null);
  const take=()=>{setFlash(true);setTimeout(()=>{setFlash(false);const p={id:Date.now(),date:new Date().toLocaleDateString("zh-CN"),time:new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"}),day:photos.length+1,hue:Math.floor(Math.random()*360)};onTakePhoto(p);setPreview(p);},250);};
  return(<div style={{padding:"0 20px 100px"}}><Bar title="📸 生长档案" onBack={onBack}/>
    <div style={{background:C.night,borderRadius:22,height:280,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
      {flash&&<div style={{position:"absolute",inset:0,background:"white",zIndex:10,opacity:.7}}/>}
      <Particles colors={["rgba(255,255,255,.15)",C.mossLight+"44"]} count={5}/>
      <div style={{textAlign:"center",zIndex:1}}><div style={{width:120,height:120,borderRadius:60,border:"2px dashed rgba(255,255,255,.2)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto"}}><span style={{fontSize:48,animation:"float 3s ease-in-out infinite"}}>🌱</span></div><p style={{color:"rgba(255,255,255,.4)",fontSize:12,marginTop:12}}>对准苔藓球 · Day {photos.length+1}</p></div>
    </div>
    <div style={{display:"flex",justifyContent:"center",marginTop:18}}><div onClick={take} className="ct" style={{width:64,height:64,borderRadius:32,border:`3px solid ${C.moss}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",animation:"pulse 2s infinite"}}><div style={{width:50,height:50,borderRadius:25,background:`linear-gradient(135deg,${C.moss},${C.mossLight})`}}/></div></div>
    {preview&&<div style={{background:C.mossPale,borderRadius:16,padding:"12px 16px",marginTop:16,display:"flex",alignItems:"center",gap:12,animation:"fadeUp .3s ease-out"}}><span style={{fontSize:28}}>🎉</span><div><p style={{fontSize:14,fontWeight:700,margin:0,color:C.forest}}>Day {preview.day} 记录成功！</p><p style={{fontSize:11,margin:"2px 0 0",color:C.forestMid}}>{preview.date} {preview.time}</p></div></div>}
    <Sec emoji="🗓">时间线</Sec>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
      {[...photos].reverse().slice(0,8).map(p=>(<div key={p.id} style={{aspectRatio:"1",borderRadius:14,background:`linear-gradient(135deg,hsl(${p.hue||140},60%,85%),hsl(${(p.hue||140)+30},50%,75%))`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:18}}>🌿</span><span style={{fontSize:9,color:"rgba(0,0,0,.35)",marginTop:2,fontWeight:600}}>D{p.day}</span></div>))}
    </div>
  </div>);
}

function LEDPage({ onBack, senbo, upd }) {
  const mc=[{c:"#F59E0B",n:"琥珀",e:"🍯"},{c:"#EF4444",n:"朱砂",e:"🌹"},{c:"#EC4899",n:"桃粉",e:"🌸"},{c:"#8B5CF6",n:"紫藤",e:"💜"},{c:"#3B82F6",n:"天青",e:"🦋"},{c:"#10B981",n:"翠绿",e:"🍀"},{c:"#F97316",n:"橘红",e:"🍊"},{c:"#FBBF24",n:"鹅黄",e:"🐤"}];
  const ps=[{n:"暖阳",c:"#F59E0B",e:"☀️",d:"温暖放松"},{n:"月光",c:"#94A3B8",e:"🌙",d:"宁静安眠"},{n:"晨雾",c:"#6EE7B7",e:"🌿",d:"清新唤醒"},{n:"日光",c:"#FBBF24",e:"🌱",d:"生长模式"},{n:"极光",c:"#818CF8",e:"🦄",d:"梦幻氛围"},{n:"烛火",c:"#EA580C",e:"🕯",d:"深夜陪伴"}];
  return(<div style={{padding:"0 20px 100px"}}><Bar title="🎨 灯光控制" onBack={onBack}/>
    <div style={{background:`linear-gradient(145deg,${C.forest},${C.forestMid})`,borderRadius:22,padding:"28px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:180,height:180,borderRadius:"50%",background:`radial-gradient(circle,${senbo.ledColor}35,transparent)`,filter:"blur(25px)"}}/>
      <SenboCharacter expression={senbo.expression} ledColor={senbo.ledColor} size={150} animate={false}/>
    </div>
    <div style={{display:"flex",justifyContent:"space-around",marginTop:20}}>
      <Dial value={senbo.brightness} onChange={v=>upd({brightness:v})} color={C.amber} label="亮度" emoji="☀️"/>
      <Dial value={senbo.pulseSpeed} onChange={v=>upd({pulseSpeed:v})} max={10} color={C.moss} label="呼吸" emoji="🫧"/>
      <Dial value={senbo.warmth} onChange={v=>upd({warmth:v})} color="#EA580C" label="色温" emoji="🔥"/>
    </div>
    <Sec emoji="🎨">情绪光色</Sec>
    <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center"}}>
      {mc.map(m=>(<div key={m.c} onClick={()=>upd({ledColor:m.c})} style={{textAlign:"center",cursor:"pointer"}}><div style={{width:46,height:46,borderRadius:23,background:m.c,border:senbo.ledColor===m.c?`3px solid ${C.forest}`:"3px solid transparent",boxShadow:senbo.ledColor===m.c?`0 0 18px ${m.c}50`:"0 2px 8px rgba(0,0,0,.06)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,transition:"all .2s"}}>{m.e}</div><span style={{fontSize:10,color:C.muted,marginTop:3,display:"block"}}>{m.n}</span></div>))}
    </div>
    <Sec emoji="✨">场景预设</Sec>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
      {ps.map(p=>(<div key={p.n} onClick={()=>upd({ledColor:p.c})} className="ct" style={{background:C.cardBg,borderRadius:16,padding:"14px 8px",textAlign:"center",cursor:"pointer",border:senbo.ledColor===p.c?`2px solid ${p.c}`:`1px solid ${C.light}44`,boxShadow:"0 2px 8px rgba(0,0,0,.03)"}}><span style={{fontSize:24}}>{p.e}</span><p style={{fontSize:13,fontWeight:700,margin:"4px 0 0",color:C.body}}>{p.n}</p><p style={{fontSize:10,margin:"1px 0 0",color:C.muted}}>{p.d}</p></div>))}
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:C.cardBg,borderRadius:16,padding:"14px 18px",marginTop:14,boxShadow:"0 2px 8px rgba(0,0,0,.03)"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:20}}>{senbo.lightOn?"💡":"🌑"}</span><div><p style={{fontSize:13,fontWeight:600,margin:0,color:C.body}}>LED 开关</p><p style={{fontSize:11,margin:"1px 0 0",color:C.muted}}>{senbo.lightOn?"脉冲模式 · 1.5W":"已关闭"}</p></div></div>
      <div onClick={()=>upd({lightOn:!senbo.lightOn})} style={{width:50,height:28,borderRadius:14,cursor:"pointer",padding:2,background:senbo.lightOn?C.moss:C.light,transition:"all .3s"}}><div style={{width:24,height:24,borderRadius:12,background:"white",transform:senbo.lightOn?"translateX(22px)":"translateX(0)",transition:"transform .3s",boxShadow:"0 1px 4px rgba(0,0,0,.12)"}}/></div>
    </div>
  </div>);
}

function ExpressionPage({ onBack, senbo, upd }) {
  const es=[{k:"happy",l:"开心",e:"😊"},{k:"sleepy",l:"困倦",e:"😪"},{k:"curious",l:"好奇",e:"🧐"},{k:"excited",l:"兴奋",e:"🤩"},{k:"calm",l:"平静",e:"😌"},{k:"shy",l:"害羞",e:"🙈"},{k:"angry",l:"生气",e:"😠"},{k:"sad",l:"难过",e:"🥺"},{k:"love",l:"喜欢",e:"😍"},{k:"surprised",l:"惊讶",e:"😲"},{k:"mischief",l:"调皮",e:"😏"},{k:"zen",l:"禅定",e:"🧘"}];
  const rx={happy:"嘿嘿，被你发现我在偷笑啦～",sleepy:"哈欠…再让我眯一会儿…",curious:"那是什么？好想看看！",excited:"太开心了太开心了！！",calm:"呼…这样安静的时刻真好",shy:"别…别一直看我啦…",angry:"哼！我生气了！（但其实不太会）",sad:"今天有点难过…能摸摸我的头吗？",love:"最喜欢你了💕",surprised:"哇！！吓我一跳！",mischief:"嘻嘻，我有个小秘密～",zen:"万物静默，内心平和…"};
  return(<div style={{padding:"0 20px 100px"}}><Bar title="😊 表情互动" onBack={onBack}/>
    <div style={{background:`linear-gradient(145deg,${C.forest},${C.forestMid})`,borderRadius:22,padding:"20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <Particles count={6} colors={[C.mossLight,C.amber,"rgba(255,255,255,.2)"]}/>
      <div style={{position:"relative",zIndex:1}}><SenboCharacter expression={senbo.expression} ledColor={senbo.ledColor} size={170}/><div style={{marginTop:-4}}><Bubble text={rx[senbo.expression]||"…"}/></div></div>
    </div>
    <Sec emoji="🎭">选择表情</Sec>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
      {es.map(ex=>(<div key={ex.k} onClick={()=>upd({expression:ex.k,expressionLabel:ex.l})} className="ct" style={{background:senbo.expression===ex.k?C.mossPale:C.cardBg,border:senbo.expression===ex.k?`2px solid ${C.moss}`:`1px solid ${C.light}44`,borderRadius:16,padding:"12px 6px",textAlign:"center",cursor:"pointer",boxShadow:senbo.expression===ex.k?`0 4px 12px ${C.moss}20`:"0 1px 4px rgba(0,0,0,.02)",transition:"all .2s"}}><span style={{fontSize:26}}>{ex.e}</span><p style={{fontSize:11,fontWeight:600,margin:"3px 0 0",color:senbo.expression===ex.k?C.forest:C.body}}>{ex.l}</p></div>))}
    </div>
    <Sec emoji="👆">触摸互动</Sec>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      {[{z:"头顶",r:"开心摇耳朵 🐰",e:"👆"},{z:"耳朵",r:"害羞脸红红 ☺️",e:"👂"},{z:"下巴",r:"舒服眯眼睛 😌",e:"🤲"},{z:"背部",r:"慵懒打哈欠 🥱",e:"🫳"}].map(t=>(<div key={t.z} className="ct" style={{background:C.cardBg,borderRadius:14,padding:"12px 14px",cursor:"pointer",boxShadow:"0 1px 6px rgba(0,0,0,.03)",display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:22}}>{t.e}</span><div><p style={{fontSize:12,fontWeight:700,margin:0,color:C.body}}>摸{t.z}</p><p style={{fontSize:11,margin:"1px 0 0",color:C.muted}}>{t.r}</p></div></div>))}
    </div>
  </div>);
}

function PersonalityPage({ onBack }) {
  const traits={好奇心:72,活力:45,温柔:88,独立:60,幽默:35,勇敢:52,细腻:78,忠诚:90};
  return(<div style={{padding:"0 20px 100px"}}><Bar title="🧬 性格档案" onBack={onBack}/>
    <div style={{background:C.cardBg,borderRadius:20,padding:12,textAlign:"center",boxShadow:"0 2px 10px rgba(0,0,0,.03)"}}><Radar traits={traits} size={230}/><p style={{fontSize:11,color:C.muted,margin:"2px 0 0"}}>47天互动塑造 · 不可重置 · 不可复制</p></div>
    <div style={{background:`linear-gradient(135deg,${C.peach},${C.lavender})`,borderRadius:18,padding:"18px 20px",marginTop:14,textAlign:"center"}}><span style={{fontSize:28}}>🐰✨</span><p style={{fontSize:18,fontWeight:700,margin:"6px 0 0",color:C.forest}}>温柔守护者型</p><p style={{fontSize:12,color:C.body,marginTop:6,lineHeight:1.7}}>小森的核心是温柔与忠诚。它对你的声音和触摸有高度敏感，喜欢安静环境，偶尔展现令人惊喜的好奇行为。</p></div>
    <Sec emoji="📊">维度详情</Sec>
    {Object.entries(traits).map(([n,v])=>(<div key={n} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderBottom:`1px solid ${C.light}33`}}><span style={{fontSize:13,fontWeight:700,color:C.body,width:48}}>{n}</span><div style={{flex:1,height:8,background:C.mossPale,borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",borderRadius:4,width:`${v}%`,background:v>70?C.moss:v>40?C.peachDeep:C.light,transition:"width .6s ease-out"}}/></div><span style={{fontSize:13,fontWeight:700,color:C.forest,width:28,textAlign:"right"}}>{v}</span></div>))}
    <Sec emoji="📖">进化日志</Sec>
    {[{d:45,e:"好奇心 65→72 📈",r:"连续3天播放自然纪录片"},{d:38,e:"忠诚度突破 90 🏆",r:"连续30天每日互动"},{d:25,e:"解锁「温柔守护者」✨",r:"温柔维度首次超过85"}].map(l=>(<div key={l.d} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:`1px solid ${C.light}22`}}><div style={{width:34,height:34,borderRadius:17,background:C.mossPale,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:C.forest,flexShrink:0}}>D{l.d}</div><div><p style={{fontSize:13,fontWeight:600,margin:0,color:C.body}}>{l.e}</p><p style={{fontSize:11,margin:"2px 0 0",color:C.muted}}>{l.r}</p></div></div>))}
  </div>);
}

function MoonPage({ onBack, senbo }) {
  const ps=["新月","蛾眉月","上弦月","盈凸月","满月","亏凸月","下弦月","残月"];const ci=ps.indexOf(senbo.moonPhase);
  return(<div style={{padding:"0 20px 100px"}}><Bar title="🌙 月相同步" onBack={onBack}/>
    <div style={{background:C.night,borderRadius:22,padding:"36px 20px",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <Particles colors={["rgba(255,255,255,.08)","rgba(255,255,255,.05)"]} count={10}/>
      <div style={{position:"relative",zIndex:1}}><MoonVis phase={senbo.moonPhase} size={90}/><p style={{color:"#E8E4DE",fontSize:22,fontWeight:700,marginTop:14,marginBottom:0}}>{senbo.moonPhase}</p><p style={{color:"#7B7670",fontSize:12,marginTop:4}}>28天周期 · 第{senbo.moonDay}天</p>
        <div style={{display:"flex",justifyContent:"center",gap:6,marginTop:16}}>{ps.map((p,i)=>(<div key={p} style={{width:i===ci?12:8,height:i===ci?12:8,borderRadius:"50%",background:i===ci?"#F5F0E8":C.nightLight,border:i===ci?"2px solid rgba(245,240,232,.5)":"none",transition:"all .3s"}}/>))}</div>
      </div>
    </div>
    <Sec emoji="🔮">月相影响</Sec>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      {[{p:"新月→上弦",ef:"温柔+2 · 内省期",e:"🌑"},{p:"上弦→满月",ef:"好奇+3 · 活跃期",e:"🌓"},{p:"满月→下弦",ef:"活力+4 · 高峰期",e:"🌕"},{p:"下弦→新月",ef:"细腻+2 · 回归期",e:"🌗"}].map(i=>(<div key={i.p} style={{background:C.cardBg,borderRadius:14,padding:14,boxShadow:"0 1px 6px rgba(0,0,0,.03)"}}><span style={{fontSize:22}}>{i.e}</span><p style={{fontSize:12,fontWeight:700,margin:"4px 0 0",color:C.body}}>{i.p}</p><p style={{fontSize:11,margin:"2px 0 0",color:C.muted}}>{i.ef}</p></div>))}
    </div>
    <div style={{background:C.cardBg,borderRadius:16,padding:16,marginTop:14,boxShadow:"0 2px 8px rgba(0,0,0,.03)"}}><p style={{fontSize:13,color:C.body,lineHeight:1.7,margin:0}}>🌿 小森的性格在28天月相周期中自然演变。满月时活力最旺，新月时偏安静内省。这是纯硬件逻辑（DS3231实时时钟驱动），无需联网。</p></div>
  </div>);
}

function SoundPage({ onBack }) {
  const[active,setActive]=useState(["rain"]);
  const sds=[{k:"rain",n:"雨声",e:"🌧",ef:"平静+3"},{k:"forest",n:"森林",e:"🌲",ef:"好奇+2"},{k:"ocean",n:"海浪",e:"🌊",ef:"温柔+2"},{k:"fire",n:"篝火",e:"🔥",ef:"勇敢+1"},{k:"bird",n:"鸟鸣",e:"🐦",ef:"活力+2"},{k:"wind",n:"微风",e:"🍃",ef:"独立+1"},{k:"thunder",n:"雷声",e:"⛈",ef:"勇敢+3"},{k:"stream",n:"溪流",e:"💧",ef:"细腻+2"},{k:"night",n:"夜虫",e:"🦗",ef:"忠诚+1"}];
  const tog=k=>setActive(p=>p.includes(k)?p.filter(x=>x!==k):[...p,k]);
  return(<div style={{padding:"0 20px 100px"}}><Bar title="🎵 声景感知" onBack={onBack}/>
    <div style={{background:`linear-gradient(145deg,${C.night},${C.forest})`,borderRadius:22,padding:24,textAlign:"center",position:"relative",overflow:"hidden"}}>
      <Particles colors={["rgba(255,255,255,.08)",C.mossLight+"22"]} count={6}/>
      <p style={{color:C.mossLight,fontSize:12,margin:"0 0 6px",position:"relative",zIndex:1}}>正在播放</p>
      <p style={{color:"white",fontSize:28,margin:0,position:"relative",zIndex:1}}>{active.length>0?active.map(k=>sds.find(s=>s.k===k)?.e).join("  "):"🔇"}</p>
      <p style={{color:"#7B7670",fontSize:11,marginTop:8,marginBottom:0,position:"relative",zIndex:1}}>{active.length>0?"小森正在倾听环境的声音…":"选择声音让小森感受环境吧"}</p>
    </div>
    <Sec emoji="🎶">选择声景</Sec>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
      {sds.map(s=>{const on=active.includes(s.k);return(<div key={s.k} onClick={()=>tog(s.k)} className="ct" style={{background:on?C.mossPale:C.cardBg,border:on?`2px solid ${C.moss}`:`1px solid ${C.light}44`,borderRadius:16,padding:"14px 6px",textAlign:"center",cursor:"pointer",boxShadow:on?`0 4px 12px ${C.moss}15`:"0 1px 4px rgba(0,0,0,.02)",transition:"all .2s"}}><span style={{fontSize:28}}>{s.e}</span><p style={{fontSize:12,fontWeight:700,margin:"4px 0 0",color:on?C.forest:C.body}}>{s.n}</p><p style={{fontSize:10,margin:"2px 0 0",color:on?C.forestMid:C.muted}}>{s.ef}</p></div>);})}
    </div>
  </div>);
}

export default function App() {
  const[page,setPage]=useState("home");
  const[photos,setPhotos]=useState([{id:1,date:"2026/1/18",time:"08:30",day:1,hue:140},{id:2,date:"2026/1/19",time:"09:15",day:2,hue:160},{id:3,date:"2026/1/20",time:"08:45",day:3,hue:120}]);
  const[senbo,setSenbo]=useState({expression:"happy",expressionLabel:"开心",ledColor:"#F59E0B",brightness:70,pulseSpeed:3,warmth:60,lightOn:true,temp:24,humidity:82,moonPhase:"盈凸月",moonDay:12});
  const upd=u=>setSenbo(p=>({...p,...u}));const goH=()=>setPage("home");
  const tabs=[{k:"home",e:"🏠",l:"首页"},{k:"camera",e:"📸",l:"拍摄"},{k:"led",e:"🎨",l:"灯光"},{k:"expression",e:"😊",l:"表情"},{k:"personality",e:"🧬",l:"性格"}];
  return(<div style={{maxWidth:430,margin:"0 auto",background:C.bg,minHeight:"100vh",fontFamily:"'Noto Sans SC',-apple-system,sans-serif",position:"relative",overflowX:"hidden"}}>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
    <div style={{height:44,display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0 22px",fontSize:13,fontWeight:600,color:C.body}}>
      <span>{new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"})}</span>
      <span style={{fontSize:11,color:C.muted,letterSpacing:1}}>SENBO</span>
      <div style={{display:"flex",gap:4,alignItems:"center"}}><span style={{fontSize:11,color:C.moss}}>●</span><span style={{fontSize:10,color:C.muted}}>连接中</span></div>
    </div>
    <div style={{paddingBottom:80}}>
      {page==="home"&&<HomePage senbo={senbo} nav={setPage}/>}
      {page==="camera"&&<CameraPage onBack={goH} photos={photos} onTakePhoto={p=>setPhotos(prev=>[...prev,p])}/>}
      {page==="led"&&<LEDPage onBack={goH} senbo={senbo} upd={upd}/>}
      {page==="expression"&&<ExpressionPage onBack={goH} senbo={senbo} upd={upd}/>}
      {page==="personality"&&<PersonalityPage onBack={goH}/>}
      {page==="moon"&&<MoonPage onBack={goH} senbo={senbo}/>}
      {page==="sound"&&<SoundPage onBack={goH}/>}
    </div>
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"rgba(253,248,243,.88)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderTop:`1px solid ${C.light}44`,padding:"4px 0 env(safe-area-inset-bottom,14px)",display:"flex",justifyContent:"space-around",zIndex:100}}>
      {tabs.map(t=>(<div key={t.k} onClick={()=>setPage(t.k)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:1,padding:"6px 14px",cursor:"pointer",transition:"all .15s",opacity:page===t.k?1:.5,transform:page===t.k?"scale(1.05)":"scale(1)"}}><span style={{fontSize:20}}>{t.e}</span><span style={{fontSize:9,fontWeight:page===t.k?700:400,color:page===t.k?C.forest:C.muted}}>{t.l}</span></div>))}
    </div>
  </div>);
}
