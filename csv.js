const COLS=['card_id','card_name','suit','value','challenge_name','instructions','category','participants','drinking_type','drinking_instructions','duration_type','duration_details','is_carryover','is_secret','can_skip','skip_consequence','target_type','reward','difficulty','venue_restrictions','active'];
const BOOLS=['is_carryover','is_secret','can_skip','active'];
const IDS=[...'HDCS'].flatMap(s=>['A','2','3','4','5','6','7','8','9','10','J','Q','K'].map(v=>v+s));
function parseCSV(t){const rows=[];let r=[],f='',q=false;t=t.replace(/^\uFEFF/,'');
for(let i=0;i<t.length;i++){const c=t[i];
if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
else if(c=='"')q=true;else if(c==','){r.push(f);f=''}
else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;r.push(f);f='';rows.push(r);r=[]}else f+=c}
if(f||r.length){r.push(f);rows.push(r)}return rows.filter(r=>r.some(x=>x.trim()))}
function validateRules(text){const e=[],t=parseCSV(text);if(!t.length)return{errors:['File is empty'],rows:[]};
const h=t[0].map(x=>x.trim().toLowerCase());
['card_id','card_name','challenge_name','instructions','is_carryover','is_secret','can_skip','target_type','duration_type'].forEach(c=>{if(!h.includes(c))e.push('Missing column: '+c)});
if(e.length)return{errors:e,rows:[]};
const seen={},rows=[];
t.slice(1).forEach((r,i)=>{const n=i+2,o={};h.forEach((c,j)=>o[c]=(r[j]??'').trim());
if(!IDS.includes(o.card_id)){e.push(`Row ${n}: invalid card_id "${o.card_id}"`);return}
if(seen[o.card_id])e.push(`Row ${n}: duplicate card_id ${o.card_id} (first on row ${seen[o.card_id]})`);seen[o.card_id]=n;
['challenge_name','instructions'].forEach(c=>{if(!o[c])e.push(`Row ${n} (${o.card_id}): ${c} is empty`)});
BOOLS.forEach(c=>{const v=(o[c]||(c=='active'?'TRUE':'')).toUpperCase();if(v!='TRUE'&&v!='FALSE')e.push(`Row ${n} (${o.card_id}): ${c} must be TRUE or FALSE, got "${o[c]}"`);o[c]=v});
rows.push(o)});
IDS.forEach(id=>{if(!seen[id])e.push('Missing card: '+id)});
return{errors:e,rows}}
function toCSV(rows){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';return [COLS.map(q).join(',')].concat(rows.map(r=>COLS.map(c=>q(r[c])).join(','))).join('\r\n')}
if(typeof module!='undefined')module.exports={parseCSV,validateRules,toCSV,COLS,IDS};
