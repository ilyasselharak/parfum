import { generateMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata = generateMetadata({ title: "من نحن", description: "اكتشف قصة ميزون بارفان ماروك" });

export default function Page() {
  return (
    <div className="container-luxury py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-medium mb-6">من نحن</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed mb-12">
          <p>
            مرحبًا بكم في {SITE_CONFIG.name}، وجهتكم الممتازة للعطور الفاخرة في المغرب.
            نختار بعناية أشهر دور العطور من جميع أنحاء العالم.
          </p>
          <p>
            مهمتنا هي جعل أفخم العطور في متناول الجميع، مع ضمان
            أصالة كل منتج. كل زجاجة نبيعها أصلية 100%.
          </p>
        </div>

        <h2 className="font-display text-2xl font-medium mb-6">اتصل بنا</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-ivory dark:bg-black-800">
            <MapPin className="w-5 h-5 text-gold mb-2" />
            <h3 className="font-medium text-sm mb-1">العنوان</h3>
            <p className="text-sm text-muted-foreground">{SITE_CONFIG.address}</p>
          </div>
          <div className="p-4 rounded-xl bg-ivory dark:bg-black-800">
            <Phone className="w-5 h-5 text-gold mb-2" />
            <h3 className="font-medium text-sm mb-1">الهاتف</h3>
            <p className="text-sm text-muted-foreground">{SITE_CONFIG.phones.join(" / ")}</p>
          </div>
          <div className="p-4 rounded-xl bg-ivory dark:bg-black-800">
            <Mail className="w-5 h-5 text-gold mb-2" />
            <h3 className="font-medium text-sm mb-1">البريد الإلكتروني</h3>
            <p className="text-sm text-muted-foreground">{SITE_CONFIG.email}</p>
          </div>
          <div className="p-4 rounded-xl bg-ivory dark:bg-black-800">
            <Clock className="w-5 h-5 text-gold mb-2" />
            <h3 className="font-medium text-sm mb-1">ساعات العمل</h3>
            <p className="text-sm text-muted-foreground">الإثنين - السبت: 9:00 - 21:00</p>
          </div>
        </div>
      </div>
    </div>
  );
}
