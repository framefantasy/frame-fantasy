import { CATEGORIES } from "../../utils/constants/home";
import { CONTACT_FORM_ENABLED } from "../../utils/contact";
import { Contact } from "../shared";
import { Hero, Category, About } from "./";

export const Home = () => {
  return (
    <>
      <Hero />

      <About />

      {CATEGORIES.map((category) => (
        <Category key={category.slug} {...category} />
      ))}

      {CONTACT_FORM_ENABLED && <Contact />}
    </>
  );
};

export default Home;
