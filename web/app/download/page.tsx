import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Callout } from "@/components/Callout";
import { DownloadCTA } from "@/components/DownloadCTA";
import { pageMeta } from "@/lib/meta";
import { PLAY_URL } from "@/lib/stores";

export const metadata = pageMeta({
  slug: "download",
  title: "Download the app",
  description: PLAY_URL
    ? "Download BolCash on Google Play."
    : "Request a founding distributor demo for Bolcash.",
});

export default function Download() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Download", href: "/download/" },
        ]}
      />
      <h1 className="mt-2 text-3xl font-bold md:text-4xl">Download BolCash</h1>
      <p className="mt-3 text-lg text-muted">
        {PLAY_URL
          ? "Open this page on your phone and tap the Google Play button. Or scan the QR code from another phone. You can also share this page on WhatsApp with other shop owners."
          : "Request a founding distributor demo. Start with a 7-day parallel run on one beat — paper and Tally continue. You can also share this page on WhatsApp with other distributors."}
      </p>

      <div className="mt-6">
        {!PLAY_URL && (
          <Callout tone="warning" title="Founding distributor demo">
            Request a demo below and we will plan your parallel run.
          </Callout>
        )}
      </div>

      <DownloadCTA slug="download" title="Download BolCash" />
    </>
  );
}
