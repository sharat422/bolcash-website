import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BusinessTile } from "@/components/BusinessTile";
import { Callout } from "@/components/Callout";
import { DownloadCTA } from "@/components/DownloadCTA";
import { LastUpdated } from "@/components/LastUpdated";
import { pageMeta } from "@/lib/meta";
import { getPages } from "@/lib/pages";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPages().find((x) => x.slug === slug);
  if (!p) notFound();
  return pageMeta({ slug, title: p.title, description: p.description });
}

export default async function SitePage({ params }: Props) {
  const { slug } = await params;
  const all = getPages();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = all.filter((x) => x.slug !== slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: p.title, href: `/${p.slug}/` },
        ]}
      />
      <h1 className="mt-2 text-3xl font-bold md:text-4xl">{p.title}</h1>
      <p className="mt-3 text-lg text-muted">{p.description}</p>
      <div className="mt-2">
        <LastUpdated date={p.updated} />
      </div>

      {!p.reviewed && (
        <div className="mt-4">
          <Callout tone="warning" title="Draft">
            {p.draftNote}
          </Callout>
        </div>
      )}

      {p.slug === "privacy" && (
        <section
          id="delete-account"
          aria-labelledby="delete-heading"
          className="mt-6 scroll-mt-24 rounded-md border border-line bg-surface-2 p-4"
        >
          <h2 id="delete-heading" className="text-xl font-bold">
            Delete your BolCash account and data
          </h2>
          <p className="mt-2">
            You can request deletion without signing in or reinstalling the app. Email
            privacy@bolcash.com with the subject “Delete my BolCash account”. Ask how to verify your
            account. Never send an OTP, PIN, bank statement or identity document by email.
          </p>
          <a
            className="mt-3 inline-flex min-h-11 items-center rounded-md bg-primary px-4 py-2 font-semibold text-on-primary"
            href="mailto:privacy@bolcash.com?subject=Delete%20my%20BolCash%20account&amp;body=Please%20delete%20my%20BolCash%20account%20and%20associated%20data.%20How%20can%20I%20verify%20ownership%3F"
          >
            Request deletion by email
          </a>
          <p className="mt-4">
            <strong>In the app</strong> go to Settings → Business &amp; account → Delete my account.
            Type <strong>DELETE MY ACCOUNT</strong> and confirm.
          </p>
          <p className="mt-2">
            Deletion is permanent. Export any records you need first. Deleting an owner account
            removes its businesses and their records, including ledgers, customer details and
            transactions. Deleting a staff account removes its access to businesses owned by others.
            Those businesses keep their records. See Data retention below for details.
          </p>
        </section>
      )}

      {p.sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-2xl font-bold">{s.heading}</h2>
          {s.paragraphs.map((t) => (
            <p key={t} className="mt-2">
              {t}
            </p>
          ))}
        </section>
      ))}

      <section className="mt-10">
        <h2 className="text-2xl font-bold">More about BolCash</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <BusinessTile key={o.slug} name={o.title} href={`/${o.slug}/`} />
          ))}
        </div>
      </section>

      <DownloadCTA slug={p.slug} title={p.title} />
    </>
  );
}
