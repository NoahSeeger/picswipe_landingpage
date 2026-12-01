import LegalPage, { legalMetadata } from "../../components/layout/LegalPage";
import { ProtectedEmail, ProtectedText } from "../../components/ui/Protected";
import { encodedAddress, encodedEmail, legalName } from "../../lib/legal";

export const metadata = legalMetadata(
  "Imprint",
  "Legal notice (Impressum) for PicSwipe and picswipe.noahseeger.de.",
  "/imprint",
);

export default function ImprintPage() {
  const address = encodedAddress();

  return (
    <LegalPage page="imprint" title="Imprint" updated="December 1, 2026">
      <section>
        <h2>Information according to § 5 DDG (Impressum)</h2>
        <p>
          {legalName}
          <br />
          {address ? <ProtectedText encoded={address} /> : null}
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Email: <ProtectedEmail encoded={encodedEmail()} />
        </p>
      </section>

      <section>
        <h2>Responsible for content according to § 18 (2) MStV</h2>
        <p>{legalName}, address as above.</p>
      </section>

      <section>
        <h2>Consumer dispute resolution</h2>
        <p>
          We are neither willing nor obliged to participate in dispute resolution proceedings
          before a consumer arbitration board.
        </p>
      </section>
    </LegalPage>
  );
}
