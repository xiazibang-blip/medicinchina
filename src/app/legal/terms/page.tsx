import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Terms of service for SinoHealthBridge.",
};

export default function Terms() {
  return (
    <section className="section">
      <div className="container-p max-w-3xl">
        <h1 className="text-4xl">Terms of service</h1>
        <div className="prose mt-6">
          <h2>What we do</h2>
          <p>
            SinoHealthBridge provides coordination and concierge services to
            help you arrange medical care in China: hospital and specialist
            matching, translation, visa and travel support, and in-country
            assistance. We are not a medical provider.
          </p>
          <h2>Fees and payment</h2>
          <p>
            Our coordination fee is agreed in writing before you commit.
            Hospital and other third-party fees are separate and payable
            directly to those providers. If we cannot secure your admission, our
            coordination fee is refunded according to the terms we confirm at
            the time.
          </p>
          <h2>No guarantees</h2>
          <p>
            We do not guarantee treatment outcomes, admission to any specific
            hospital, or the availability of any treatment. Hospitals make all
            clinical decisions.
          </p>
          <h2>Your responsibilities</h2>
          <ul>
            <li>Provide accurate and complete medical information.</li>
            <li>Obtain and maintain valid travel documents and any required visas.</li>
            <li>Follow the medical advice of your treating physicians.</li>
          </ul>
          <h2>Limitation of liability</h2>
          <p>
            To the extent permitted by law, SinoHealthBridge is not liable for
            the acts or omissions of hospitals, physicians or other third-party
            providers, or for any medical outcome.
          </p>
          <h2>Governing law</h2>
          <p>
            These terms are governed by the laws of the jurisdiction in which
            the operator is established, as stated in our company information.
          </p>
        </div>
      </div>
    </section>
  );
}
