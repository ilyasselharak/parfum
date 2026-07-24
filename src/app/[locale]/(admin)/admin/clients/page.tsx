import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({ title: "Clients", noIndex: true });

export default function AdminClientsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl">Clients</h1>
      <p className="text-muted-foreground">Gestion des clients — à implémenter avec le backend.</p>
    </div>
  );
}
