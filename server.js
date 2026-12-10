const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) =>{
    console.log(`<<<${new Date().toLocaleTimeString()}>>> Requested for ${req.url}`);

    let filePath;
    let contentType;


    if (req.url === '/' || req.url === '/index.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'index.html');
    }

    else if (req.url === '/gallery.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'gallery.html');
    }
    else if (req.url === '/login.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'login.html');
    }
    else if (req.url === '/movies.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'movies.html');
    }
    else if (req.url === '/ratings.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'ratings.html');
    }
    else if (req.url === '/register.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'register.html');
    }
    else if (req.url === '/reviews.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'reviews.html');
    }
    else if (req.url === '/trailers.html') {
        contentType = 'text/html';
        filePath = path.join(__dirname, 'views', 'trailers.html');
    }
    else if (req.url === '/css/style.css') {
        contentType = 'text/css';
        filePath = path.join(__dirname, 'public', 'css', 'style.css');
    }
    else if (req.url === '/css/final-features.css') {
        contentType = 'text/css';
        filePath = path.join(__dirname, 'public', 'css', 'final-features.css');
    }
    else if (req.url === '/js/api.js') {
        contentType = 'text/javascript';
        filePath = path.join(__dirname, 'public', 'js', 'api.js');
    }
    else if (req.url === '/js/auth.js') {
        contentType = 'text/javascript';
        filePath = path.join(__dirname, 'public', 'js', 'auth.js');
    }
    else if (req.url === '/js/faq.js') {
        contentType = 'text/javascript';
        filePath = path.join(__dirname, 'public', 'js', 'faq.js');
    }
    else if (req.url === '/js/script.js') {
        contentType = 'text/javascript';
        filePath = path.join(__dirname, 'public', 'js', 'script.js');
    }
    else if (req.url === '/js/theme.js') {
        contentType = 'text/javascript';
        filePath = path.join(__dirname, 'public', 'js', 'theme.js');
    }
    else if (req.url === '/images/7q.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', '7q.jpg');
    }
    else if (req.url === '/images/endgame.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'endgame.jpg');
    }
    else if (req.url === '/images/lalaland.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'lalaland.jpg');
    }
    else if (req.url === '/images/LORDOFRINGS.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'LORDOFRINGS.jpg');
    }
    else if (req.url === '/images/lovely-runner.jpeg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'lovely-runner.jpeg');
    }
    else if (req.url === '/images/PARASITE.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'PARASITE.jpg');
    }
    else if (req.url === '/images/PROJECTHAILMARY.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'PROJECTHAILMARY.jpg');
    }
    else if (req.url === '/images/RESIDENTEVIL.jpg') {
        contentType = 'image/jpeg';
        filePath = path.join(__dirname, 'public', 'images', 'RESIDENTEVIL.jpg');
    }
    else if (req.url === '/images/site_icon_transparent.png') {
        contentType = 'image/png';
        filePath = path.join(__dirname, 'public', 'images', 'site_icon_transparent.png');
    }
    else if (req.url === '/videos/7q.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', '7q.mp4');
    }
    else if (req.url === '/videos/endgame.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'endgame.mp4');
    }
    else if (req.url === '/videos/lalaland.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'lalaland.mp4');
    }
    else if (req.url === '/videos/lord-of-the-rings.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'lord-of-the-rings.mp4');
    }
    else if (req.url === '/videos/lovely-runner.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'lovely-runner.mp4');
    }
    else if (req.url === '/videos/parasite.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'parasite.mp4');
    }
    else if (req.url === '/videos/project-hail-mary.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'project-hail-mary.mp4');
    }
    else if (req.url === '/videos/resident-evil.mp4') {
        contentType = 'video/mp4';
        filePath = path.join(__dirname, 'public', 'videos', 'resident-evil.mp4');
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        return res.end('404 - Page not found');
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            console.log(err)
            res.writeHead(500, { 'Content-Type': 'text/html' });
            return res.end('500 - Server error');
        }

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});


    

const PORT = 3000;
server.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})