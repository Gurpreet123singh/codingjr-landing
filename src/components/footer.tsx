export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white/40 px-6 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <div>
          <h2 className="text-2xl font-black">
            CodingJR
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Modern tech education platform for future innovators.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-600">

          <a
            href="#about"
            className="transition hover:text-black"
          >
            About
          </a>

          <a
            href="#programs"
            className="transition hover:text-black"
          >
            Programs
          </a>

          <a
            href="#testimonials"
            className="transition hover:text-black"
          >
            Testimonials
          </a>

          <a
            href="#"
            className="transition hover:text-black"
          >
            Contact
          </a>

        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-black/10 pt-6 text-center text-sm text-slate-500">
        © 2026 CodingJR. All rights reserved.
      </div>
    </footer>
  );
}