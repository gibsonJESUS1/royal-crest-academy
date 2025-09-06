export default function Footer() {
  return (
    <footer id="contact" className="border-t bg-white">
      <div className="container py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-brand-700">
            <span className="inline-block h-8 w-8 rounded-lg bg-brand-600"></span>
            Royal Crest Academy
          </div>
          <p className="mt-3 text-gray-600">
            Building tomorrow’s leaders—today.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-gray-600">Lagos • Abuja • Port Harcourt</p>
          <p className="text-gray-600">info@royalcrest.edu.ng</p>
          <p className="text-gray-600">+234 (0) 800 000 0000</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-700">
            <li><a href="/admission" className="hover:text-brand-700">Admission</a></li>
            <li><a href="#programs" className="hover:text-brand-700">Programs</a></li>
            <li><a href="#facilities" className="hover:text-brand-700">Facilities</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Royal Crest Academy. All rights reserved.
      </div>
    </footer>
  );
}