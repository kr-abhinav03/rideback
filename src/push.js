let webpush=null; try{ webpush=require('web-push'); }catch(e){ console.log('web-push not installed - push disabled'); }
const {load,save}=require('./db');
function ensureKeys(){ const db=load(); if(!db.settings.vapidPublic&&webpush){ const k=webpush.generateVAPIDKeys(); db.settings.vapidPublic=k.publicKey; db.settings.vapidPrivate=k.privateKey; save(db); } return db.settings; }
function publicKey(){ const s=ensureKeys(); return s.vapidPublic||null; }
async function sendTo(userIds,title,body,url){ if(!webpush) return; const db=load(); const s=db.settings; if(!s.vapidPublic) return; webpush.setVapidDetails('mailto:ridebackofficial@gmail.com',s.vapidPublic,s.vapidPrivate);
 let subs=db.pushsubs; if(Array.isArray(userIds)) subs=subs.filter(x=>userIds.includes(x.userId));
 const payload=JSON.stringify({title,body,url:url||'/'});
 await Promise.all(subs.map(async sub=>{ try{ await webpush.sendNotification(sub.subscription,payload); }catch(e){ if(e.statusCode===404||e.statusCode===410){ const d2=load(); d2.pushsubs=d2.pushsubs.filter(x=>x.subscription.endpoint!==sub.subscription.endpoint); save(d2); } } }));
}
module.exports={publicKey,sendTo};
