import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <div className="container footer">
      <div className="footer-top">
        <div className="footer-info">
          <ul>
            <p className="heading">Company</p>
            <li>
              <a href="">about us</a>
            </li>
            <li>
              <a href="">blog</a>
            </li>
            <li>
              <a href="">returns</a>
            </li>
            <li>
              <a href="">order status</a>
            </li>
          </ul>

          <ul>
            <p className="heading">Info</p>
            <li>
              <a href="">How it works?</a>
            </li>
            <li>
              <a href="">our promises</a>
            </li>
            <li>
              <a href="">FAQ</a>
            </li>
          </ul>

          <ul>
            <p className="heading">Contact us</p>
            <li>
              <p className="contact-p">
                <i class="fa-solid fa-location-dot"></i> 123 Main Street,
                Anytown,USA
              </p>
            </li>
            <li>
              <p className="contact-p">
                <i class="fa-solid fa-phone"></i>+1 (555) 123-4567
              </p>
            </li>
            <li>
              <a href="">
                <i class="fa-regular fa-envelope"></i>TechHeimSupport@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <p>Sign up for News and updates</p>
          <form>
            <i class="fa-regular fa-user"></i>
            <input type="text" placeholder="E-mail Address" />
            <i class="fa-solid fa-chevron-right"></i>
          </form>

          <div className="social">
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-twitter"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-youtube"></i>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          <i class="fa-solid fa-c"></i>2023 Tech Heim.{" "}
        </p>

        <ul>
          <li>
            <a href="">cookie settings</a>
          </li>
          <li>
            <a href="">Privacy Policy</a>
          </li>
          <li>
            <a href="">Terms and Conditions </a>
          </li>
          <li>
            <a href="">Imprint </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
