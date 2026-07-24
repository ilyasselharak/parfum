"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle, AlertCircle, Instagram, Facebook, Music2, Youtube } from "lucide-react";
import { toast } from "sonner";

const socialIcons: Record<string, React.ReactNode> = {
  instagram: <Instagram className="w-5 h-5" />,
  facebook: <Facebook className="w-5 h-5" />,
  tiktok: <Music2 className="w-5 h-5" />,
  youtube: <Youtube className="w-5 h-5" />,
};

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("يرجى ملء الحقول الإلزامية");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "خطأ");
      setSubmitted(true);
      toast.success("تم إرسال الرسالة بنجاح");
    } catch (err: any) {
      toast.error(err.message || "خطأ أثناء الإرسال");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-black-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-rose-gold/20" />
        </div>
        <div className="container-luxury relative py-16 md:py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-5 h-5 text-gold" />
              <span className="text-gold text-sm uppercase tracking-widest font-medium">اتصل بنا</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium mb-4">اتصل بنا</h1>
            <p className="text-white/60 text-lg max-w-xl">هل لديك سؤال، طلب خاص أو تبحث عن نصيحة؟ فريقنا في خدمتك.</p>
          </motion.div>
        </div>
      </section>

      <section className="container-luxury py-12 md:py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
                <MapPin className="w-5 h-5 text-gold mb-3" />
                <h3 className="font-medium text-sm mb-1">العنوان</h3>
                <p className="text-sm text-muted-foreground">{SITE_CONFIG.address}</p>
              </div>
              <div className="p-5 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
                <Phone className="w-5 h-5 text-gold mb-3" />
                <h3 className="font-medium text-sm mb-1">الهاتف</h3>
                <div className="text-sm text-muted-foreground space-y-1" dir="ltr">
                  {SITE_CONFIG.phones.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="p-5 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
                <Mail className="w-5 h-5 text-gold mb-3" />
                <h3 className="font-medium text-sm mb-1">البريد الإلكتروني</h3>
                <p className="text-sm text-muted-foreground">{SITE_CONFIG.email}</p>
              </div>
              <div className="p-5 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
                <Clock className="w-5 h-5 text-gold mb-3" />
                <h3 className="font-medium text-sm mb-1">ساعات العمل</h3>
                <div className="text-sm text-muted-foreground space-y-0.5">
                  {Object.entries(SITE_CONFIG.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between gap-2">
                      <span className="capitalize">{day.slice(0, 3)}</span>
                      <span>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="p-5 rounded-xl bg-ivory dark:bg-black-800 border border-beige dark:border-black-700">
              <h3 className="font-medium text-sm mb-3">تابعنا</h3>
              <div className="flex gap-3">
                {Object.entries(SITE_CONFIG.social).map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors">
                    {socialIcons[name] || null}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-black-800 rounded-xl border border-beige dark:border-black-700 p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-emerald" />
                  </div>
                  <h3 className="font-display text-xl mb-2">تم إرسال الرسالة!</h3>
                  <p className="text-muted-foreground mb-6">سنتواصل معك في أقرب وقت ممكن.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                    className="button-gold">إرسال رسالة أخرى</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-xl font-medium mb-2">أرسل لنا رسالة</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">الاسم الكامل *</label>
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3 py-2.5 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                        placeholder="اسمك" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">البريد الإلكتروني *</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3 py-2.5 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                        placeholder="بريدك@example.com" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">رقم الهاتف</label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3 py-2.5 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                        placeholder="+212 6XX-XXXXXX" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">الموضوع</label>
                      <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-3 py-2.5 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold"
                        placeholder="موضوع رسالتك" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">الرسالة *</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3 py-2.5 bg-ivory dark:bg-black-900 rounded-lg border border-beige dark:border-black-700 text-sm focus:outline-none focus:border-gold min-h-[150px] resize-y"
                      placeholder="رسالتك..." />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="button-gold w-full flex items-center justify-center gap-2">
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {submitting ? "جارٍ الإرسال..." : "إرسال الرسالة"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
