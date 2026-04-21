import transporter from "../config/mail.config.js";

export const sendEMAil = (to, subject, content) => {
    transporter.sendMail(
        {
            to,
            subject,
            text: content,
            // html: content
        },
        (err, info) => {
            console.log(err)
            
            if (err) {
                throw new Error(`sending mail invalid`);
            }
            console.log(info);
        },
    );
};
