const net = require('net');

const host = 'mysql.kaxat-api.kinghost.net';
const port = 3306;

const client = net.createConnection({ host, port }, () => {
    console.log('✅ SUCESSO: A porta 3306 da KingHost está aberta para você!');
    process.exit();
});

client.on('error', (err) => {
    console.error('❌ ERRO DE CONEXÃO:', err.message);
    console.log('\nProvavelmente você precisa liberar o IP do Codespaces no painel da KingHost.');
    process.exit();
});

// Define um tempo limite de 5 segundos
setTimeout(() => {
    console.log('⏱️ TIMEOUT: O servidor não respondeu. O firewall deve estar bloqueando.');
    process.exit();
}, 5000);