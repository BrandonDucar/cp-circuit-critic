import { keys,identifier,finite,list,validateJob,receipt } from './contract.mjs';
export function run(job) {
  validateJob(job);const t=job.task;keys(t,['kind','metric','direction','minimumEffect','baseline','variants'],'task');
  if(t.kind!=='intervention-comparison')throw Error('Intervention comparison required');identifier(t.metric);
  if(!['higher','lower'].includes(t.direction))throw Error('Metric direction required');finite(t.minimumEffect);if(t.minimumEffect<=0)throw Error('Positive effect threshold required');
  const baseline=new Map();for(const b of list(t.baseline,'baseline')){keys(b,['caseId','value','contextDigest','budget'],'baseline row');identifier(b.caseId);finite(b.value);finite(b.budget);if(b.budget<0||baseline.has(b.caseId)||! /^[a-f0-9]{64}$/.test(b.contextDigest))throw Error('Invalid baseline');baseline.set(b.caseId,b);}
  const seen=new Set();const comparisons=list(t.variants,'variants',30).map(v=>{keys(v,['componentId','intervention','rows'],'variant');identifier(v.componentId);if(seen.has(v.componentId))throw Error('Duplicate component');seen.add(v.componentId);if(!['ablation','replacement','perturbation'].includes(v.intervention))throw Error('Unsupported intervention');const rows=list(v.rows,'variant rows'),caseIds=new Set();let delta=0;
    for(const r of rows){keys(r,['caseId','value','contextDigest','budget'],'variant row');identifier(r.caseId);finite(r.value);finite(r.budget);if(caseIds.has(r.caseId))throw Error('Duplicate case');caseIds.add(r.caseId);const b=baseline.get(r.caseId);if(!b||b.contextDigest!==r.contextDigest||b.budget!==r.budget)throw Error('Unmatched case, context or budget');delta+=r.value-b.value;}
    if(caseIds.size!==baseline.size)throw Error('Incomplete matched cases');delta/=baseline.size;const benefit=t.direction==='higher'?delta:-delta;
    const classification=benefit>=t.minimumEffect?'INTERVENTION_IMPROVES':benefit<=-t.minimumEffect?'INTERVENTION_HARMS':'NO_MATERIAL_DIFFERENCE_OBSERVED';
    return{componentId:v.componentId,intervention:v.intervention,matchedCases:baseline.size,meanDelta:delta,benefit,classification};
  });
  return receipt('CP-PRODUCT-012',job,{metric:t.metric,direction:t.direction,comparisons,causalClaim:'NOT_ESTABLISHED_BY_SUPPLIED_RECORDS',warning:'Offline supplied comparisons only. No live intervention, statistical significance, dead-code proof or independent acceptance is established.'});
}
