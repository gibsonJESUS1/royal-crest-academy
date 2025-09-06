"use client";

import { useState } from "react";
import FileDropzone from "./FileDropzone";

export default function AdmissionForm() {
  const [passport, setPassport] = useState<File | null>(null);
  const [agreed, setAgreed] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert("Please confirm the declaration before submitting.");
      return;
    }
    // In a real app, you'd send this to your backend endpoint with FormData
    // For now we just show a demo alert
    alert("Application submitted (demo). You can connect this form to your backend.");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <FileDropzone onFile={setPassport} label="Passport" />
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          {/* <div>
            <label className="block text-sm font-medium mb-1">School Branch</label>
            <select className="w-full border rounded-xl px-3 py-2" required>
              <option value="">Select Branch</option>
              <option>Lagos</option>
              <option>Abuja</option>
              <option>Port Harcourt</option>
            </select>
          </div> */}

          <div>
            <label className="block text-sm font-medium mb-1">Application To Class</label>
            <select className="w-full border rounded-xl px-3 py-2" required>
              <option value="">Select Class</option>
              <option>Nursery 1</option>
              <option>Nursery 2</option>
              <option>Primary 1</option>
              <option>Primary 2</option>
              <option>JSS 1</option>
              <option>SSS 1</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Academic Year</label>
            <select className="w-full border rounded-xl px-3 py-2" required>
              <option value="">Select Year</option>
              <option>2025/2026</option>
              <option>2026/2027</option>
              <option>2027/2028</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Surname</label>
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Adewale" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Other Names</label>
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Taju" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Sex</label>
          <div className="flex gap-4 items-center h-10">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="sex" value="Male" required /> Male
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="sex" value="Female" /> Female
            </label>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Date of Birth</label>
          <input type="date" className="w-full border rounded-xl px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nationality</label>
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Nigerian" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">State of Origin</label>
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Oyo" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">L.G.A</label>
          <input className="w-full border rounded-xl px-3 py-2" placeholder="Ibadan North" required />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Last Primary Schl. Attended With Address</label>
          <input className="w-full border rounded-xl px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Last Secondary Schl. Attended With Address</label>
          <input className="w-full border rounded-xl px-3 py-2" />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Religion</label>
          <input className="w-full border rounded-xl px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Denomination</label>
          <input className="w-full border rounded-xl px-3 py-2" />
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold text-lg mb-4">Parent / Guardian Information</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1">Surname</label>
            <input className="w-full border rounded-xl px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Othernames</label>
            <input className="w-full border rounded-xl px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Relationship</label>
            <input className="w-full border rounded-xl px-3 py-2" placeholder="Father / Mother / Guardian" required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Address</label>
            <input className="w-full border rounded-xl px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Occupation</label>
            <input className="w-full border rounded-xl px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nationality</label>
            <input className="w-full border rounded-xl px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tel Number</label>
            <input type="tel" className="w-full border rounded-xl px-3 py-2" required />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Sports/ Games of Interest</label>
          <input className="w-full border rounded-xl px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Societies Belonged To (IN/OUT of School)</label>
          <input className="w-full border rounded-xl px-3 py-2" />
        </div>
      </div>

      <div className="flex items-start gap-3">
        <input id="agree" type="checkbox" className="mt-1" checked={agreed} onChange={(e)=>setAgreed(e.target.checked)} />
        <label htmlFor="agree" className="text-sm text-gray-700">
          I declare that the information above is true.
        </label>
      </div>

      <div className="pt-2">
        <button type="submit" className="btn btn-primary">Submit Application</button>
      </div>
    </form>
  );
}