import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "your_service_id",    // 🔹 Service ID
        "your_template_id",   // 🔹 Template ID
        form.current,
        "your_public_key"     // 🔹 Public Key
      )
      .then(
        (result) => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send. Try again!");
        }
      );
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Image Section */}
      <div className="w-full md:w-1/2 bg-black flex items-center justify-center">
        <img
          src={'/iam.jpg'}
          alt="Contact"
          className="object-cover h-full mt-10 w-full md:w-[80%]"
        />
      </div>

      {/* Right Form Section */}
      <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8 mt-10">
        <form ref={form} onSubmit={sendEmail} className="w-full max-w-md bg-gray-50">
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full mb-4 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full mb-4 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full mb-4 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            required
            className="w-full mb-6 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold shadow-lg transition"
          >
            SEND MESSAGE
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
