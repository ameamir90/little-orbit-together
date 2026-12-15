import { getStore } from '@netlify/blobs';
import { createHash } from 'node:crypto';
import model from '../../lib/model.cjs';
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
export default async function(request){
  const key=request.headers.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  if(!key)return reply({error:'A valid private room link is required.'},401);
  if(!['GET','POST'].includes(request.method))return reply({error:'Method not allowed'},405);
  const id=createHash('sha256').update(key).digest('hex');
  try{
    const store=getStore({name:'little-orbit-v1',consistency:'strong'});
    if(request.method==='GET')return reply({state:(await store.get(id,{type:'json'}))||model.empty()});
    const raw=await request.text();if(raw.length>300000)return reply({error:'Request too large'},413);
    let ops;try{ops=JSON.parse(raw).ops;if(!Array.isArray(ops)||ops.length<1||ops.length>100)throw Error();ops.forEach(model.validate);}catch{return reply({error:'Invalid changes'},400);}
    for(let attempt=0;attempt<8;attempt++){
      const entry=await store.getWithMetadata(id,{type:'json'});const state=entry?.data||model.empty();
      let changed=false;for(const op of ops)changed=model.apply(state,op)||changed;
      if(!changed)return reply({state});
      if(JSON.stringify(state).length>5000000)return reply({error:'Room storage limit reached. Export your data.'},413);
      const result=await store.setJSON(id,state,entry?{onlyIfMatch:entry.etag}:{onlyIfNew:true});
      if(result.modified)return reply({state});
    }
    return reply({error:'Concurrent changes; please retry.'},409);
  }catch(e){console.error('Orbit storage failure',e?.name);return reply({error:'Storage temporarily unavailable. Changes remain on your device.'},503);}
}
