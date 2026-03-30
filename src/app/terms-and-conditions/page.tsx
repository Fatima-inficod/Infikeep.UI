import Navbar from "@/components/Navbar";

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-white text-zinc-900 selection:bg-blue-500/30">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-8 py-32">
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Terms and Conditions</h1>
        <p className="text-zinc-500 mb-12">Effective Date: March 2026</p>

        <div className="prose prose-lg text-zinc-700">
          <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-4">1. Agreement to Terms</h2>
          <p className="mb-6 leading-relaxed">
            By viewing or utilizing this application, you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service. These terms apply to all visitors, users and others who access or use the Service.
          </p>

          <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-4">2. Vehicle Listings and Valuation</h2>
          <p className="mb-6 leading-relaxed">
            All prices and vehicle depictions are subject to change without notice. While we strive to ensure the accuracy of our listings, we cannot guarantee that every detail or valuation provided is correct, complete, or up-to-date. The preliminary valuation provided through our forms does not constitute a binding offer to purchase a vehicle.
          </p>

          <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-4">3. Intellectual Property</h2>
          <p className="mb-6 leading-relaxed">
            The Service and its original content, features and functionality are and will remain the exclusive property of UVER and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of UVER.
          </p>

          <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-4">4. Limitation of Liability</h2>
          <p className="mb-6 leading-relaxed">
            In no event shall UVER, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
          </p>
        </div>
      </div>
    </main>
  );
}
