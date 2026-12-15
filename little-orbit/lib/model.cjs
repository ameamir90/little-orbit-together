(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrbitModel=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const PEOPLE=['Sepehr','Mina'];
const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{8,80}$/.test(x);
const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!isNaN(Date.parse(x+'T12:00:00Z'))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x;
const empty=()=>({version:1,revision:0,people:{Sepehr:{},Mina:{}},recent:[]});
function validate(o){if(!o||!validId(o.id)||!PEOPLE.includes(o.person)||!validDate(o.date)||!['add','rename','remove','check','note'].includes(o.type))throw Error('Invalid operation');
if(o.type==='note'){if(typeof o.text!=='string'||o.text.length>12000)throw Error('Invalid note');return;}
if(!validId(o.habit))throw Error('Invalid habit');
if(['add','rename'].includes(o.type)&&(typeof o.name!=='string'||!o.name.trim()||o.name.length>180))throw Error('Invalid habit name');
if(o.type==='check'&&typeof o.done!=='boolean')throw Error('Invalid check');
if(['add','rename','remove'].includes(o.type)){if(!Array.isArray(o.dates)||!o.dates.length||o.dates.length>32||o.dates[0]!==o.date||new Set(o.dates).size!==o.dates.length||o.dates.some(d=>!validDate(d)||d<o.date||Date.parse(d)-Date.parse(o.date)>31*86400000))throw Error('Invalid date range');}}
function apply(state,o){validate(o);if(state.recent.includes(o.id))return false;const p=state.people[o.person]; const dates=o.dates||[o.date];for(const date of dates){let d=p[date];if(!d){if(!['add','note'].includes(o.type))continue;d=p[date]={habits:[],note:''};}const h=d.habits.find(h=>h.id===o.habit);switch(o.type){case 'add':if(!h)d.habits.push({id:o.habit,name:o.name.trim(),done:false});break;case 'rename':if(h)h.name=o.name.trim();break;case 'remove':d.habits=d.habits.filter(h=>h.id!==o.habit);break;case 'check':if(h)h.done=o.done;break;case 'note':d.note=o.text;break;}if(!d.habits.length&&!d.note)delete p[date];}state.recent.push(o.id);if(state.recent.length>2000)state.recent.splice(0,state.recent.length-2000);state.revision++;return true;}
return {PEOPLE,empty,apply,validate};});
