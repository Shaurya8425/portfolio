import Link from "next/link";

export default function NotFound() {
  return (
    <div className='page-content page-not-found'>
      <section className='page-section'>
        <p className='eyebrow mb-3'>404</p>
        <h1 className='text-5xl font-black tracking-tight'>Page not found.</h1>
        <Link href='/' className='mt-6 inline-block text-sm font-bold underline underline-offset-4'>
          Return home
        </Link>
      </section>
    </div>
  );
}
