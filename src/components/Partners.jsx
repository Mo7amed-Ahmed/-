export default function Partners() {
  return (
    <section
      id="partners"
      aria-labelledby="partners"
      className="py-20 bg-neutral-50 dark:bg-neutral-800 text-center grid gap-8 place-items-center"
    >
      <div className="grid gap-4">
        <h2 id="partners" className="text-4xl font-bold text-amber-400">
          Our Partners
        </h2>
        <p className="w-full max-w-lg">
          We’ve partnered with hundreds of smart home brands to help you create
          a smart home that fits your needs and doesn’t lock you in.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-8 md:gap-x-16 max-w-2xl mx-auto">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div
            key={i}
            className="p-4 bg-white dark:bg-neutral-600 shadow-md dark:shadow-xl rounded-md"
          >
            <img
              src={`public/partner${i}.svg`}
              alt="Partner"
              className="h-16 w-16"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
