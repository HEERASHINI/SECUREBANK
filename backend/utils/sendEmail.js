import nodemailer from "nodemailer";

const sendEmail = async ({
  to,
  subject,
  text,
  html
}) => {

  const transporter =
    nodemailer.createTransport({
      service: "gmail",

      auth: {
        user:
          process.env.EMAIL_USER,

        pass:
          process.env.EMAIL_PASSWORD
      }
    });

  await transporter.sendMail({
    from:
      `"SecureBank" <${process.env.EMAIL_USER}>`,

    to,

    subject,

    text,

    html
  });
};

export default sendEmail;