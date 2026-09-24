const http = require('http');

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.end('home page');

    } else if (req.url === '/about') {
        res.end('about page');

    } else if (req.url === '/student') {
        res.end('student page');

    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 page not found</h1>');
    }

}); 

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Open that URL in your browser to use the activity page');
});