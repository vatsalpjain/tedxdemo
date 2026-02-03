const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-16 px-8 md:px-16 lg:px-24 flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-center items-start gap-12 lg:gap-32">
          {/* Left Section - Info */}
          <div className="lg:flex-shrink-0">
            {/* Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-10 tracking-wide">
              <span
                className="text-white"
                style={{ fontVariant: "small-caps" }}
              >
                Contact
              </span>{" "}
              <span
                className="text-red-600"
                style={{ fontVariant: "small-caps" }}
              >
                Us
              </span>
            </h1>

            {/* Location */}
            <div className="mb-8">
              <h2 className="text-lg font-bold mb-2">Location</h2>
              <p className="text-gray-300 leading-relaxed text-sm">
                D.J Sanghvi College of Engineering,
                <br />
                JVPD Scheme,Vile Parle West,
                <br />
                Mumbai-400056
              </p>
            </div>

            {/* Contacts */}
            <div>
              <h2 className="text-lg font-bold mb-2">Contacts</h2>
              <p className="text-gray-300 text-sm">Vinil Shah: 93095 50693</p>
              <p className="text-gray-300 text-sm">
                Harshil Khara: 95299 49219
              </p>
            </div>
          </div>

          {/* Right Section - Google Maps */}
          <div className="w-full lg:w-[500px]">
            <div
              className="backdrop-blur-xl bg-white/5 p-3 rounded-2xl border border-white/10 overflow-hidden"
              style={{
                boxShadow:
                  "0 0 40px rgba(220, 38, 38, 0.3), 0 0 80px rgba(220, 38, 38, 0.15), 0 8px 32px rgba(0, 0, 0, 0.4)",
              }}
            >
              <iframe
                src="https://www.google.com/maps?q=Dwarkadas+J.+Sanghvi+College+of+Engineering,+JVPD+Scheme,+Vile+Parle+West,+Mumbai&output=embed"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="D.J. Sanghvi College of Engineering - JVPD Scheme, Vile Parle West, Mumbai-400056"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
