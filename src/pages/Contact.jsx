import MainLayout from "../layouts/MainLayout";
import ContactForm from "../components/contact/ContactForm";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <MainLayout>
      <section className="mx-auto max-w-7xl px-6 py-24">

        {/* Header */}

        <div className="mb-20 text-center">

          <p className="mb-3 text-sm font-semibold tracking-[4px] text-blue-500">
            CONTACT
          </p>

          <h1 className="mb-5 text-5xl font-bold md:text-6xl">
            Let's Work Together
          </h1>

          <p className="mx-auto max-w-3xl text-lg text-gray-400">
            Looking for a Java Full Stack Developer?
            Feel free to reach out.
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left Side */}

          <div className="space-y-6">

            <div className="rounded-3xl border border-gray-800 bg-[#111827] p-6">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-2xl text-blue-500" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-gray-400">
                    shivam.sharma.9966@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-800 bg-[#111827] p-6">
              <div className="flex items-center gap-4">
                <FaPhone className="text-2xl text-blue-500" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <p className="text-gray-400">
                    +91 9142993443
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-800 bg-[#111827] p-6">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-2xl text-blue-500" />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-gray-400">
                    Bangalore, Karnataka, India
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side */}

          <ContactForm />

        </div>

      </section>
    </MainLayout>
  );
}

export default Contact;