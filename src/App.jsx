import { useState } from "react";
import "./App.css";

const services = [
  {
    title: "Teeth Cleaning",
    desc: "Professional cleaning for healthier teeth and gums.",
  },
  {
    title: "Root Canal Treatment",
    desc: "Pain-free root canal procedures with modern equipment.",
  },
  {
    title: "Dental Implants",
    desc: "Permanent and natural-looking tooth replacement.",
  },
  {
    title: "Braces & Aligners",
    desc: "Straighten your smile with expert orthodontic care.",
  },
  {
    title: "Cosmetic Dentistry",
    desc: "Smile makeovers, veneers, whitening, and more.",
  },
  {
    title: "Kids Dentistry",
    desc: "Gentle and friendly dental care for children.",
  },
];

const doctors = [
  {
    name: "Dr. Monica",
    role: "Cosmetic Dentist",
    exp: "12+ years experience",
  },
  {
    name: "Dr. Arun",
    role: "Implantologist",
    exp: "10+ years experience",
  },
  {
    name: "Dr. Priya",
    role: "Pediatric Dentist",
    exp: "8+ years experience",
  },
];

const faqs = [
  {
    q: "Do you accept same-day appointments?",
    a: "Yes, based on slot availability. Contact us by call or WhatsApp for faster confirmation.",
  },
  {
    q: "Is root canal treatment painful?",
    a: "Modern anesthesia and equipment make the procedure comfortable for most patients.",
  },
  {
    q: "Do you treat children?",
    a: "Yes, we provide gentle pediatric dental care for children of all age groups.",
  },
  {
    q: "Do you support UPI/card payments?",
    a: "Yes, we accept UPI, cards, and cash at the clinic.",
  },
];

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setSubmitted(false);
    setError("");
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!formData.consent) {
      setError("Please accept the consent checkbox before submitting.");
      return;
    }

    const whatsappText = `Hello Sparklers Dental, I want to book an appointment.
Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}
Message: ${formData.message || "N/A"}`;

    window.open(
      `https://wa.me/919176409557?text=${encodeURIComponent(whatsappText)}`,
      "_blank"
    );

    setSubmitted(true);
    setFormData({
      name: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      message: "",
      consent: false,
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#top" className="font-bold text-teal-700 text-sm sm:text-base">
            Sparklers Dental
          </a>
          <div className="flex items-center gap-3 sm:gap-5 text-sm sm:text-base">
            <a href="#services" className="hover:text-teal-600 transition">
              Services
            </a>
            <a href="#contact" className="hover:text-teal-600 transition">
              Contact
            </a>
            <a
              href="tel:+919176409557"
              className="px-3 py-1.5 rounded-xl bg-teal-600 text-white hover:bg-teal-700 transition"
            >
              Call
            </a>
          </div>
        </div>
      </nav>

      <header
        id="top"
        className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white py-14 sm:py-20 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
              Sparklers Dental & Cosmetic Center
            </h1>
            <p className="text-base sm:text-lg mb-6 text-white/90">
              Modern dental care in Velachery with advanced treatments,
              compassionate doctors, and a patient-first experience.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#contact"
                className="bg-white text-teal-600 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
              >
                Book Appointment
              </a>
              <a
                href="https://wa.me/919176409557?text=Hi%20Sparklers%20Dental%2C%20I%20want%20to%20book%20an%20appointment."
                target="_blank"
                rel="noreferrer"
                className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-white hover:text-teal-600 transition"
              >
                WhatsApp Now
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop"
              alt="Dental clinic reception and treatment area"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </header>

      <main>
        <section className="py-14 sm:py-16 px-4 sm:px-6" aria-labelledby="about-heading">
          <div className="max-w-5xl mx-auto text-center">
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-bold text-teal-600 mb-6"
            >
              About Our Clinic
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Located in Velachery, Chennai, Sparklers Dental & Cosmetic Center
              provides high-quality dental treatments in a clean, modern, and
              comfortable environment. We focus on patient comfort, advanced
              procedures, and personalized dental care.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4 text-left">
              <div className="bg-teal-50 p-4 rounded-xl">
                <p className="font-semibold text-teal-700">Sterile Setup</p>
                <p className="text-sm text-gray-600">Strict sterilization and hygiene protocols.</p>
              </div>
              <div className="bg-teal-50 p-4 rounded-xl">
                <p className="font-semibold text-teal-700">Easy Payments</p>
                <p className="text-sm text-gray-600">UPI, card, and cash accepted.</p>
              </div>
              <div className="bg-teal-50 p-4 rounded-xl">
                <p className="font-semibold text-teal-700">Emergency Help</p>
                <p className="text-sm text-gray-600">Priority support for urgent dental pain.</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="bg-gray-50 py-14 sm:py-16 px-4 sm:px-6"
          aria-labelledby="services-heading"
        >
          <div className="max-w-6xl mx-auto">
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl font-bold text-center text-teal-600 mb-12"
            >
              Our Services
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition"
                >
                  <h3 className="text-2xl font-semibold mb-4 text-teal-600">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 px-4 sm:px-6" aria-labelledby="why-heading">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop"
              alt="Dentist consulting a patient"
              className="rounded-3xl shadow-xl"
            />

            <div>
              <h2 id="why-heading" className="text-3xl sm:text-4xl font-bold text-teal-600 mb-6">
                Why Patients Choose Us
              </h2>

              <div className="space-y-5">
                <div className="bg-gray-50 p-5 rounded-2xl shadow-sm">
                  <h3 className="font-semibold text-lg mb-2">
                    Experienced Dental Team
                  </h3>
                  <p className="text-gray-600">
                    Skilled professionals focused on quality and comfort.
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-2xl shadow-sm">
                  <h3 className="font-semibold text-lg mb-2">
                    Modern Technology
                  </h3>
                  <p className="text-gray-600">
                    Advanced equipment for safer and faster treatments.
                  </p>
                </div>

                <div className="bg-gray-50 p-5 rounded-2xl shadow-sm">
                  <h3 className="font-semibold text-lg mb-2">
                    Patient-Friendly Care
                  </h3>
                  <p className="text-gray-600">
                    Comfortable environment with personalized treatment plans.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-teal-50 py-14 sm:py-16 px-4 sm:px-6"
          aria-labelledby="testimonials-heading"
        >
          <div className="max-w-5xl mx-auto text-center">
            <h2
              id="testimonials-heading"
              className="text-3xl sm:text-4xl font-bold text-teal-600 mb-10"
            >
              What Our Patients Say
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <blockquote className="bg-white p-8 rounded-3xl shadow-md">
                <p className="text-gray-600 italic mb-4">
                  “Doctor Monica is really sweet and efficient. The clinic is
                  very clean and professional.”
                </p>
                <cite className="font-semibold not-italic">– Happy Patient</cite>
              </blockquote>

              <blockquote className="bg-white p-8 rounded-3xl shadow-md">
                <p className="text-gray-600 italic mb-4">
                  “Very affordable treatment with excellent care and modern
                  facilities.”
                </p>
                <cite className="font-semibold not-italic">– Patient Review</cite>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 px-4 sm:px-6" aria-labelledby="doctors-heading">
          <div className="max-w-6xl mx-auto">
            <h2
              id="doctors-heading"
              className="text-3xl sm:text-4xl font-bold text-center text-teal-600 mb-10"
            >
              Meet Our Doctors
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <article key={doctor.name} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-xl font-semibold text-teal-700">{doctor.name}</h3>
                  <p className="text-gray-700 mt-1">{doctor.role}</p>
                  <p className="text-sm text-gray-500 mt-2">{doctor.exp}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-14 sm:py-16 px-4 sm:px-6" aria-labelledby="faq-heading">
          <div className="max-w-5xl mx-auto">
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-bold text-center text-teal-600 mb-10"
            >
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="bg-white rounded-xl p-5 shadow-sm">
                  <summary className="font-semibold cursor-pointer">{faq.q}</summary>
                  <p className="text-gray-600 mt-3">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-14 sm:py-16 px-4 sm:px-6" aria-labelledby="contact-heading">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
            <div>
              <h2 id="contact-heading" className="text-3xl sm:text-4xl font-bold text-teal-600 mb-6">
                Contact Us
              </h2>

              <address className="space-y-4 text-lg text-gray-700 not-italic">
                <p>Velachery Road, Karnam Street, Chennai, Tamil Nadu 600042</p>
                <p>
                  <a className="hover:underline" href="tel:+919176409557">
                    +91 091764 09557
                  </a>
                </p>
                <p>Opens 10 AM</p>
                <p>4.8 Google Rating</p>
              </address>

              <div className="mt-6 bg-teal-50 rounded-2xl p-5">
                <h3 className="font-semibold text-teal-700 mb-2">Clinic Hours</h3>
                <p className="text-sm text-gray-700">Mon - Sat: 10:00 AM - 8:00 PM</p>
                <p className="text-sm text-gray-700">Sunday: By appointment only</p>
              </div>

              <div className="mt-6 rounded-2xl overflow-hidden shadow">
                <iframe
                  title="Sparklers Dental Location"
                  src="https://www.google.com/maps?q=Velachery%20Road%20Karnam%20Street%20Chennai&output=embed"
                  width="100%"
                  height="260"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-6 text-teal-600">
                Book an Appointment
              </h3>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block mb-2 font-medium text-gray-700">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full p-4 rounded-2xl border"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block mb-2 font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full p-4 rounded-2xl border"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block mb-2 font-medium text-gray-700">
                    Treatment Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full p-4 rounded-2xl border bg-white"
                    required
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="date" className="block mb-2 font-medium text-gray-700">
                      Preferred Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full p-4 rounded-2xl border"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="time" className="block mb-2 font-medium text-gray-700">
                      Preferred Time
                    </label>
                    <input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full p-4 rounded-2xl border"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 font-medium text-gray-700">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={4}
                    className="w-full p-4 rounded-2xl border"
                  />
                </div>

                <label className="flex items-start gap-3 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <span>
                    I consent to Sparklers Dental contacting me regarding my appointment request.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-4 rounded-2xl font-semibold hover:bg-teal-700 transition"
                >
                  Submit on WhatsApp
                </button>
                {error && <p className="text-sm text-red-600">{error}</p>}
                {submitted && (
                  <p className="text-sm text-emerald-700">
                    Thanks! Your WhatsApp chat has opened with prefilled appointment details.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        <section id="privacy" className="bg-gray-50 py-12 px-4 sm:px-6" aria-labelledby="privacy-heading">
          <div className="max-w-5xl mx-auto">
            <h2 id="privacy-heading" className="text-2xl sm:text-3xl font-bold text-teal-700 mb-4">
              Privacy Policy
            </h2>
            <p className="text-gray-700">
              We collect only the information needed to schedule appointments and communicate treatment updates.
              Your contact details are never sold to third parties. By submitting the form, you consent to clinic
              communication via call, SMS, or WhatsApp regarding your dental care.
            </p>
          </div>
        </section>

        <section id="terms" className="py-12 px-4 sm:px-6" aria-labelledby="terms-heading">
          <div className="max-w-5xl mx-auto">
            <h2 id="terms-heading" className="text-2xl sm:text-3xl font-bold text-teal-700 mb-4">
              Terms of Service
            </h2>
            <p className="text-gray-700">
              Appointment requests are subject to confirmation by clinic staff. Treatment charges vary based on
              clinical assessment. Emergency cases are prioritized when possible. Patients are advised to reach
              the clinic 10 minutes before their scheduled slot.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2026 Sparklers Dental & Cosmetic Center • All Rights Reserved</p>
        <p className="text-sm text-gray-300 mt-2">
          For emergencies, please call directly at +91 091764 09557.
        </p>
        <div className="mt-3 text-sm text-gray-300 flex justify-center gap-4">
          <a href="#privacy" className="hover:text-white">Privacy Policy</a>
          <a href="#terms" className="hover:text-white">Terms</a>
        </div>
      </footer>

      <a
        href="https://wa.me/919176409557?text=Hi%20Sparklers%20Dental%2C%20I%20want%20to%20book%20an%20appointment."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-xl font-semibold"
      >
        WhatsApp
      </a>
    </div>
  );
}