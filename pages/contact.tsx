import type { GetStaticProps, NextPage } from "next";
import { Contact } from "../components/shared";
import { CONTACT_FORM_ENABLED } from "../utils/contact";

const ContactPage: NextPage = () => {
  return (
    <>
      <Contact />
    </>
  );
};

export default ContactPage;

export const getStaticProps: GetStaticProps = () =>
  CONTACT_FORM_ENABLED ? { props: {} } : { notFound: true };
