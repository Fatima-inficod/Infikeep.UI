import Navbar from "@/components/Navbar";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#121212] text-white selection:bg-blue-500/30">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-8 py-32">
        <h1 className="text-5xl font-bold tracking-tighter mb-4">Privacy Policy</h1>
        <p className="text-zinc-400 mb-12">Last updated: March 2026</p>

        <div className="prose prose-invert prose-lg text-zinc-300">
          <h2 className="text-2xl font-bold text-white mt-12 mb-4">1. Information We Collect</h2>
          <p className="mb-6 leading-relaxed">
            We collect information that you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, items requested (for delivery services), delivery notes, and other information you choose to provide.
          </p>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">2. Use of Information</h2>
          <p className="mb-6 leading-relaxed">
            We may use the information we collect about you to:
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Provide, maintain, and improve our Services, including, for example, to facilitate payments, send receipts, provide products and services you request (and send related information), develop new features, provide customer support to Users and Drivers, develop safety features, authenticate users, and send product updates and administrative messages;</li>
            <li>Perform internal operations necessary to provide our Services;</li>
            <li>Send you communications we think will be of interest to you.</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-12 mb-4">3. Sharing of Information</h2>
          <p className="mb-6 leading-relaxed">
            We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows:
            With third parties to provide you a service you requested through a partnership or promotional offering made by a third party or us;
            With the general public if you submit content in a public forum, such as blog comments, social media posts, or other features of our Services that are viewable by the general public.
          </p>
        </div>
      </div>
    </main>
  );
}
