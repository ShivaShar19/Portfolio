function ContactForm() {
  return (
    <div className="rounded-3xl border border-gray-800 bg-[#111827] p-8">

      <form className="space-y-6">

        <div>
          <label className="mb-2 block text-sm text-gray-400">
            Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            className="
              w-full
              rounded-xl
              border
              border-gray-700
              bg-[#0F172A]
              px-4
              py-3
              outline-none
              focus:border-blue-500
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-400">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="
              w-full
              rounded-xl
              border
              border-gray-700
              bg-[#0F172A]
              px-4
              py-3
              outline-none
              focus:border-blue-500
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-400">
            Subject
          </label>

          <input
            type="text"
            placeholder="Enter subject"
            className="
              w-full
              rounded-xl
              border
              border-gray-700
              bg-[#0F172A]
              px-4
              py-3
              outline-none
              focus:border-blue-500
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-400">
            Message
          </label>

          <textarea
            rows="6"
            placeholder="Write your message..."
            className="
              w-full
              rounded-xl
              border
              border-gray-700
              bg-[#0F172A]
              px-4
              py-3
              outline-none
              focus:border-blue-500
            "
          />
        </div>

        <button
          type="submit"
          className="
            w-full
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            transition
            hover:bg-blue-700
          "
        >
          Send Message
        </button>

      </form>

    </div>
  );
}

export default ContactForm;