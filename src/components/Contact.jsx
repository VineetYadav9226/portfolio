import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

function Contact() {

  const form = useRef();

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs
      emailjs.sendForm(
  "service_ol6wnw4",
  "template_s49zxao",
  form.current,
  "upJvYgr_6kib7mQh8"
)
     .then(
  (result) => {
    console.log(result);
    toast.success("Message Sent Successfully!");
    form.current.reset();
  },
  (error) => {
    console.log(error);
   toast.error(error.text);
  }
);
  };

  return (
    <section id="contact">

      <h2>Contact Me</h2>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="contact-box"
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;