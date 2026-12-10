// Shared WhatsApp client setup — used by all scripts across unforwarder + memento
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

function createClient() {
    // In ../../lib/client.js
    const client = new Client({
        authStrategy: new LocalAuth({ dataPath: './.wwebjs_auth' }),
        puppeteer: {
            headless: true,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-extensions',
               '--disable-dev-shm-usage',
               '--disable-accelerated-2d-canvas',
               '--no-first-run',
               '--no-zygote',
               '--single-process', // Can help stability on some Macs
               '--disable-gpu'
        ],
    },
       // Force a stable version to prevent the "context destroyed" during auto-updates
       webVersionCache: {
           type: 'remote',
           remotePath: 'https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html',
    },
});

//  const client = new Client({
//    authStrategy: new LocalAuth({ dataPath: './.wwebjs_auth' }),
//    puppeteer: {
//      headless: true,
//      args: ['--no-sandbox', '--disable-setuid-sandbox'],
 //   },
//  });

  client.on('qr', (qr) => {
    console.log('\nScan QR code in WhatsApp → Linked Devices → Link a Device:\n');
    qrcode.generate(qr, { small: true });
  });

  client.on('loading_screen', (pct, msg) => {
    process.stdout.write(`\rLoading: ${pct}% — ${msg}   `);
  });

  client.on('authenticated', () => console.log('\nAuthenticated.'));
  client.on('auth_failure',  (e) => { console.error('Auth failed:', e); process.exit(1); });

  return client;
}

module.exports = { createClient };
