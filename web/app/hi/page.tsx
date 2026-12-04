import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  slug: "hi",
  title: "छोटे FMCG डिस्ट्रीब्यूटरों के लिए खाता ऐप",
  description:
    "BolCash छोटे FMCG डिस्ट्रीब्यूटरों के लिए खाता ऐप है: हर बीट का अलग खाता, वसूली और रोज़ का हिसाब।",
});

// Hindi home page: hero only. Have a native speaker review before launch.
export default function HindiHome() {
  return (
    <div lang="hi">
      <Badge tone="accent">जल्द आ रहा है</Badge>
      <h1 className="mt-3 text-3xl font-bold md:text-4xl">
        अपने बीट का खाता और रोज़ का हिसाब अपने फ़ोन पर रखें
      </h1>
      <p className="mt-3 text-lg text-muted">
        BolCash छोटे FMCG डिस्ट्रीब्यूटरों के लिए एक मोबाइल ऐप है। हर बीट का अलग खाता रखिए, रिटेलर
        से वसूली बिल के साथ लिखिए, और दिन के अंत में नकद, UPI और उधार का हिसाब मिलाइए।
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button href="/#waitlist">वेटलिस्ट में जुड़ें</Button>
        <Button href="/features/" variant="outline">
          फ़ीचर देखें (English)
        </Button>
      </div>
    </div>
  );
}
