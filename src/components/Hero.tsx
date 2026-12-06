export default function Hero() {
  return (
    <section className="bg-black">

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">

        {/* Hero Content */}
        <div className="text-center md:text-left">

          <p className="text-xs font-semibold uppercase tracking-widest text-white md:text-sm">
            Grow with nature
          </p>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-6xl">
            Bring nature into your home.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-white md:text-base lg:text-lg">
            Discover our collection of beautiful trees,
            indoor plants and flowers for your garden.
          </p>

          <a
            href="#products"
            className="mt-6 inline-block w-full rounded-lg bg-green-700 px-6 py-3 font-semibold text-white sm:w-auto"
          >
            Explore Products
          </a>

        </div>

        {/* Hero Image Placeholder */}
        <div className="grid h-48 place-items-center rounded-2xl bg-white md:h-64 lg:h-96">

          <span className="text-8xl lg:text-9xl">
            🪴
          </span>

        </div>

      </div>

    </section>
  );
}