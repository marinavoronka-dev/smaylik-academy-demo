import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

const title = "Смайлик Академия — детский интеллект-клуб в Ижевске";
const description = "Демонстрационная главная страница детского интеллект-клуба «Смайлик Академия» в Ижевске с подбором занятий по возрасту.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  openGraph: { title, description, locale: "ru_RU", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
