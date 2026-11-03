export const CONTRACT_VERSION = '0.1.0';
export function object(value, name) { if(!value||typeof value!=='object'||Array.isArray(value))throw Error(`${name}: object required`); return value; }
export function keys(value, allowed, name) { object(value,name); for(const key of Object.keys(value))if(!allowed.includes(key))throw Error(`${name}: unsupported field ${key}`); }
export function identifier(value) { if(typeof value!=='string'||! /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(value)||['__proto__','constructor','prototype'].includes(value))throw Error('Invalid identifier');return value; }
export function finite(value) { if(typeof value!=='number'||!Number.isFinite(value))throw Error('Finite number required'); return value; }
export function list(value, name, max=100) { if(!Array.isArray(value)||!value.length||value.length>max)throw Error(`${name}: bounded nonempty array required`);return value; }
export function canonical(value) { if(value===null||typeof value!=='object')return JSON.stringify(value);return Array.isArray(value)?`[${value.map(canonical).join(',')}]`:`{${Object.keys(value).sort().map(k=>`${JSON.stringify(k)}:${canonical(value[k])}`).join(',')}}`; }
export async function digest(value) { return Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(canonical(value)))),b=>b.toString(16).padStart(2,'0')).join(''); }
export function validateJob(job) {
  keys(job,['schema','jobId','tenantId','mode','sourceRefs','evidenceClass','task'],'job');
  if(job.schema!=='cp.product-job.v1')throw Error('Unsupported job schema');
  identifier(job.jobId);identifier(job.tenantId);
  if(!['internal','standalone'].includes(job.mode))throw Error('Unsupported mode');
  if(!['SYNTHETIC','USER_SUPPLIED_UNVERIFIED'].includes(job.evidenceClass))throw Error('Unsupported evidence class');
  const ids=new Set();for(const ref of list(job.sourceRefs,'sourceRefs',30)){keys(ref,['id','sha256'],'source');identifier(ref.id);if(ids.has(ref.id))throw Error('Duplicate source identity');ids.add(ref.id);if(!/^[a-f0-9]{64}$/.test(ref.sha256))throw Error('Source digest required');}
  if(JSON.stringify(job).length>100000)throw Error('Job too large');
  object(job.task,'task');return job;
}
export async function receipt(productId,job,result) {
  return {schema:'cp.product-result.v1',contractVersion:CONTRACT_VERSION,productId,productVersion:'0.1.0',jobId:job.jobId,tenantId:job.tenantId,mode:job.mode,sourceRefs:structuredClone(job.sourceRefs),evidenceClass:job.evidenceClass,inputDigest:await digest(job),outputDigest:await digest(result),state:'COMPLETED_LOCAL_ANALYSIS',result,authorityGranted:false,externalEffects:0,independentlyVerified:false};
}
