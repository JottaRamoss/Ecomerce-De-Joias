// Servidor simples para Salutiano Joias
// Para rodar: node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject'
};

const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);

    // API Routes
    if (req.method === 'POST' && req.url === '/api/generate-pix') {
        handleGeneratePix(req, res);
        return;
    }

    if (req.method === 'POST' && req.url === '/api/process-card') {
        handleProcessCard(req, res);
        return;
    }

    if (req.method === 'GET' && req.url === '/api/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'online', timestamp: new Date().toISOString() }));
        return;
    }

    // Serve static files
    serveStaticFile(req, res);
});

function serveStaticFile(req, res) {
    let filePath = '.' + req.url;
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = path.extname(filePath);
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // Page not found
                fs.readFile('./404.html', (error, content) => {
                    if (error) {
                        res.writeHead(404);
                        res.end('File not found');
                        return;
                    }
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end(content, 'utf-8');
                });
            } else {
                // Server error
                res.writeHead(500);
                res.end('Server error: ' + error.code);
            }
        } else {
            // Success
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
}

function handleGeneratePix(req, res) {
    let body = '';
    
    req.on('data', chunk => {
        body += chunk.toString();
    });
    
    req.on('end', () => {
        try {
            const data = JSON.parse(body);
            const orderId = data.orderId || 'PED' + Date.now().toString().slice(-8);
            const amount = data.amount || 0;
            
            // Gerar código PIX simulado
            const pixCode = `00020101021226930014br.gov.bcb.pix2571pix.sandbox.mp.com.br/pix/v2/${orderId}5204000053039865406${amount.toFixed(2)}5802BR5901S6009SAO PAULO62140510${orderId}6304`;
            
            const response = {
                success: true,
                qr_code: pixCode,
                copy_paste: pixCode,
                expiration_date: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
                transaction_id: orderId
            };
            
            res.writeHead(200, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(JSON.stringify(response));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid request data' }));
        }
    });
}

function handleProcessCard(req, res) {
    let body = '';
    
    req.on('data', chunk => {
        body += chunk.toString();
    });
    
    req.on('end', () => {
        try {
            const data = JSON.parse(body);
            
            if (!data.cardData || !data.cardData.number || !data.cardData.name || 
                !data.cardData.expiry || !data.cardData.cvv) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Dados do cartão incompletos' }));
                return;
            }
            
            // Simular processamento bem-sucedido
            const response = {
                success: true,
                transaction_id: 'CARD_' + Date.now(),
                authorization_code: Math.random().toString(36).substring(2, 10).toUpperCase(),
                message: 'Pagamento processado com sucesso'
            };
            
            res.writeHead(200, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(JSON.stringify(response));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid request data' }));
        }
    });
}

server.listen(PORT, () => {
    console.log(`🚀 Servidor Salutiano Joias rodando na porta ${PORT}`);
    console.log(`📁 Acesse: http://localhost:${PORT}`);
    console.log(`🔧 API PIX: http://localhost:${PORT}/api/generate-pix`);
    console.log(`❤️  Saúde: http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n👋 Servidor encerrado');
    process.exit(0);
});