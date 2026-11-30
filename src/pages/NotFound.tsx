import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import NavBar from "@/components/NavBar";
import usePageTitle from "@/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <Layout>
      <NavBar />
      <main className="page-center pt-32 pb-24 text-center">
        <h1 className="font-mono text-2xl font-bold text-zinc-100">Page not found</h1>
        <p className="mt-3 text-zinc-400">That page doesn't exist.</p>
        <Link to="/" className="mt-6 inline-block font-mono text-sm text-cyan-400 hover:text-cyan-300 py-2">
          Back to home
        </Link>
      </main>
    </Layout>
  );
}
