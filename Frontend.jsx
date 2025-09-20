
import React, { useEffect, useState, useRef } from 'react';
function onScroll(e){
const t = Date.now();
scrollDistance += Math.abs(window.scrollY - (window.__lastY || 0));
window.__lastY = window.scrollY;
lastScrollTime = t;
if(!scrollStart) scrollStart = t;
// if continuous scroll > 20s and distance > threshold -> doomscrolling
if(t - scrollStart > 20000 && scrollDistance > 2000) {
onPattern('doomscroll', {duration: t - scrollStart, distance: scrollDistance});
scrollStart = null; scrollDistance = 0;
}
}


function onVisibility(){
// detect rapid tab switches (compulsive checking)
if(document.visibilityState === 'visible') {
window.__visibleCount = (window.__visibleCount || 0) + 1;
if(window.__visibleCount > 5){
onPattern('compulsive_check', {count: window.__visibleCount});
}
}
}


window.addEventListener('scroll', onScroll);
document.addEventListener('visibilitychange', onVisibility);
return () => {
window.removeEventListener('scroll', onScroll);
document.removeEventListener('visibilitychange', onVisibility);
}
}, [onPattern]);
}


export default function App(){
const [lastIntervention, setLastIntervention] = useState(null);


useActivityDetector(async (type, meta) => {
console.log('pattern', type, meta);
// choose intervention
if(type === 'doomscroll'){
setLastIntervention({type: 'breathing', text: 'You\'ve been scrolling for a while. Want a 30s breathing break?'});
} else if(type === 'compulsive_check'){
setLastIntervention({type: 'delay', text: 'Noticed many quick checks — take a 10s pause?'})
}
});


return (
<div style={{padding: 20}}>
<h1>FocusFlow — Demo</h1>
<p>Use the page and try scrolling to trigger interventions.</p>


{lastIntervention && (
<div style={{border: '1px solid #ccc', padding: 12, marginTop: 20}}>
<h3>{lastIntervention.type}</h3>
<p>{lastIntervention.text}</p>
<button onClick={() => alert('Start breathing session...')}>Start</button>
<button onClick={() => setLastIntervention(null)}>Dismiss</button>
</div>
)}
</div>
)
}