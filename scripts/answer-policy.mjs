import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

export const POLICY_FILE='config/answer-policy.json';
export const POLICY_NOTE='vault/configuration/CFG-ANSWER.md';

export async function loadAnswerPolicy(root) {
  const raw=await fs.readFile(path.join(root,POLICY_FILE),'utf8');
  const policy=JSON.parse(raw);
  const integer=(value,min,max,label)=>{
    if(!Number.isInteger(value)||value<min||value>max) throw new Error('Ungültige Antwortkonfiguration: '+label);
  };
  if(policy.version!==1||typeof policy.product!=='string'||!policy.product.trim()) throw new Error('Ungültige Antwortkonfiguration: Version oder Produkt');
  for(const key of ['companyEnvironmentFirst','allowExplicitGeneralQuestions']) if(typeof policy.scope?.[key]!=='boolean') throw new Error('Ungültige Antwortkonfiguration: '+key);
  integer(policy.response?.targetWords,30,500,'targetWords');
  integer(policy.response?.maxInitialSteps,1,10,'maxInitialSteps');
  integer(policy.response?.maxClarifyingQuestions,1,5,'maxClarifyingQuestions');
  integer(policy.retrieval?.maxArticles,1,5,'maxArticles');
  integer(policy.retrieval?.maxCodeFiles,1,5,'maxCodeFiles');
  integer(policy.retrieval?.maxSourceCharacters,256,50000,'maxSourceCharacters');
  await fs.access(path.join(root,POLICY_NOTE));
  return {...policy,file:POLICY_FILE,note:POLICY_NOTE,sha256:crypto.createHash('sha256').update(raw).digest('hex')};
}
