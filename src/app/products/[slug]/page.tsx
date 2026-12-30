import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Enquiry } from "@/components/enquiry";
import { products } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.short,
    alternates: { canonical: `/products/${slug}` },
    openGraph: { title: product.title, description: product.short, images: [product.image] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <main className="product">
      <section className="product-hero">
        <Image src={product.banner} alt="" fill preload sizes="100vw" />
        <div className="wrap">
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products">Products</Link></nav>
          <h1>{product.title}</h1>
          <p>{product.short}</p>
          <a className="btn accent" href="#contact">Get a quote</a>
        </div>
      </section>

      <section className="intro">
        <div className="wrap">
          <h2 data-words>{product.intro[0]}</h2>
          <div className="intro-row">
            <div className="intro-photo" data-clip>
              <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 900px) 92vw, 55vw" data-drift />
            </div>
            <div data-rise>
              <p>{product.intro[1]}</p>
              {product.trade && (
                <dl>
                  {product.trade.map((t) => (
                    <div key={t.label}><dt>{t.label}</dt><dd>{t.value}</dd></div>
                  ))}
                </dl>
              )}
              <a className="btn blue" href="#contact">Ask for a price</a>
            </div>
          </div>
        </div>
      </section>

      <section className="properties" style={{ background: product.ground, color: product.ink }}>
        <div className="wrap">
          <h2 data-title>What it does well</h2>
          <dl data-reveal>
            {product.properties.map((x) => <div key={x.name}><dt>{x.name}</dt><dd>{x.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="grades">
        <div className="wrap">
          <h2 data-title>{product.gradesTitle}</h2>
          <dl data-reveal>
            {product.grades.map((g) => <div key={g.name}><dt>{g.name}</dt><dd>{g.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="used">
        <div className="wrap">
          <h2 data-title>Used in</h2>
          <ul data-reveal>{product.uses.map((u) => <li key={u}>{u}</li>)}</ul>
        </div>
      </section>

      <Enquiry product={product.name} />

      <section className="lineup">
        <div className="wrap">
          <h2 data-title>Other compounds</h2>
          <div className="panels" data-reveal>
            {products.filter((p) => p !== product).map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`}>
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 92vw, 640px" />
                <h3>{p.name}</h3>
                <div><p>{p.short}</p><span>View details</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
