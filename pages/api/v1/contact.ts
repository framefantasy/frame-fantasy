import type { NextApiRequest, NextApiResponse } from "next";
import { contactRequest, validateRequest } from "../../../src/email.schema";
import { sendEmail } from "../../../src/email.service";
import { CONTACT_FORM_ENABLED } from "../../../utils/contact";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (!CONTACT_FORM_ENABLED) {
    res.status(404).json({ success: false, message: "Not found" });
    return;
  }

  try {
    if (req.method !== "POST")
      throw {
        statusCode: 405,
        message: "Method not allowed!",
      };
    await validateRequest(req, res);
    const { email, name, phone, question } = req.body as contactRequest;
    try {
      await Promise.all([sendEmail({ name, email, phone, question })]);
      console.log("Email sent to:", email);
    } catch (err) {
      console.error("ERROR: Sending email to", email);
      console.error(err);
      throw {
        statusCode: 500,
        message: "Error in sending email, please try again!",
      };
    }
    res.status(200).json({
      success: true,
      message: "Thank you for your query! We'll get back to you soon!",
    });
  } catch (err: any) {
    if (err?.statusCode) {
      res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    } else {
      console.error("ERROR: Unhandled Error Occurred!");
      console.error(err);
      res.status(500).json({
        success: false,
        message: "Internal Server Error!",
      });
    }
  }
};

export default handler;
