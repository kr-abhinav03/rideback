module.exports = function chatHandler(io){
  io.on('connection',(socket)=>{
    socket.on('join_ride',({rideId,name})=>{ if(rideId){ socket.join('ride:'+rideId); socket.data.name=name||'Guest'; }});
    socket.on('chat_message',({rideId,text})=>{ if(rideId&&text) io.to('ride:'+rideId).emit('chat_message',{name:socket.data.name||'Guest',text:text.slice(0,500),time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}); });
    socket.on('location_update',({rideId,lat,lng})=>{ if(rideId&&typeof lat==='number'&&typeof lng==='number') io.to('ride:'+rideId).emit('location_update',{lat,lng,at:Date.now()}); });
    socket.on('trip_status',({rideId,status})=>{ if(rideId) io.to('ride:'+rideId).emit('trip_status',{status}); });
    socket.on('sos_alert',({rideId,name,route})=>{ if(rideId) io.to('ride:'+rideId).emit('sos_alert',{name:name||'A rider',route:route||''}); });
  });
};
