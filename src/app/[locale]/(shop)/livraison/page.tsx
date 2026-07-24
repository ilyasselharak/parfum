import { generateMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/constants";
import { Truck, Package, Clock, Shield, MapPin, CreditCard } from "lucide-react";

export const metadata = generateMetadata({ title: "التوصيل", description: `توصيل سريع في المغرب خلال 24 إلى 48 ساعة. ${SITE_CONFIG.name} يوصل عطوركم في جميع أنحاء المغرب.` });

const deliveryInfo = [
  {
    icon: <Clock className="w-5 h-5 text-gold" />,
    title: "مدة التوصيل",
    items: [
      "الدار البيضاء، الرباط، مراكش: 24 ساعة",
      "باقي مدن المغرب: 24 إلى 48 ساعة",
      "توصيل سريع متوفر عند الطلب",
    ],
  },
  {
    icon: <Truck className="w-5 h-5 text-gold" />,
    title: "رسوم التوصيل",
    items: [
      "توصيل مجاني عند شراء بقيمة 400 درهم أو أكثر",
      "رسوم ثابتة 30 درهمًا لأي طلب",
      "توصيل سريع: 50 درهمًا",
    ],
  },
  {
    icon: <MapPin className="w-5 h-5 text-gold" />,
    title: "مناطق التوصيل",
    items: [
      "نوصل في جميع أنحاء المغرب",
      "المناطق النائية: 48 إلى 72 ساعة",
    ],
  },
  {
    icon: <Package className="w-5 h-5 text-gold" />,
    title: "التغليف",
    items: [
      "تغليف فاخر وآمن",
      "صندوق هدايا متوفر عند الطلب",
      "كل زجاجة محمية بشكل فردي",
    ],
  },
  {
    icon: <Shield className="w-5 h-5 text-gold" />,
    title: "تتبع الطلب",
    items: [
      "رقم التتبع مرسل عبر الرسائل القصيرة والبريد الإلكتروني",
      "تتبع في الوقت الفعلي لطلبك",
      "خدمة العملاء متاحة 7 أيام في الأسبوع",
    ],
  },
  {
    icon: <CreditCard className="w-5 h-5 text-gold" />,
    title: "الدفع عند التوصيل",
    items: [
      "الدفع نقدًا عند الاستلام",
      "الدفع بالبطاقة البنكية مقبول",
      "فاتورة مرفقة مع كل طلب",
    ],
  },
];

export default function Page() {
  return (
    <div className="container-luxury py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-medium mb-4">التوصيل</h1>
        <p className="text-muted-foreground text-lg mb-10">
          في {SITE_CONFIG.name}، نوصل عطوركم في أقرب وقت ممكن، في جميع أنحاء المغرب.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {deliveryInfo.map((section) => (
            <div key={section.title} className="p-6 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
              <div className="flex items-center gap-3 mb-4">
                {section.icon}
                <h2 className="font-display text-lg font-medium">{section.title}</h2>
              </div>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-gold mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-xl bg-gold/5 border border-gold/20">
          <h2 className="font-display text-lg font-medium mb-3">ضمان التوصيل</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            يلتزم {SITE_CONFIG.name} بتوصيل طلبك في الآجال المعلنة.
            في حالة تأخر استثنائي، سيتصل بك فريق خدمة العملاء لدينا فورًا.
            جميع طرودنا مؤمنة، ونضمن استردادًا كاملاً في حالة الفقدان أو التلف.
          </p>
        </div>
      </div>
    </div>
  );
}
