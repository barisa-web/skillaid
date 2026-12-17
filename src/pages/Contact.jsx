import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(function (previousData) {
      return {
        ...previousData,
        [name]: value,
      };
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <section className="container-main section-padding">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="section-title text-3xl">Contact Us</h1>

        <p className="section-description">
          Have a question, suggestion or feedback? Use the form below to
          share it with us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-5">
          <div className="bg-[#102b46] text-white rounded-xl p-7">
            <Mail className="mb-5 text-teal-300" size={30} />

            <h2 className="text-xl font-bold mb-3">
              Get in Touch
            </h2>

            <p className="text-slate-300 leading-7">
              We welcome your feedback and suggestions about the SkillAid
              platform.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <MessageSquare className="text-teal-700 mb-4" size={28} />

            <h3 className="font-bold text-[#102b46] mb-2">
              Your Feedback Matters
            </h3>

            <p className="text-slate-600 text-sm leading-6">
              Your ideas can help us improve the learning experience.
            </p>
          </div>
        </div>

        <div className="md:col-span-2 bg-white border border-slate-200 rounded-xl p-6 md:p-9">
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-6">
              Your form has passed validation. This demo does not send or
              store messages because it has no backend.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Enter message subject"
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-teal-600 resize-y"
              />
            </div>

            <button type="submit" className="primary-button">
              Submit Message <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;