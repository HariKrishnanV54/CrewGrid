import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrashAlt, FaArrowLeft } from 'react-icons/fa';
import { clearSavedUsers } from '../redux/UserSlice';
import UserCard from '../components/UserCard';

export default function SavedUsers() {
  const dispatch = useDispatch();
  const { savedUsers } = useSelector((state) => state.users);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
            Bookmarks
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
            Saved Contacts
          </h1>
        </div>

        {savedUsers.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(clearSavedUsers())}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:border-zinc-600 transition self-start sm:self-auto"
          >
            <FaTrashAlt className="text-[10px]" /> Clear all
          </button>
        )}
      </div>

      {savedUsers.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-12 text-center space-y-4">
          <p className="text-sm text-zinc-400">You haven&apos;t saved any team members yet.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 text-zinc-950 text-xs font-semibold hover:bg-zinc-200 transition"
          >
            <FaArrowLeft className="text-[10px]" /> Browse Directory
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}