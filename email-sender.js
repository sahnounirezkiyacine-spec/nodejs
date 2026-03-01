const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "",
        pass: "",
    },
});

const mailOptions = {
    from: "",
    to: "",
    subject: "Test Node.js",
    text: "Hello depuis Node.js 👋",
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log(error);
    } else {
        console.log("Email envoyé :", info.response);
    }
});