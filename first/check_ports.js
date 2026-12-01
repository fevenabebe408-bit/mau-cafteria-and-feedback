const net = require('net');
const ports = [3000,3001,3002,3003];
let remaining = ports.length;
ports.forEach(p => {
  const s = new net.Socket();
  s.setTimeout(1000);
  s.on('error', () => { console.log(p + ' closed'); done(); });
  s.on('timeout', () => { console.log(p + ' closed'); s.destroy(); done(); });
  s.connect(p, '127.0.0.1', () => { console.log(p + ' open'); s.destroy(); done(); });
});
function done(){ if(--remaining === 0) process.exit(0); }
