// src/components/Contact.tsx
export default function Contact() {
  return (
    <section className="bg-[#0a0a0a] text-[#ededed] py-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 h-full">
        {/* Contact information */}
        <div className="md:w-1/2 flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00C2C2] mb-6">
            Contact Us
          </h2>
          <p className="text-[#cccccc] text-base sm:text-lg mb-6">
            Ready to collaborate? Write to us, and we’ll get back to you soon.
          </p>
          <div className="space-y-4">
            <p className="text-sm">Email: info@corebitsystems.com</p>
            <p className="text-sm">Phone: +359 2 123 4567</p>
            <p className="text-sm">Address: Sofia, Bulgaria</p>
          </div>
        </div>
        {/* Form */}
        <div className="md:w-1/2 flex items-center">
          <form className="bg-[#1a1a1a] p-6 rounded-lg w-full">
            <div className="mb-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full p-3 bg-[#0a0a0a] text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2]"
              />
            </div>
            <div className="mb-4">
              <input
                type="email"
                placeholder="Your email"
                className="w-full p-3 bg-[#0a0a0a] text-[#ededed] rounded-md focus:outline-none focus:ring-2 focus:ring-[#00C2C2]"
              />
            </div>
            <div className="mb-4">
              <textarea
                placeholder="Your message"
                className="w-full p-3 bg-[#0a0a0a] text-[#ededed] rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#00C2C2]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#00C2C2] text-[#0a0a0a] p-3 rounded-md hover:bg-[#00a0a0] transition-colors duration-300"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}