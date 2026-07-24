import { generateMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/constants";
import { Shield, Eye, Database, Cookie, Share2, Lock, Trash2, Mail } from "lucide-react";

export const metadata = generateMetadata({ title: "سياسة الخصوصية", description: `سياسة الخصوصية لـ ${SITE_CONFIG.name}. اكتشف كيف نحمي بياناتك الشخصية.` });

const sections = [
  {
    icon: <Shield className="w-5 h-5 text-gold" />,
    title: "1. المسؤول عن معالجة البيانات",
    content: `المسؤول عن معالجة البيانات هو ${SITE_CONFIG.name}، الكائن في ${SITE_CONFIG.address}. نحن ملتزمون بحماية سرية معلوماتك الشخصية وفقًا للقانون المغربي 09-08 المتعلق بحماية الأشخاص الطبيعيين فيما يتعلق بمعالجة البيانات ذات الطابع الشخصي.`,
  },
  {
    icon: <Eye className="w-5 h-5 text-gold" />,
    title: "2. البيانات التي يتم جمعها",
    content: "نقوم بجمع البيانات التالية أثناء تصفحك وطلباتك: الاسم، الاسم العائلي، البريد الإلكتروني، رقم الهاتف، عنوان التوصيل، سجل الطلبات، وتفضيلات العطور. يتم جمع هذه البيانات مباشرة منك عند تقديم الطلب أو الاشتراك في نشرتنا البريدية.",
  },
  {
    icon: <Database className="w-5 h-5 text-gold" />,
    title: "3. أغراض المعالجة",
    content: "تُستخدم بياناتك من أجل: معالجة وتسليم طلباتك، إرسال التأكيدات والتحديثات إليك، تحسين خدمة العملاء لدينا، تقديم عروض مخصصة لك (بموافقتك)، والامتثال لالتزاماتنا القانونية والضريبية.",
  },
  {
    icon: <Cookie className="w-5 h-5 text-gold" />,
    title: "4. ملفات تعريف الارتباط",
    content: "يستخدم موقعنا ملفات تعريف الارتباط الأساسية لتشغيل المتجر (سلة التسوق، جلسة المستخدم) وملفات تعريف الارتباط التحليلية لفهم كيفية استخدامك لموقعنا. يمكنك التحكم في استخدام ملفات تعريف الارتباط عبر إعدادات المتصفح الخاص بك. قد يؤثر رفض ملفات تعريف الارتباط الأساسية على حسن سير بعض الوظائف.",
  },
  {
    icon: <Share2 className="w-5 h-5 text-gold" />,
    title: "5. مشاركة البيانات",
    content: "لا يتم أبدًا بيع بياناتك الشخصية لأطراف ثالثة. قد تتم مشاركتها مع شركائنا في التوصيل (شركات النقل) ومزودي خدمات الدفع، فقط في الحدود اللازمة لتنفيذ طلبك. يلتزم هؤلاء الشركاء تعاقديًا باحترام سرية بياناتك.",
  },
  {
    icon: <Lock className="w-5 h-5 text-gold" />,
    title: "6. أمن البيانات",
    content: "نقوم بتنفيذ جميع التدابير التقنية والتنظيمية المناسبة لضمان مستوى أمن يتناسب مع المخاطر. يتم تخزين بياناتك على خوادم آمنة، لا يمكن الوصول إليها إلا من قبل الموظفين المصرح لهم. يتم تشفير المعاملات عبر بروتوكول SSL/TLS.",
  },
  {
    icon: <Trash2 className="w-5 h-5 text-gold" />,
    title: "7. الاحتفاظ بالبيانات",
    content: "يتم الاحتفاظ ببياناتك الشخصية للمدة اللازمة لتحقيق الأغراض التي تم جمعها من أجلها، وهي: 5 سنوات للبيانات المحاسبية والضريبية وفقًا للقانون، و3 سنوات بعد آخر اتصال لك للبيانات التسويقية. بعد انقضاء هذه المدد، يتم حذف بياناتك أو إخفاء هويتها.",
  },
  {
    icon: <Mail className="w-5 h-5 text-gold" />,
    title: "8. حقوقك",
    content: "وفقًا للقانون 09-08، لديك حق الوصول والتصحيح والاعتراض وحذف بياناتك الشخصية. يمكنك أيضًا طلب تقييد المعالجة أو قابلية نقل بياناتك. لممارسة هذه الحقوق، اتصل بنا عبر البريد الإلكتروني أو البريد العادي. نحن ملتزمون بالرد عليك في غضون 30 يومًا.",
  },
];

export default function Page() {
  return (
    <div className="container-luxury py-12 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-medium mb-4">سياسة الخصوصية</h1>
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
            لأي استفسار بخصوص سياسة الخصوصية الخاصة بنا أو لممارسة حقوقك، اتصل بنا عبر البريد الإلكتروني على {SITE_CONFIG.email}
            {' '}أو عبر الهاتف على {SITE_CONFIG.phones.join(" / ")}.
          </p>
        </div>
      </div>
    </div>
  );
}
