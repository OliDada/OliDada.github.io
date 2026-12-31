// Tallow: the fire Tinder breathes. It is the oven's fire (flameOn in beams.js) in three short jets, drawn from reachDraw. Burning ground is only
// painted on the floor (liquids.js): standing flames there made a wall of spikes. Flames that stand somewhere are FLAME in render.js.
let brOn=0,brF=null;const breatheOn=(dt,t)=>{if(flame)brF=flame;brOn=clamp(brOn+(flame?dt*7:-dt*6),0,1);if(!brOn||!brF)return;for(const o of[-.36,0,.36])flameOn({e:{x:me.x+Math.sin(brF.f)*.55,z:me.z+Math.cos(brF.f)*.55,y:1.25},a:brF.f+o,o_:o+1,w:0,l:.6+4.2*brOn,t:1,warn:0},t)};
