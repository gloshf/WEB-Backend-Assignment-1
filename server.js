const http = require('http');
const fs = require('fs');
const path = require('path')


const server = http.createServer((req, res) => {
    console.log(`<<<${new Date().toLocaleTimeString()}>>> Requested for ${req.url}`);

    let filePath;
    let contentType;

    if (req.url === '/' || req.url === '/index.html') {
        filePath = path.join(__dirname, 'views', 'index.html');
        contentType = 'text/html';
    }
    else if (req.url.endsWith('.html')) {
        filePath = path.join(__dirname, 'views', path.basename(req.url));
        contentType = 'text/html';
    }
    else if (req.url.endsWith('.css')) {
        filePath = path.join(__dirname, 'public', 'css', path.basename(req.url));
        contentType = 'text/css';
    }
    else if (req.url.endsWith('.js')) {
        filePath = path.join(__dirname, 'public', 'js', path.basename(req.url));
        contentType = 'text/javascript';
    }
    else if (req.url.endsWith('.jpg') || req.url.endsWith('.png')) {
        filePath = path.join(__dirname, 'public', 'images', path.basename(req.url));
        contentType = req.url.endsWith('.png') ? 'image/png' : 'image/jpeg';
    }
    else if (req.url.endsWith('.mp4')) {
        filePath = path.join(__dirname, 'public', 'videos', path.basename(req.url));
        contentType = 'video/mp4';
    }

    if (filePath && fs.existsSync(filePath)) {
        res.statusCode = 200;
        res.setHeader('Content-Type', contentType);
        res.end(fs.readFileSync(filePath));
    }
    else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html');
        res.end('404 - Page not found');
    }
});
const port = 3000;
server.listen(port, ()=>
console.log(`Server listens for port ${port}`)
);