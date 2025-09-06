import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-brand-100" />
      <div className="container py-20 md:py-28">
        <div className="grid md:grid-cols-2 items-center gap-10">
          <div>
            <span className="inline-block text-xs uppercase tracking-wide text-brand-700 bg-brand-100 px-3 py-1 rounded-full">
              Nursery • Primary • Secondary
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight text-brand-900">
              Nurturing Bright Minds for a Brilliant Future
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-prose">
              We blend academic excellence with character development in a safe, vibrant learning environment across our campuses in Nigeria.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/admission" className="btn btn-primary">Start Admission</Link>
              <a href="#programs" className="btn btn-outline">Explore Programs</a>
            </div>
          </div>
          <div className="md:justify-self-end">
            <div className="card p-2">
              <img
                src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1600&auto=format&fit=crop"
                alt="Happy students learning"
                className="rounded-xl object-cover h-[320px] w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}