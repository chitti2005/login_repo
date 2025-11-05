const cron = require('node-cron');
const nodemailer = require('nodemailer');

// Your app password (never expose real one in public!)
const password = process.env.password

// Function to send email
async function sendMail() {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'chetan.is23@sahyadri.edu.in',
        pass: password
      }
    });

    const mailOptions = {
      from: '"Skill Lab Team" <chetan.is23@sahyadri.edu.in>',
      to: 'chetanbaliga20@gmail.com',
      subject: 'Your report is ready',
      text: 'Hello, this is a test mail from Node.js using Nodemailer!'
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.response);
  } catch (error) {
    console.error('❌ Error sending email:', error);
  }
}

// Schedule the cron job
// Runs every 10 seconds (for testing)
// Format: second minute hour day month day-of-week
cron.schedule('*/10 * * * * *', () => {
  console.log('⏰ Running every 10 seconds...');
  sendMail();
});

// Example of another schedule (every 5 minutes):
// cron.schedule('0 */5 * * * *', () => {
//   console.log('⏰ Running every 5 minutes...');
//   sendMail();
// });
