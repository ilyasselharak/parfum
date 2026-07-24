import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({ title: "حسابي", description: "إدارة حسابك في نميرا بيور بارفيم" });

export default function Page() {
  return (
    <div className="container-luxury py-12">
      <h1 className="font-display text-3xl mb-4">حسابي</h1>
      <p className="text-muted-foreground">سجل الدخول أو أنشئ حساباً للوصول إلى طلباتك، مفضلاتك وعناوينك.</p>
    </div>
  );
}
