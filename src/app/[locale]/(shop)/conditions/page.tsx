import { generateMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/constants";
import { Shield, Scale, AlertTriangle, RefreshCw, FileText, Lock } from "lucide-react";

export const metadata = generateMetadata({ title: "الشروط والأحكام", description: `شروط البيع العامة لـ ${SITE_CONFIG.name}. اكتشف سياسات البيع والإرجاع والخصوصية لدينا.` });

const sections = [
  {
    icon: <Scale className="w-5 h-5 text-gold" />,
    title: "1. الغرض",
    content: `تسري شروط البيع العامة هذه على العلاقات التعاقدية بين ${SITE_CONFIG.name} وعميله. أي طلب يستلزم قبول هذه الشروط دون تحفظ.`,
  },
  {
    icon: <FileText className="w-5 h-5 text-gold" />,
    title: "2. الطلبات",
    content: "يتم تأكيد الطلبات بعد التحقق من الدفع أو قبول الدفع عند التسليم. يتم إرسال بريد إلكتروني للتأكيد مع تفاصيل الطلب. نحتفظ بالحق في إلغاء أي طلب في حالة الاشتباه في احتيال أو عدم توفر المنتج.",
  },
  {
    icon: <RefreshCw className="w-5 h-5 text-gold" />,
    title: "3. الإرجاع والاسترداد",
    content: "وفقًا للتشريع المغربي، لديك مهلة 14 يومًا لممارسة حقك في التراجع. يجب إعادة المنتجات في عبوتها الأصلية، غير مفتوحة وفي حالة ممتازة. رسوم الإرجاع على نفقتك. يتم رد المبلغ في غضون 14 يوم عمل بعد استلام الطرد.",
  },
  {
    icon: <Shield className="w-5 h-5 text-gold" />,
    title: "4. الأصالة",
    content: `في ${SITE_CONFIG.name}، نضمن أصالة 100% من منتجاتنا. كل عطر يأتي مباشرة من دور الأزياء الفاخرة أو الموزعين المعتمدين. سيتم رد ثمن أي منتج مزيف بالكامل.`,
  },
  {
    icon: <AlertTriangle className="w-5 h-5 text-gold" />,
    title: "5. المسؤولية",
    content: "صور المنتجات غير تعاقدية. على الرغم من كل العناية المبذولة في إعدادها، قد يوجد اختلاف طفيف في اللون أو العرض التقديمي. أوصافنا مقدمة للإشارة فقط ولا يمكن أن تترتب عليها مسؤوليتنا في حالة الاستخدام غير المناسب للمنتج.",
  },
  {
    icon: <Lock className="w-5 h-5 text-gold" />,
    title: "6. الخصوصية",
    content: "تتم معالجة بياناتك الشخصية بأقصى درجات السرية. تُستخدم فقط في إطار طلبك ولا يتم التنازل عنها أبدًا لأطراف ثالثة. وفقًا للقانون 09-08، لديك حق الوصول إلى بياناتك وتصحيحها وحذفها.",
  },
];

export default function Page() {
  return (
    <div className="container-luxury py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-medium mb-4">شروط البيع العامة</h1>
        <p className="text-muted-foreground mb-10">
          آخر تحديث: يوليو 2026
        </p>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title} className="p-6 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
              <div className="flex items-center gap-3 mb-3">
                {section.icon}
                <h2 className="font-display text-lg font-medium">{section.title}</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 rounded-xl bg-gold/5 border border-gold/20">
          <h2 className="font-display text-lg font-medium mb-2">اتصل بنا</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            لأي استفسار حول شروطنا العامة، يمكنكم الاتصال بنا عبر البريد الإلكتروني على {SITE_CONFIG.email}
            {' '}أو عبر الهاتف على {SITE_CONFIG.phones.join(" / ")}.
          </p>
        </div>
      </div>
    </div>
  );
}
