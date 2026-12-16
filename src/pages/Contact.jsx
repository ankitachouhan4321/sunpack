import { React, useState } from 'react'
import Breadcrumb from '../component/Breadcrumb';
import Map from '../component/Map';



const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || "info.viraladsmedia@gmail.com";
const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || "+91-9311662622";
const CONTACT_PHONE2 = import.meta.env.VITE_CONTACT_PHONE || "+91-9911200063";
const CONTACT_ADDRESS = import.meta.env.VITE_CONTACT_ADDRESS || "94, Matiala Indl. Area, near Aggarwal Dhaba, New Delhi, Delhi 110059";

const initialForm = {
  name: "",
  location: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};


const Contact = () => {

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || formData.website.trim()) return;

    if (!CONTACT_EMAIL) {
      setStatus({
        type: "danger",
        message: "Contact form is not configured yet.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    const data = new FormData();

    data.append(
      "_subject",
      "Sunpack Industries - New Website Enquiry"
    );

    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("_honey", formData.website);

    data.append("Name", formData.name.trim());

    data.append("Location", formData.location.trim());

    data.append("email", formData.email.trim());
    data.append("Phone", formData.phone.trim());
    data.append("Message", formData.message.trim());

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: "POST",
          body: data,
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (
        !response.ok ||
        (result.success !== "true" &&
          result.success !== true)
      ) {
        throw new Error(
          result.message || "Form submission failed."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you for contacting Sunpack Industries. Our team will review your enquiry and get in touch with you shortly.",
      });

      setFormData(initialForm);
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "danger",
        message:
          "Unable to submit your enquiry. Please try again or contact us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>
      <Breadcrumb title="Contact Us"/>


      {/* Contact Section */}
      <section className="sp-contact-section">
        <div className="container">
          <div className="row g-4 g-lg-5">

            {/* LEFT SIDE - CONTACT INFORMATION */}

            <div className="col-lg-4">
              <div className="sp-contact-info">

                <div className="section-heading">
                  <h2 className="heading">
                    Contact Us
                  </h2>
                </div>

                <p className="sp-contact-description">
                  Connect with Sunpack Industries for
                  reliable packaging solutions and
                  product enquiries.
                </p>

                {/* Phone */}

                <div className="sp-contact-detail">
                  <div className="sp-contact-icon">
                    <i className="fa-solid fa-phone"
                      aria-hidden="true"></i>
                  </div>

                  <div>
                    <h5>Call Us</h5>

                    <p>
                      {CONTACT_PHONE ? (
                        <a href={`tel:${CONTACT_PHONE}`}>
                          {CONTACT_PHONE}
                        </a>
                      ) : (
                        "Add phone number"
                      )}
<br/>
                      {CONTACT_PHONE2 ? (
                        <a href={`tel:${CONTACT_PHONE2}`}>
                          {CONTACT_PHONE2}
                        </a>
                      ) : (
                        "Add phone number"
                      )}
                    </p>

                    {/* <p>Contact us for product enquiries.</p> */}
                  </div>
                </div>

                {/* Email */}

                <div className="sp-contact-detail">
                  <div className="sp-contact-icon">
                    <i className="fa-solid fa-envelope"
                      aria-hidden="true"></i>
                  </div>

                  <div>
                    <h5>Email Address</h5>

                    <p>
                      {CONTACT_EMAIL ? (
                        <a href={`mailto:${CONTACT_EMAIL}`}>
                          {CONTACT_EMAIL}
                        </a>
                      ) : (
                        "Add email address"
                      )}
                    </p>
                  </div>
                </div>

                {/* Address */}

                <div className="sp-contact-detail">
                  <div className="sp-contact-icon">
                    <i className="fa-solid fa-location-dot"
                      aria-hidden="true"></i>
                  </div>

                  <div>
                    <h5>Our Office</h5>

                    <p>
                      {CONTACT_ADDRESS ||
                        "Add Sunpack Industries office address"}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT SIDE - CONTACT FORM */}

            <div className="col-lg-8">
              <div className="sp-contact-form-wrapper">

                <div className="section-heading">
                  <h2 className="heading">
                    Send Us Your Enquiry
                  </h2>
                </div>

                <p className="sp-contact-description">
                  Have a packaging requirement? Fill out
                  the form below and our team will assist
                  you with suitable packaging solutions.
                </p>

                <form onSubmit={handleSubmit}>

                  {/* Honeypot Spam Protection */}

                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="row g-4">

                    {/* Name */}

                    <div className="col-md-6">
                      <input
                        type="text"
                        name="name"
                        className="sp-contact-input"
                        placeholder="Your Name *"
                        aria-label="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={100}
                        autoComplete="name"
                        required
                      />
                    </div>

                    {/* Company */}

                    <div className="col-md-6">
                      <input
                        type="text"
                        name="location"
                        className="sp-contact-input"
                        placeholder="City / Location *"
                        value={formData.location}
                        onChange={handleChange}
                        autoComplete="address-level2"
                        required
                      />
                    </div>

                    {/* Email */}

                    <div className="col-md-6">
                      <input
                        type="email"
                        name="email"
                        className="sp-contact-input"
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                      />
                    </div>

                    {/* Phone */}

                    <div className="col-md-6">
                      <input
                        type="tel"
                        name="phone"
                        className="sp-contact-input"
                        placeholder="Phone Number *"
                        aria-label="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        minLength={7}
                        maxLength={20}
                        autoComplete="tel"
                        required
                      />
                    </div>

                    {/* Message */}

                    <div className="col-12">
                      <textarea
                        name="message"
                        className="sp-contact-textarea"
                        placeholder="Tell us about your packaging requirements *"
                        aria-label="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={7}
                        maxLength={3000}
                        required
                      ></textarea>
                    </div>

                    {/* Form Status */}

                    {status.message && (
                      <div className="col-12">
                        <div
                          className={`alert alert-${status.type} mb-0`}
                          role="alert"
                        >
                          {status.message}
                        </div>
                      </div>
                    )}

                    {/* Submit Button - Existing Sunpack Class */}

                    <div className="col-12">
                      <button
                        type="submit"
                        className="main-btn dark"
                        disabled={isSubmitting}
                      >
                        {isSubmitting
                          ? "Sending..."
                          : "Send a Message"}

                        <i className="fa-solid fa-arrow-right ms-2"
                          aria-hidden="true"></i>
                      </button>
                    </div>

                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Map />

    </>
  )
}

export default Contact
