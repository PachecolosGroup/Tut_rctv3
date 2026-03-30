import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact">
      <div className="container">
        <div className="col-1">
          <div className="content">
            <div>
              <h2>Get in touch</h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus
                labore aperiam facilis?
              </p>
            </div>
            <div className="addres">
              <p>742 Colombia Mi Hermano</p>
              <p>Sierras de Cania</p>
            </div>
            <div className="icons">
              <FaPhone style={{ marginRight: "1rem" }} />
              <p>+1 (555) 5-SinCorriente</p>
            </div>
            <div className="icons">
              <FaEnvelope style={{ marginRight: "1rem" }} />
              <p>support@example.com</p>
            </div>
            <div className="careers">
              <p>
                Looking to work with us? <span>View all jobs here</span>
              </p>
            </div>
          </div>
        </div>
        <div className="col-2">
          <form action="">
            <input type="text" placeholder="Dimelo Tekko" />
            <input type="email" placeholder="Dimelo@Tekko.com" />
            <input type="phone" placeholder="555-555-555" />
            <textarea
              name="Message"
              placeholder="Message"
              cols="30"
              rows="10"
              id=""
            ></textarea>
            <div className="checkbox">
              <input type="checkbox" />
              <p>
                By cheking this box, you agree to the
                <span>Privacy Policy</span> and
                <span>Cookie Policy</span>.
              </p>
            </div>
            <button>Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
