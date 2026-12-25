import { useState } from "react";
import logoFooter from "../../assets/logo-footer.png";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative mt-28 bg-[#06152b] text-white [font-family:Arial,sans-serif]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-0 w-[calc(100%-2rem)] max-w-5xl rounded-2xl border-[5px] border-[#eef3fb] bg-white/40 p-2 shadow-[0_14px_35px_rgba(3,12,27,0.35)]">
          <div className="rounded-xl bg-white px-5 py-6 text-center md:px-10 md:py-7">
            <h2 className="text-base font-bold text-slate-900 md:text-xl">
              Subscribe to our Newsletter
            </h2>
            <p className="mt-1 text-xs text-slate-500 md:text-sm">
              Get the latest updates, and news right in your inbox
            </p>

            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-4 flex max-w-sm flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSubscribed(false);
                }}
                placeholder={subscribed ? "Subscribed successfully!" : "Enter your email"}
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-2 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#F5C66A]"
                required
              />
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-[#F6D78B] to-[#F2A873] px-5 py-2 text-xs font-bold text-slate-900 transition hover:brightness-95"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-28 pb-8 sm:pt-24">
          <div className="flex justify-center">
            <img
              src={logoFooter}
              alt="BPL Dream"
              className="h-28 w-28 object-contain sm:h-24 sm:w-24"
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-8 border-b border-slate-700/80 pb-8 text-center md:grid-cols-3 md:text-left">
            <div>
              <h3 className="mb-3 text-sm font-bold sm:text-xs">About Us</h3>
              <p className="mx-auto max-w-xs text-xs leading-5 text-slate-400 sm:text-[11px] md:mx-0">
                We are a passionate team dedicated to providing the best
                services to our customers.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-bold sm:text-xs">Quick Link</h3>
              <ul className="space-y-2 text-xs text-slate-400 sm:text-[11px]">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#fixture" className="hover:text-white">Services</a></li>
                <li><a href="#teams" className="hover:text-white">About Us</a></li>
                <li><a href="#schedules" className="hover:text-white">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-bold sm:text-xs">Subscribe</h3>
              <p className="mx-auto max-w-xs text-xs leading-5 text-slate-400 sm:text-[11px] md:mx-0">
                Subscribe to our newsletter for the latest updates.
              </p>
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-3 flex max-w-xs md:mx-0"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  aria-label="Footer email address"
                  className="min-w-0 flex-1 rounded-l-md bg-white px-3 py-2 text-xs text-slate-700 outline-none placeholder:text-slate-400 sm:text-[11px]"
                  required
                />
                <button
                  type="submit"
                  className="rounded-r-md bg-gradient-to-r from-[#F6D78B] to-[#F2A873] px-3 py-2 text-xs font-bold text-slate-900 sm:text-[10px]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <p className="pt-5 text-center text-[11px] text-slate-500 sm:text-[10px]">
            @2025 BPL Dream All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
