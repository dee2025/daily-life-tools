import Link from "next/link";

export const metadata = { title: "Page Not Found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <span>404</span>
      <h1>This page could not be found.</h1>
      <p>The address may be incorrect or the page may have moved. Choose a tool below or return to the homepage.</p>
      <div><Link href="/">Browse all tools</Link><Link href="/notepad">Open online notepad</Link></div>
    </main>
  );
}
