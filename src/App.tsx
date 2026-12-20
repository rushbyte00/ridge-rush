import {useEffect,useRef,useState} from 'react'
import {Fuel,Trophy,Volume2,VolumeX,Pause,Play,RotateCcw,ArrowLeft,ArrowRight} from 'lucide-react'
import {game,initial} from './game'
import Logo from './components/Logo'

function Speed({speed}:{speed:number}){return <div className="dial"><svg viewBox="0 0 160 160">
 {Array.from({length:41},(_,i)=><path key={i} transform={`rotate(${i*6-120} 80 80)`} d={`M80 12V${i%5?19:25}`} stroke={i>=32?'#ff573a':'#f6f5eb'} strokeWidth={i%5?2:4}/>)}
 <path d="M77 83L80 20 84 83Z" fill="#ff4d29" transform={`rotate(${Math.min(120,speed*3-120)} 80 80)`}/><circle cx="80" cy="80" r="7" fill="#ff542d"/><circle cx="80" cy="80" r="3" fill="#fff"/></svg><strong>{speed}</strong><small>KM/H</small></div>}
function App(){
 const canvas=useRef<HTMLCanvasElement>(null),keys=useRef(new Set<string>()),engine=useRef<ReturnType<typeof game>|null>(null),audio=useRef<AudioContext|null>(null),mute=useRef(false)
 const [stats,setStats]=useState(initial),[paused,setPaused]=useState(false),[round,setRound]=useState(0),[muted,setMuted]=useState(false),[pressed,setPressed]=useState(''),[best,setBest]=useState(()=>Number(localStorage.getItem('ridge-best'))||0)
 const overlay=paused||!!stats.end
 function initAudio(){if(!window.AudioContext)return;audio.current??=new AudioContext();audio.current.resume()}
 function sound(type:string){const a=audio.current;if(!a||mute.current)return;const osc=a.createOscillator(),gain=a.createGain(),t=a.currentTime;osc.type=type==='crash'?'sawtooth':'sine';osc.frequency.value=type==='coin'?780:type==='crash'?150:420;osc.frequency.exponentialRampToValueAtTime(type==='crash'?32:1260,t+.12);gain.gain.value=.09;gain.gain.exponentialRampToValueAtTime(.0001,t+.35);osc.connect(gain).connect(a.destination);osc.start();osc.stop(t+.36)}
 function input(key:string,on:boolean){if(on){initAudio();keys.current.add(key)}else keys.current.delete(key);setPressed([...keys.current].join(' '))}
 function pause(p:boolean){keys.current.clear();setPressed('');engine.current?.pause(p);setPaused(p)}
 function restart(){pause(false);setStats(initial);setRound(n=>n+1)}
 useEffect(()=>{engine.current=game(canvas.current!,keys.current,setStats,sound);return ()=>engine.current?.stop()},[round])
 useEffect(()=>{if(stats.distance>best){setBest(stats.distance);localStorage.setItem('ridge-best',String(stats.distance))}},[stats.distance,best])
 useEffect(()=>{function key(e:KeyboardEvent){const down=e.type==='keydown';if(down&&e.repeat)return;const k=e.code;if(down&&['Escape','KeyP'].includes(k)&&!stats.end)pause(!paused);if(down&&k==='KeyR')restart();if(overlay)return;const action=['ArrowRight','KeyD','ArrowUp','KeyW'].includes(k)?'gas':['ArrowLeft','KeyA','ArrowDown','KeyS'].includes(k)?'brake':'';if(action){e.preventDefault();input(action,down)}}function blur(){if(!stats.end)pause(true)}window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',blur);return()=>{window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',blur)}},[paused,stats.end])
  return <main onContextMenu={e=>e.preventDefault()}><canvas ref={canvas} aria-label="Ridge Rush mountain driving game"/>
  <header><section className="panel brand" aria-label="Ridge Rush"><Logo size={60}/><div className="brand-name"><b>RIDGE</b><span>RUSH</span></div></section><section className="panel info"><div className="row"><i className="flag"/><b>{stats.distance} <em>m</em></b><span className="record"><Trophy size={23} fill="#ffbe17" stroke="#ffda51"/>{best} m</span></div><div className="fuel"><Fuel fill="#fff" stroke="#fff"/><div className="bar"><div style={{width:stats.fuel+'%',backgroundColor:stats.fuel<22?'#ff512b':'#78ed43'}}/></div></div></section>
  <section className="panel coins"><span>★</span>{stats.coins}</section><div className="space"/>
 <button aria-label={muted?'Enable sound':'Mute sound'} className="panel icon" onClick={()=>{initAudio();mute.current=!muted;setMuted(!muted);sound('on')}}>{muted?<VolumeX/>:<Volume2/>}</button><button className="panel icon" aria-label="Pause" onClick={()=>pause(true)}><Pause fill="white"/></button></header>
 <footer>{['brake','gas'].map((key,i)=><div key={key} className={'control '+key}><button aria-label={key} className={'pedal '+(pressed.includes(key)?'down':'')} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);input(key,true)}} onLostPointerCapture={()=>input(key,false)} onPointerUp={()=>input(key,false)}><svg viewBox="0 0 80 40"><path fill="currentColor" d="M3 2H23L40 20 23 38H3L20 20ZM36 2H56L73 20 56 38H36L53 20Z"/></svg>{key}</button><kbd>{i?<ArrowRight/>:<ArrowLeft/>}</kbd></div>)}<Speed speed={stats.speed}/></footer>
   {overlay&&<div className="shade"><section className="panel menu" role="dialog">{!stats.end&&<div className="menu-logo" aria-hidden="true"><Logo size={104}/></div>}<h1>{stats.end||'Paused'}</h1><p>{stats.distance} m &nbsp; · &nbsp; {stats.coins} coins &nbsp; · &nbsp; Best {best} m</p>{paused&&!stats.end&&<button onClick={()=>pause(false)}><Play fill="currentColor"/>Resume</button>}<button onClick={restart}><RotateCcw/>Restart</button><small>Hold → to accelerate and ← to brake or reverse.<br/>In the air, use both controls to balance.</small></section></div>}
 </main>
}
export default App