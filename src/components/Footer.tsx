export default function Footer() {
  return (
    <footer id="about" className="bg-green-950 text-white">

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">

        <div>
          <h2 className="text-xl font-bold">
            Tree Shop
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-green-200">
            Bringing nature closer to your home.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            Quick Links
          </h3>

          <div className="mt-3 flex flex-col gap-2 text-sm text-green-200">
            <a href="#">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">
            Categories
          </h3>

          <div className="mt-3 flex flex-col gap-2 text-sm text-green-200">
            <span>Fruit Trees</span>
            <span>Indoor Plants</span>
            <span>Flowering Plants</span>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">
            Contact
          </h3>

          <p className="mt-3 text-sm text-green-200">
            Dhaka, Bangladesh
          </p>
        </div>

      </div>

      <div className="border-t border-green-800 px-4 py-4 text-center text-sm text-green-200">
        © 2026 Tree Shop. All rights reserved.
      </div>

    </footer>
  );
}