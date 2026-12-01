import LegalPage, { legalMetadata } from "../../components/layout/LegalPage";
import { ProtectedEmail, ProtectedText } from "../../components/ui/Protected";
import { encodedAddress, encodedEmail, legalName } from "../../lib/legal";

export const metadata = legalMetadata(
  "Privacy Policy",
  "How PicSwipe and picswipe.noahseeger.de handle your data.",
  "/privacy",
);

const mail = <ProtectedEmail encoded={encodedEmail()} />;

export default function PrivacyPage() {
  const address = encodedAddress();

  return (
    <LegalPage
      page="privacy"
      title="Privacy Policy"
      updated="December 1, 2026"
      intro={
        <p>
          PicSwipe is built so your photos never leave your device. This policy explains what
          data the PicSwipe iOS app (&quot;the App&quot;), the website picswipe.noahseeger.de and
          the tools we use to publish PicSwipe content on social media process, and why.
        </p>
      }
    >
      <section>
        <h2>1. Who is responsible</h2>
        <p>
          Controller within the meaning of the EU General Data Protection Regulation (GDPR):
        </p>
        <p>
          {legalName}
          <br />
          {address ? <ProtectedText encoded={address} /> : null}
          Email: {mail}
        </p>
      </section>

      <section>
        <h2>2. Your photos stay on your device</h2>
        <p>
          The App asks for access to your photo library so you can review photos and videos and
          decide which ones to keep or delete. All of this happens locally on your iPhone or
          iPad. We do not upload, copy, analyse on a server or otherwise receive your photos,
          videos or their metadata.
        </p>
        <p>
          Your sorting progress (for example which items you already reviewed or marked for
          deletion) and your settings are stored only on your device. Deleting the App removes
          this data. Photos you delete are moved to the &quot;Recently Deleted&quot; album of the
          Photos app by iOS, where they can be restored for a limited time.
        </p>
        <p>You can change or revoke photo access at any time in the iOS Settings app.</p>
      </section>

      <section>
        <h2>3. In-app purchases (RevenueCat)</h2>
        <p>
          Purchases and subscriptions are processed by Apple through the App Store. We never
          see your payment details. To check which purchases are active, the App uses
          RevenueCat (RevenueCat, Inc., USA). RevenueCat receives a random, anonymous app user
          ID generated on your device, your purchase and subscription history from Apple, and
          basic technical data (such as App version, iOS version, country/storefront and IP
          address). We do not link this to your name or email address.
        </p>
        <p>
          Legal basis: performance of a contract (Art. 6(1)(b) GDPR). Data transfers to the USA
          are based on the EU-U.S. Data Privacy Framework and/or Standard Contractual Clauses.
          See <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">RevenueCat&apos;s privacy policy</a>.
        </p>
      </section>

      <section>
        <h2>4. No tracking and no ads</h2>
        <p>
          The App contains no advertising, no third-party analytics and no cross-app tracking.
          We do not sell or share personal data for advertising. Apple may provide us with
          aggregated, anonymous App Store statistics and crash reports if you have enabled
          sharing with developers in your device settings.
        </p>
      </section>

      <section>
        <h2>5. Website</h2>
        <p>
          The website is hosted by Netlify, Inc. (USA). When you visit it, the server
          automatically processes technical data such as your IP address, date and time, the
          requested page and your browser&apos;s user agent in order to deliver the site and
          keep it secure (Art. 6(1)(f) GDPR). These logs are deleted by the host after a short
          period. All fonts and images are served from our own domain, so no data is sent to
          third parties such as Google when you load the site. The website does not use cookies,
          analytics or tracking.
        </p>
      </section>

      <section>
        <h2>6. Our social media accounts and publishing tools</h2>
        <p>
          We publish videos and posts about PicSwipe on our own social media accounts (for
          example TikTok). To schedule these posts we use a self-hosted publishing tool that we
          connect to our own accounts via the platforms&apos; official login and posting
          interfaces (such as TikTok Login Kit and Content Posting API). This tool is used only
          by us. It stores the access tokens and basic profile information (account name and
          avatar) of our own accounts and the content we publish. It does not collect or store
          data about other users of those platforms.
        </p>
        <p>
          If you contact us or interact with our posts on a social network, that network
          processes your data under its own privacy policy.
        </p>
      </section>

      <section>
        <h2>7. Contacting us</h2>
        <p>
          If you email us, we use your email address and message only to answer your request
          (Art. 6(1)(b) or (f) GDPR) and delete them when they are no longer needed.
        </p>
      </section>

      <section>
        <h2>8. Children</h2>
        <p>
          The App is not directed at children under 13 and we do not knowingly collect personal
          data from children.
        </p>
      </section>

      <section>
        <h2>9. Your rights</h2>
        <p>
          Under the GDPR you have the right to access, rectification, erasure, restriction of
          processing, data portability and to object to processing based on legitimate
          interests. You can also lodge a complaint with a data protection supervisory
          authority, for example the State Commissioner for Data Protection of
          Baden-Württemberg. To exercise your rights, contact {mail}.
        </p>
      </section>

      <section>
        <h2>10. Changes</h2>
        <p>
          We may update this policy when the App or our services change. The current version is
          always available at picswipe.noahseeger.de/privacy.
        </p>
      </section>
    </LegalPage>
  );
}
