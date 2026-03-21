const express = require('express');
const bodyParser = require('body-parser');

const app = express();

// Parse form data (IMPORTANT: keep this before routes)
app.use(bodyParser.urlencoded({ extended: true }));

// Middleware 1
app.use((req, res, next) => {
  console.log("Middleware 1");
  next();
});

// Middleware 2
app.use((req, res, next) => {
  console.log("Middleware 2:", req.url, req.method);
  next();
});

// Home Route
app.get("/", (req, res) => {
  console.log("Handling / route");
  res.send("<h1>Welcome to Node Server</h1>");
});

// Contact Form Page
app.get("/contact-us", (req, res) => {
  console.log("Handling GET /contact-us");

  res.send(`
    <h1>Please contact us at contact@company.com</h1>
    <form action="/contact-us" method="post">
      <input type="text" name="name" placeholder="Your Name" required>
      <input type="email" name="email" placeholder="Your Email" required>
      <input type="submit" value="Submit">
    </form>
  `);
});

// Handle Form Submission
app.post("/contact-us", (req, res) => {
  console.log("Handling POST /contact-us:", req.body);
  res.send("<h1>Thank you for contacting us!</h1>");
});

const PORT = 3002;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});