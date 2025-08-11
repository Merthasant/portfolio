import contactImage from "../assets/contact_image.svg"

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 bg-background flex w-full">
      <div className="max-w-6xl w-full md:w-1/2 px-4">
        <h2 className="text-3xl font-bold text-secondary mb-8">Contact Us</h2>

        <form className="flex flex-col gap-6 text-secondary">
          {/* Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-secondary">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none placeholder:text-muted"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-secondary">
              Email
            </label>
            <input 
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none placeholder:text-muted"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 text-sm font-medium text-secondary">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none placeholder:text-muted"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-primary text-muted px-6 py-2 rounded-lg hover:bg-secondary transition cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
      <div className="hidden md:block w-1/2 text-center px-3 py-12">
        <img
          src={contactImage}
          alt="Profile"
          className=""
        />
        <h1 className="text-secondary uppercase text-2xl"> wait until i am ready </h1>
      </div>
    </section>
  );
}
