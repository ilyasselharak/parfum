import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({ title: "Paramètres", noIndex: true });

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl">Paramètres</h1>
      <p className="text-muted-foreground">Paramètres du site — à implémenter.</p>
    </div>
  );
}
