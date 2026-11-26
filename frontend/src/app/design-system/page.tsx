import type { Metadata } from "next";
import { Heart, Scale, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Price } from "@/components/ui/price";

export const metadata: Metadata = { title: "Дизайн-система", robots: { index: false } };

const palette = [
  { name: "Porcelain", hex: "#F5F5F3", cls: "bg-porcelain", note: "фон сторінки" },
  { name: "Paper", hex: "#FFFFFF", cls: "bg-paper", note: "картки, поля" },
  { name: "Graphite", hex: "#1C1C1E", cls: "bg-graphite", note: "текст, кнопки" },
  { name: "Ink", hex: "#0A0A0B", cls: "bg-ink", note: "хедер, футер" },
  { name: "Slate", hex: "#636369", cls: "bg-slate", note: "другорядний текст" },
  { name: "Hairline", hex: "#DFDFDB", cls: "bg-hairline", note: "межі" },
  { name: "Steel", hex: "#2C6A97", cls: "bg-steel", note: "акцент" },
  { name: "Sale", hex: "#C23B2E", cls: "bg-sale", note: "знижки" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-hairline py-12">
      <h2 className="mb-8 font-serif text-display-md">{title}</h2>
      {children}
    </section>
  );
}

export default function DesignSystem() {
  return (
    <>
      <header className="bg-ink py-6 text-white">
        <div className="shell"><Logo variant="metal" /></div>
      </header>

      <main className="shell py-16">
        <h1 className="max-w-3xl font-serif text-display-xl">Дизайн-система LOKYNEX</h1>
        <p className="mt-5 max-w-xl text-lg text-slate">
          Нейтральна палітра, одна акцентна барва, малі радіуси та сувора типографіка.
          Усе, що бачить покупець, збирається з цих елементів.
        </p>

        <Section title="Логотип">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="grid h-44 place-items-center rounded-md bg-ink text-white"><Logo variant="metal" size="lg" /></div>
            <div className="grid h-44 place-items-center rounded-md border border-hairline bg-paper"><Logo size="lg" /></div>
            <div className="grid h-44 place-items-center rounded-md bg-graphite text-porcelain"><Logo size="lg" withWordmark={false} /></div>
          </div>
        </Section>

        <Section title="Колір">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {palette.map((c) => (
              <div key={c.name}>
                <div className={`${c.cls} h-20 rounded-md border border-hairline`} />
                <p className="mt-2 text-sm font-medium">{c.name}</p>
                <p className="text-sm text-slate">{c.hex} · {c.note}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Типографіка">
          <div className="space-y-6">
            <p className="font-serif text-display-lg">iPhone 17 Pro — титан і скло</p>
            <p className="font-sans text-display-md font-semibold">MacBook Air для щоденної роботи</p>
            <p className="max-w-prose text-base leading-relaxed text-slate">
              Основний текст — Onest, заголовки редакційних блоків — Source Serif 4. Обидва шрифти
              підтримують кирилицю, тому українські назви моделей виглядають так само чисто, як і латиниця.
            </p>
          </div>
        </Section>

        <Section title="Кнопки та мітки">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Додати в кошик</Button>
            <Button variant="accent">Купити зараз</Button>
            <Button variant="outline">Порівняти</Button>
            <Button variant="ghost">Скасувати</Button>
            <Button variant="link">Усі характеристики</Button>
            <Button disabled>Немає в наявності</Button>
            <Button variant="outline" size="icon" aria-label="В обране"><Heart size={18} /></Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="new">Новинка</Badge>
            <Badge tone="sale">−12%</Badge>
            <Badge tone="stock">В наявності</Badge>
            <Badge>Офіційна гарантія</Badge>
            <Badge tone="outline">Під замовлення</Badge>
          </div>
        </Section>

        <Section title="Поля та ціна">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <label className="block text-sm font-medium" htmlFor="ds-phone">Телефон</label>
              <Input id="ds-phone" placeholder="+380" inputMode="tel" />
              <label className="block text-sm font-medium" htmlFor="ds-mail">Email з помилкою</label>
              <Input id="ds-mail" defaultValue="name@" aria-invalid="true" />
              <p className="text-sm text-sale">Вкажіть повну адресу, наприклад name@mail.com</p>
            </div>
            <div className="space-y-4">
              <Price price={45999} />
              <Price price={45999} oldPrice={51999} size="lg" />
            </div>
          </div>
        </Section>

        <Section title="Картка товару">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <article className="group rounded-md border border-hairline bg-paper p-4">
              <div className="relative grid aspect-square place-items-center rounded bg-porcelain text-sm text-slate">
                <span>Фото товару</span>
                <Badge tone="outline" className="absolute left-2 top-2 bg-paper">DEMO</Badge>
                <div className="absolute right-2 top-2 flex flex-col gap-1.5">
                  <Button variant="ghost" size="icon" className="h-8 w-8 bg-paper" aria-label="В обране"><Heart size={16} /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 bg-paper" aria-label="Порівняти"><Scale size={16} /></Button>
                </div>
              </div>
              <h3 className="mt-4 line-clamp-2 text-[15px] font-medium">Демо-товар: ноутбук 14″, 16 ГБ / 512 ГБ</h3>
              <Badge tone="stock" className="mt-2">В наявності</Badge>
              <Price price={45999} oldPrice={51999} className="mt-3" />
              <Button className="mt-4 w-full"><ShoppingBag size={17} /> Додати в кошик</Button>
            </article>
          </div>
          <p className="mt-4 text-sm text-slate">Усі товари та ціни тут — демонстраційні. Реальний каталог підключається у Фазі 8.</p>
        </Section>
      </main>
    </>
  );
}
