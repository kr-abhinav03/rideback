const {load,save}=require('../db');
function cleanup(){ try{ const db=load(); const today=new Date().toISOString().slice(0,10); const before=db.rides.length; db.rides=db.rides.filter(r=>r.date>=today); if(db.rides.length!==before){ save(db); console.log(`🧹 Cleanup: ${before-db.rides.length} purani rides hatayi`);} }catch(e){ console.error('Cleanup error',e.message);} }
function startCleanupJobs(){ cleanup(); setInterval(cleanup, 60*60*1000); }
module.exports={startCleanupJobs,cleanup};
