import Link from "next/link";
import LegalPage, { legalMetadata } from "../../components/layout/LegalPage";
import { ProtectedEmail } from "../../components/ui/Protected";
import { encodedEmail } from "../../lib/legal";

export const metadata = legalMetadata(
  "Terms of Use",
  "Terms of use for the PicSwipe app and website.",
  "/terms",
);

const eula = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export default function TermsPage() {
  return (
    <LegalPage
      page="terms"
      title="Terms of Use"
      updated="December 1, 2026"
      intro={
        <p>
          These terms apply to the PicSwipe iOS app (&quot;the App&quot;) and the website
          picswipe.noahseeger.de, both provided by Noah Seeger, Germany (&quot;we&quot;, details
          in the <Link href="/imprint">Imprint</Link>). By downloading or using the App you agree to these terms.
        </p>
      }
    >
      <section>
        <h2>1. License</h2>
        <p>
          The App is licensed, not sold, to you under Apple&apos;s{" "}
          <a href={eula} target="_blank" rel="noopener noreferrer">
            Licensed Application End User License Agreement
          </a>{" "}
          (&quot;Standard EULA&quot;). These terms add PicSwipe-specific points. If they conflict
          with the Standard EULA, the Standard EULA prevails to the extent required by Apple.
        </p>
      </section>

      <section>
        <h2>2. What PicSwipe does</h2>
        <p>
          PicSwipe helps you review the photos and videos in your library and decide which ones
          to keep or delete. Nothing is deleted until you confirm the deletion. Deleted items
          are moved to the &quot;Recently Deleted&quot; album of the Photos app, where iOS keeps
          them for a limited time before removing them permanently.
        </p>
        <p>
          You are responsible for the decisions you make in the App. Please keep a backup (for
          example iCloud Photos) of anything important before cleaning up your library.
        </p>
      </section>

      <section>
        <h2>3. Purchases and subscriptions</h2>
        <p>
          Some features require a one-time purchase or a subscription. Prices are shown in the
          App before you buy. Payment is charged to your Apple ID. Subscriptions renew
          automatically unless cancelled at least 24 hours before the end of the current period.
          You can manage or cancel subscriptions in your Apple ID settings. Refunds are handled
          by Apple according to its policies. Your statutory rights remain unaffected.
        </p>
      </section>

      <section>
        <h2>4. Acceptable use</h2>
        <p>
          Do not reverse engineer, resell or misuse the App or the website, or use them in a way
          that breaks the law or harms others.
        </p>
      </section>

      <section>
        <h2>5. Availability and changes</h2>
        <p>
          We work to keep PicSwipe reliable, but we cannot guarantee that it is always available
          or free of errors. We may update, change or discontinue features. Purchases you have
          already made remain valid for the features they cover as long as the App is offered.
        </p>
      </section>

      <section>
        <h2>6. Liability</h2>
        <p>
          We are liable without limitation for intent and gross negligence, for injury to life,
          body or health, and under the German Product Liability Act. For slight negligence we
          are liable only for breach of essential contractual obligations, limited to the
          typical, foreseeable damage. Otherwise our liability is excluded. In particular, we
          are not liable for the loss of photos or videos that you chose to delete.
        </p>
      </section>

      <section>
        <h2>7. Privacy</h2>
        <p>
          How we handle data is described in our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>

      <section>
        <h2>8. Governing law</h2>
        <p>
          German law applies, excluding the UN Convention on Contracts for the International
          Sale of Goods. If you are a consumer, mandatory consumer protection rules of your
          country of residence remain unaffected.
        </p>
      </section>

      <section>
        <h2>9. Contact</h2>
        <p>
          Questions about these terms: <ProtectedEmail encoded={encodedEmail()} />. Provider details: see
          the <Link href="/imprint">Imprint</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
