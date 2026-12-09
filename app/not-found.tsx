import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow text-forest/40">404</p>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-tight">
        This page went missing
        <br /> from the pack.
      </h1>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-forest/55">
        The link may be old, or the flavour may have sold out. The rest of the range is still here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn btn-primary">Shop all flavours</Link>
        <Link href="/" className="btn btn-outline">Back home</Link>
      </div>
    </div>
  );
}
