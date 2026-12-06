import transporter from "./transporter.js";
async function sendEmailForVerification({ user, url, token }) {
  await transporter.sendMail({
    from: `"Your App" <${process.env.SMTP_USER}>`,
    to: user.email,
    subject: "Verify your email address",
    html: `
          <p>Hi ${user.name || "there"},</p>
          <p>Click the link below to verify your email address:</p>
          <a href="${url}">Verify Email</a>
        `,
  });
}
export default sendEmailForVerification;
