import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How SinoHealthBridge handles your personal and medical information.",
};

export default function Privacy() {
  return (
    <section className="section">
      <div className="container-p max-w-3xl">
        <h1 className="text-4xl">Privacy policy</h1>
        <div className="prose mt-6">
          <p>
            We treat your information — especially medical information — as
            sensitive and handle it with care.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li>Contact details you provide (name, email, phone, country).</li>
            <li>Information you share about your health and treatment, including medical records, when you choose to share them.</li>
          </ul>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to your enquiry and assess whether we can help.</li>
            <li>To share with the hospitals and specialists you are being matched to — only with your knowledge.</li>
          </ul>
          <h2>What we do not do</h2>
          <ul>
            <li>We do not sell your information.</li>
            <li>We do not share your medical records with anyone outside the matching process you have asked for.</li>
          </ul>
          <h2>Retention</h2>
          <p>
            We keep your information only as long as needed to serve your
            enquiry and any ongoing coordination, or as required by law.
          </p>
          <h2>Your rights</h2>
          <p>
            You may ask us to access, correct or delete the information we hold
            about you. If you are in the EU or UK, this includes your rights
            under GDPR. Contact us at the email below.
          </p>
        </div>
      </div>
    </section>
  );
}
