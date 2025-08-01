import Navbar from "@/components/navbar";
import Image from "next/image";

export default function LanguageTrainingPage() {
  return (
    <>
      <Navbar />

      <section className="bg-white py-10 px-4 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Discover the Beauty of Language Learning!
          </h2>

          <h3 className="text-xl text-red-700 font-semibold mb-2">
            Dipstambh International Training Academy
          </h3>

          <p className="text-sm font-medium text-gray-600">
            In Association with Chandan LAST Management Trust
          </p>

          <div className="mt-6 mb-6">
            <Image
              src="/images/language-training.jpg"
              alt="Language Training"
              width={800}
              height={800}
              className="rounded-lg shadow-lg mx-auto"
              priority
            />
          </div>

          <h2 className="text-2xl font-bold text-[#990000] mb-2">
            Unlock the World Through Language!
          </h2>

          <p className="text-gray-700 text-lg mb-6">
            Whether you’re dreaming of German, French, Japanese or mastering global English — we’ve got you covered! 🌍✨
          </p>

          <div className="text-left text-md text-gray-800 bg-gray-100 p-4 rounded-lg shadow-md inline-block max-w-xl mx-auto">
            <p className="mb-2">
              <strong>📍 Location:</strong> Vithai Bungalow, Kargil Vijay Nagar, Next VTP House, Near Viman Nagar Bus Stop, Pune 411014
            </p>
            <p className="mb-2">
              <strong>📞 Contact:</strong> 9890413967, 8108888233, 9667669445, 9028959111
            </p>
            <p>
              <strong>🌐 Website:</strong>{" "}
              <a
                href="http://dita.hitentechnologies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                dita.hitentechnologies.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}