const http = require('http');
const server = http.createServer((req,res) => {
    if(req.url === '/' ){
        res.writeHead(200,{'content-type' : 'text/html'});
    res.write('<html>');
     res.write('<head><title>Node Js</title></head>')
     res.write('<body><h1>Hello from Node Js</h1></body>')
    res.write('</html>');
    res.end();
    }
    else if(req.url === '/about'){
        res.writeHead(200,{'content-type' : 'text/html'});
    res.write('<html>');
     res.write('<head><title>Node Js</title></head>')
     res.write('<body><h1>About page</h1></body>')
    res.write('</html>');
    res.end();
    }
    else if(req.url === '/contact'){
        res.writeHead(200,{'content-type' : 'text/plain'});
    res.write('<html>');
     res.write('<head><title>Node Js</title></head>')
     res.write('<body><h1>About contacts</h1></body>')
    res.write('</html>');
    res.end();
    }
    else{
        res.writeHead(404,{'content-type' : 'text/html'});
        res.end('<h1>Page not found</h1>')
    }
    
})

server.listen(4000,() => {
    console.log("server running at http://localhost:4000");
})