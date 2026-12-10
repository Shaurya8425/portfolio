export default function Footer() {
  return (
    <footer className='site-footer text-sm text-[var(--muted)] flex justify-between'>
      <span>© {new Date().getFullYear()} Shaurya Yadav</span>
      <span>Built with curiosity + caffeine.</span>
    </footer>
  );
}
