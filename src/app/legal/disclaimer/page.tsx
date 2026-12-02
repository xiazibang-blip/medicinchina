import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Medical and service disclaimer for SinoHealthBridge.",
};

export default function Disclaimer() {
  return (
    <section className="section">
      <div className="container-p max-w-3xl">
        <h1 className="text-4xl">Disclaimer</h1>
        <div className="prose mt-6">
          <p>
            SinoHealthBridge is a coordination and concierge service for
            international patients. We are not a hospital, clinic or medical
            provider, and we do not provide medical advice, diagnosis or
            treatment.
          </p>
          <h2>No medical advice</h2>
          <p>
            All content on this website is for general information only and is
            not a substitute for professional medical advice. Always consult a
            qualified physician about your condition and treatment options.
          </p>
          <h2>No guarantee of outcomes</h2>
          <p>
            We do not guarantee the results of any treatment. Hospitals and
            licensed physicians make all decisions about eligibility, diagnosis,
            treatment and outcomes. We coordinate the process and logistics
            around that care.
          </p>
          <h2>Accuracy of information</h2>
          <p>
            Prices, hospital details, regulations and treatment availability
            change. While we aim to keep information accurate, figures on this
            site are indicative and must be confirmed in writing with the
            relevant hospital or authority.
          </p>
          <h2>External links</h2>
          <p>
            Links to third-party websites are provided for convenience and do
            not imply endorsement. We are not responsible for their content.
          </p>
        </div>
      </div>
    </section>
  );
}
