import dynamic from "next/dynamic";
import Loading from "../loading";

const Contact_Content = dynamic(
  () => import("@/components/contact-us/Contact_Content"),
  {
    loading: () => <Loading />,
  },
);

const Contact = () => {
  return (
    <div>
      <Contact_Content />
    </div>
  );
};

export default Contact;
