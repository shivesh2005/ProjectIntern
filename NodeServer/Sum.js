const SumRequestHandler = (req, res) => {
  console.log('In sum request Handler', req.url);

  const body = [];

  req.on('data', chunk => {
    body.push(chunk);
  });

  req.on('end', () => {
    const bodystr = Buffer.concat(body).toString();
    const params = new URLSearchParams(bodystr);
    const bodyobj = Object.fromEntries(params.entries());

    const result = Number(bodyobj.first) + Number(bodyobj.second);

    console.log("Result:", result); // ✅ terminal output

    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Practice set</title></head>');
    res.write(`<body><h1>Result of ${bodyobj.first} + ${bodyobj.second} is ${result}</h1><a href="/calculate">Go to Home</a></body>`);
    res.end();
  });
}

exports.SumRequestHandler = SumRequestHandler;