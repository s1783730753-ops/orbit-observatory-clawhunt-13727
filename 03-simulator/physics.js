(function(g,f){const p=f(typeof module!=='undefined'&&module.exports?require('./presets.js'):g.OrbitInput);if(typeof module!=='undefined'&&module.exports)module.exports=p;else g.OrbitPhysics=p;})(globalThis,function(input){
'use strict';
const mu=input.mu,dt=input.dt,TAU=2*Math.PI;
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const hypot=Math.hypot;
function parameters(a,e){if(!Number.isFinite(a)||!Number.isFinite(e)||a<input.bounds.a[0]||a>input.bounds.a[1]||e<input.bounds.e[0]||e>input.bounds.e[1])throw RangeError('invalid orbit parameters');return {a,e};}
function acceleration(x,y){let r=hypot(x,y),k=-mu/(r*r*r);return [k*x,k*y];}
function theoreticalPeriod(a){return TAU*Math.sqrt(a*a*a/mu);}
function analytic(a,e,t){const M=((TAU*t/theoreticalPeriod(a))%TAU+TAU)%TAU;let E=M;for(let i=0;i<20;i++){let delta=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));E-=delta;if(Math.abs(delta)<1e-14)break;}const c=Math.cos(E),s=Math.sin(E),q=Math.sqrt(1-e*e),rate=Math.sqrt(mu/(a*a*a))/(1-e*c);return {x:a*(c-e),y:a*q*s,vx:-a*s*rate,vy:a*q*c*rate,E,M};}
function metrics(s){const r=hypot(s.x,s.y),v=hypot(s.vx,s.vy);return {r,v,energy:0.5*v*v-mu/r,L:s.x*s.vy-s.y*s.vx};}
function init(a,e){parameters(a,e);const x=a*(1-e),vy=Math.sqrt(mu*(1+e)/(a*(1-e)));const s={a,e,x,y:0,vx:0,vy,tick:0,t:0,prevCrossing:0,measuredPeriod:null,periods:0,trail:[],peak:{energy:0,L:0,position:0,radius:0},current:{energy:0,L:0,position:0,radius:0}};const m=metrics(s);s.initial=m;s.trail.push({x,y:0});return s;}
function step(s,count=1){if(!Number.isSafeInteger(count)||count<0||count>1000000)throw RangeError('invalid step count');for(let i=0;i<count;i++){let prevY=s.y,prevX=s.x,t=s.t;let [ax,ay]=acceleration(s.x,s.y);s.x+=s.vx*dt+0.5*ax*dt*dt;s.y+=s.vy*dt+0.5*ay*dt*dt;let [bx,by]=acceleration(s.x,s.y);s.vx+=0.5*(ax+bx)*dt;s.vy+=0.5*(ay+by)*dt;s.tick++;s.t=s.tick*dt;
if(prevY<0&&s.y>=0){const frac=-prevY/(s.y-prevY),crossX=prevX+frac*(s.x-prevX);if(crossX>0){const cross=t+frac*dt;s.measuredPeriod=cross-s.prevCrossing;s.prevCrossing=cross;s.periods++;}}
const m=metrics(s),ref=analytic(s.a,s.e,s.t);s.current={energy:Math.abs((m.energy-s.initial.energy)/s.initial.energy),L:Math.abs((m.L-s.initial.L)/s.initial.L),position:hypot(s.x-ref.x,s.y-ref.y),radius:Math.abs(m.r-s.a)/s.a};for(const k of Object.keys(s.peak))s.peak[k]=Math.max(s.peak[k],s.current[k]);
if(s.tick%input.trailStride===0){s.trail.push({x:s.x,y:s.y});if(s.trail.length>input.maxTrail)s.trail.shift();}}
return s;}
return {mu,dt,TAU,clamp,init,step,metrics,analytic,theoreticalPeriod,parameters};
});
