// Read-only release checks. No rooms, contacts or email are created.
const targets={dev:{site:'https://blaise-gaming-git-develop-banterbox-mvp-bhvyeahhs-projects.vercel.app',worker:'https://banterbox-realtime-dev.banterbox.workers.dev'},production:{site:'https://banterbox.vercel.app',worker:'https://banterbox-realtime.banterbox.workers.dev'}};
const target=targets[process.argv[2]];
if(!target){console.error('Usage: node scripts/release-smoke.mjs dev|production');process.exit(2);}
let failed=0;
async function check(name,fn){try{await fn();console.log(`PASS ${name}`);}catch(e){failed++;console.error(`FAIL ${name}: ${e.message}`);}}
function expect(ok,message){if(!ok)throw Error(message);}
const get=(url,options={})=>fetch(url,{...options,redirect:'manual',signal:AbortSignal.timeout(12000)});
await check('Worker health',async()=>{const r=await get(target.worker+'/health');expect(r.ok&& (await r.json()).ok===true,`HTTP ${r.status}`);});
const options=origin=>({method:'OPTIONS',headers:{Origin:origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'}});
await check('Expected frontend CORS',async()=>{const r=await get(target.worker+'/rooms',options(target.site));expect(r.status===204&&r.headers.get('access-control-allow-origin')===target.site,`HTTP ${r.status}, origin mismatch`);});
await check('Unexpected origin rejected',async()=>{const r=await get(target.worker+'/rooms',options('https://example.invalid'));expect(r.status===403&&!r.headers.has('access-control-allow-origin'),`HTTP ${r.status}`);});
for(const p of ['/','/play','/privacy','/terms','/feedback'])await check(`Website ${p}`,async()=>{const r=await get(target.site+p);expect(r.ok,`HTTP ${r.status}; preview protection can block this check`);expect((r.headers.get('content-type')||'').includes('text/html'),'Expected HTML');});
console.log('Liveness and CORS only; complete real two-device games separately.');
process.exitCode=failed?1:0;
