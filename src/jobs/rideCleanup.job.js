const {load,save}=require('../db');
function cleanup(){ try{ const db=load(); const now=Date.now(); const before=db.rides.length; db.rides=db.rides.filter(r=>{ const dep=new Date(r.date+'T'+(r.time||'00:00')+'+05:30').getTime(); return dep+12*60*60*1000>now; }); if(db.rides.length!==before){ save(db); console.log(`🧹 Cleanup: ${before-db.rides.length} purani (departure ho chuki) rides hatayi`); } }catch(e){ console.error('Cleanup error',e.message); } }
function startCleanupJobs(){ cleanup(); setInterval(cleanup, 30*60*1000); }
module.exports={startCleanupJobs,cleanup};
