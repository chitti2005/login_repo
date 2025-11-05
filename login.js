const express = require('express');
const EventEmitter = require('events');
const nodemailer = require('nodemailer');

const app = express();
app.use(express.json());

// Create an instance of EventEmitter
const eventEmitter = new EventEmitter();

// Gmail App Password (no spaces!)
const password = "nzqyaohhkhhhyeig";

async function sendEmail(title, content) {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: "chetan.is23@sahyadri.edu.in",
        pass: password
      }
    });

    const mailOptions = {
      from: '"Skill Lab" <chetan.is23@sahyadri.edu.in>',
      to: 'chetanbaliga20@gmail.com',
      subject: title,
      text: content,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.response);
  } catch (err) {
    console.error('❌ Error sending email:', err);
  }
}

// Event listeners
eventEmitter.on('login success', () => {
  console.log('✅ Someone logged in!');
  sendEmail('Login Alert', 'Someone just logged into your account. Is it you?');
});

eventEmitter.on('login failed', () => {
  console.log('⚠️ Someone tried to login but failed.');
});

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'chetan.is23@sahyadri.edu.in' && password === 'pass123') {
    eventEmitter.emit('login success');
    res.status(200).send('Login successful!');
  } else {
    eventEmitter.emit('login failed');
    res.status(401).send('Invalid credentials!');
  }
});

// Start the server
app.listen(4003, () => {
  console.log('🚀 Server started on port 4003');
});
