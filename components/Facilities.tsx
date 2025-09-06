export default function Facilities() {
  return (
    <section id="facilities" className="py-16 md:py-24">
      <div className="container grid lg:grid-cols-2 gap-10 items-center">
        <div className="card overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1580584128409-8e9042f3d0d6?q=80&w=1600&auto=format&fit=crop"
            alt="School facility"
            className="w-full h-80 object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold">World‑class Facilities</h2>
          <p className="mt-3 text-gray-600">
            Our classrooms, labs, libraries, and sports grounds are designed to inspire curiosity and excellence.
          </p>
          <ul className="mt-5 space-y-2 text-gray-700 list-disc pl-5">
            <li>Interactive smart classrooms</li>
            <li>Science and computer laboratories</li>
            <li>Music, arts & language studios</li>
            <li>Football pitch & indoor courts</li>
          </ul>
        </div>
      </div>
    </section>
  );
}