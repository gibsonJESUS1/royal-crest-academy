export default function Features() {
  const items = [
    { title: "Outstanding Teachers", desc: "Experienced, caring educators guiding every learner." },
    { title: "STEM & Digital Labs", desc: "Hands-on science, coding and robotics from early years." },
    { title: "Safe & Spacious Campuses", desc: "Child-first facilities across our Nigeria branches." },
    { title: "Clubs & Sports", desc: "From debate to football—discover and grow talents." },
  ];
  return (
    <section id="programs" className="py-16 md:py-24 bg-gray-50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center">Why Families Choose Us</h2>
        <p className="text-center text-gray-600 mt-2">A complete pathway from Nursery to Secondary</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, idx) => (
            <div key={idx} className="card p-6">
              <div className="h-10 w-10 rounded-lg bg-brand-100 flex items-center justify-center mb-4">
                <span className="text-brand-700 font-bold">{idx+1}</span>
              </div>
              <h3 className="font-semibold text-lg">{it.title}</h3>
              <p className="text-gray-600 mt-2">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}