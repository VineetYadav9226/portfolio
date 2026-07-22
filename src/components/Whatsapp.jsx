import { FaWhatsapp } from "react-icons/fa";

function Whatsapp() {
  return (
    <a
      href="https://wa.me/918756059681"
      target="_blank"
      rel="noreferrer"
      className="whatsapp"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={35} />
    </a>
  );
}

export default Whatsapp;