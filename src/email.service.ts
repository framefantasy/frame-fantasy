import { createTransport, Transporter } from "nodemailer";
import ejs from "ejs";
import Axios from "axios";
import { CONTACT_EMAIL } from "../utils/contact";

class MailTransporter {
  private static transporter: Transporter | null = null;
  private constructor() {}
  private static initTransporter = async () => {
    MailTransporter.transporter = createTransport({
      host: "smtppro.zoho.in",
      port: 465,
      secure: true,
      auth: {
        user: process.env.ZOHO_SMTP_USER,
        pass: process.env.ZOHO_SMTP_PASS,
      },
    });
    try {
      await MailTransporter.transporter.verify();
      console.log("Connected to Mailing Server!");
    } catch (err) {
      console.error("Mail Transporter Init failed!");
      console.error(err);
    }
  };
  public static getTransporter = async () => {
    if (!MailTransporter.transporter) {
      await MailTransporter.initTransporter();
    }
    return MailTransporter.transporter;
  };
}

export const sendEmail = async ({
  name,
  email,
  phone,
  question,
}: {
  name: string;
  email: string;
  phone: string | undefined;
  question: string;
}) => {
  const sender = process.env.ZOHO_SMTP_USER?.trim();
  const userTemplateUrl = process.env.GIST_USER_EMAIL;
  const webmasterTemplateUrl = process.env.GIST_WEBMASTER_EMAIL;
  if (!sender || !process.env.ZOHO_SMTP_PASS || !userTemplateUrl || !webmasterTemplateUrl) {
    throw new Error("Contact mail configuration is incomplete.");
  }

  const inbox = CONTACT_EMAIL || sender;
  const from = { name: "Frame Fantasy", address: sender };
  const variables = { name, email, phone: phone ?? "", question };
  const [userHtml, webmasterHtml] = await Promise.all(
    [userTemplateUrl, webmasterTemplateUrl].map(async (url) => {
      const { data } = await Axios.get<string>(url);
      return ejs.render(data, variables);
    })
  );

  const transporter = await MailTransporter.getTransporter();
  await transporter?.sendMail({
    from,
    to: email,
    replyTo: inbox,
    subject: "Thank you for submitting your query!",
    text: "Thank you for submitting your query!",
    html: userHtml,
  });
  await transporter?.sendMail({
    from,
    to: inbox,
    replyTo: email,
    subject: `[Frame Fantasy enquiry] ${email}`,
    text: "Thank you for submitting your query!",
    html: webmasterHtml,
  });
};
