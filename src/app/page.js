export const metadata = {
  title: "GazePro — Where UX Meets Effortless Interaction",
  description:
    "Neuromarketing-driven UX improvements, CRO, and usability testing to boost engagement and conversions.",
};

export default function Home() {
  return (
    <main
      className="min-h-screen text-white"

    >
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-4 pt-16 pb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Where User Experience Meets
          <br className="hidden md:block" />
          Effortless Interaction
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-[17px] leading-relaxed text-white/85">
          our mission is to empower businesses by leveraging neuromarketing
          insights to optimize user interface and user experience design. We aim to
          create intuitive and engaging digital environments that captivate users,
          drive meaningful interactions, and ultimately enhance website performance.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <a
            href="/appointment"
            className="inline-flex items-center justify-center rounded-full bg-violet-600 hover:bg-violet-500 transition px-6 h-11 font-semibold"
          >
            Book an Appointment<span className="ml-2">→</span>
          </a>

          {/* email capture row */}
          <div className="flex w-full max-w-md items-stretch gap-3">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              className="flex-1 rounded-xl bg-transparent border border-white/25 px-4 h-11 outline-none placeholder:text-white/60 focus:border-white/50"
            />
            <button className="rounded-xl bg-violet-600 hover:bg-violet-500 transition px-5 h-11 font-semibold">
              Sign Up
            </button>
          </div>
        </div>
      </section>
      {/* Info Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-12">
        <div className="text-left">
          <h3 className="text-xl font-bold text-white mb-4">What Is Neuromarketing?</h3>
          <p className="text-white/80 leading-relaxed">
            it’s a method that combines psychology and marketing to understand how people’s brains react
            to ads, products, and websites. It uses tools like eye tracking and brain scans to see what
            catches people’s attention and what makes them decide to buy or interact.
          </p>
        </div>
        <div className="text-left">
          <h3 className="text-xl font-bold text-white mb-4">Why GazePro?</h3>
          <p className="text-white/80 leading-relaxed">
            because by using neuromarketing techniques, we ensure that websites are simple to navigate and
            that users can easily interact with key features. This leads to better user engagement, fewer
            frustrations, and more successful conversions. With GazePro, businesses can improve their
            websites and see better results.
          </p>
        </div>
      </section>


    </main>
  );
}
