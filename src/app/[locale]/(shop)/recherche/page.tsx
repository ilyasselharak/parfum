import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({ title: "بحث", description: "ابحث في مجموعتنا من العطور الفاخرة" });

export default function Page() {
  return (
    <div className="container-luxury py-12">
      <h1 className="font-display text-3xl mb-4">بحث</h1>
      <p className="text-muted-foreground">ابحث عن العطر المثالي من مجموعتنا.</p>
    </div>
  );
}
