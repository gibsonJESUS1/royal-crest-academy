"use client";
import { useCallback, useRef, useState } from "react";

type Props = {
  onFile: (file: File | null) => void;
  label?: string;
};

export default function FileDropzone({ onFile, label = "Passport" }: Props) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string>("No file chosen");
  const inputRef = useRef<HTMLInputElement>(null);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file || null);
  }, []);

  const handleFile = (file: File | null) => {
    if (file) {
      setFileName(file.name);
      onFile(file);
    } else {
      setFileName("No file chosen");
      onFile(null);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <div className={"w-full border-2 border-dashed rounded-xl p-6 text-center transition " + (dragOver ? "bg-brand-50 border-brand-400" : "border-gray-300")}
        onDragOver={(e)=>{e.preventDefault(); setDragOver(true);}}
        onDragLeave={()=>setDragOver(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        aria-label="Upload passport photo"
      >
        <p className="text-sm text-gray-600">{fileName}</p>
        <p className="mt-2 text-gray-500">Drop file here or click to upload</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e)=> handleFile(e.target.files?.[0] || null)}
      />
    </div>
  );
}