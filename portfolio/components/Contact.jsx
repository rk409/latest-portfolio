import React from "react";

const ContactForm = () => {
  return (
    <div
      id="contact"
      className="flex  flex-col gap-4 justify-center items-center min-h-screen border-[#545252]  "
    >
      <p className="text-white text-lg uppercase ">Get in touch with me</p>
      <h1
        className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent animate-gradient-move mb-6"
        style={{
          backgroundSize: "200% 200%",
          animation: "gradientMove 3s ease-in-out infinite",
        }}
      >
        Contact Me
      </h1>
      <style>
        {`
          @keyframes gradientMove {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
          .animate-gradient-move {
            background-size: 200% 200%;
            animation: gradientMove 3s ease-in-out infinite;
          }
        `}
      </style>
      <div
        className="border-2
       p-10 rounded-xl shadow-lg w-full max-w-3/5"
      >
        <div className="flex space-x-4 mb-4">
          <input
            type="email"
            placeholder="rahul0306@gmail.com"
            className="w-1/2 p-2  text-white border-2 rounded-xl "
            readOnly
          />
          <button className="w-1/2 p-2  text-white  border-2 rounded-xl">
            WhatsApp
          </button>
        </div>
        <p className="text-gray-400 text-center mb-4">Or send a message</p>
        <form>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-2 mb-4  text-white rounded-xl border-2 "
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-2 mb-4  text-white rounded-xl border-2 h-32 "
          ></textarea>
          <button
            type="submit"
            className="w-full p-2  text-white rounded border-2"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
