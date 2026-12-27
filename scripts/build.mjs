let vite;
try{vite=await import('vite')}catch(e){if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;console.log('Vite not installed; using static ES module production build.');}
if(vite)await vite.build();else await import('./portable-build.mjs');
