import { Link } from 'react-router-dom';
import { FaUsers } from 'react-icons/fa';

export default function PageNotFound() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
      <FaUsers className="mx-auto text-5xl text-zinc-700" />
      <h1 className="text-4xl font-bold tracking-tight text-zinc-100">404</h1>
      <p className="text-zinc-400">Page not found.</p>
      <Link
        to="/"
        className="inline-block bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition"
      >
        Back to Directory
      </Link>
    </main>
  );
}