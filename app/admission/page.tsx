import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import AdmissionForm from "@/components/AdmissionForm";

export const metadata = {
  title: "Admission • Royal Crest Academy"
};

export default function AdmissionPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <NavBar />
      <section className="bg-gray-50 border-b">
        <div className="container py-10">
          <h1 className="text-3xl font-bold">Admission Application</h1>
          <p className="text-gray-600 mt-2">Fill the form below to apply.</p>
        </div>
      </section>

      <section className="container py-10">
        <div className="card p-6">
          <AdmissionForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}