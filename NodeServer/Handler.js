
const {SumRequestHandler}= require('./Sum');

const requestHandler = (req , res) => {
  console.log(req.url , req.method);
  if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Practice set</title></head>');
    res.write('<body><h1>Welcome to CALCULATOR</h1><a href="/calculate">Go to Calculator</a></body>');
    return res.end();
  } else if ( req.url.toLowerCase() === '/calculate'){
   res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Practice set</title></head>');
    res.write('<body><h1>Here is the Calculator</h1><form action="/sum" method="post"><input type="number" name="first" placeholder="Enter first number"><input type="number" name="second" placeholder="Enter second number"><button type="submit">Calculate Sum </button></form></body>');
    return res.end();
  } else if( req.url.toLowerCase() === '/sum' && req.method === 'POST'){
     return SumRequestHandler(req , res);
    
  }
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Practice set</title></head>');
    res.write('<body><h1>404 - Page Not Found</h1><a href="/calculate">Go to Home</a></body>');

    return res.end();
  
};

exports.requestHandler = requestHandler;