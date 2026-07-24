import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <div dir="rtl" lang="ar" className="min-h-screen">
      <NextIntlClientProvider locale="ar" messages={messages}>
        {children}
      </NextIntlClientProvider>
    </div>
  );
}
