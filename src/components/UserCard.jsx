import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaBookmark, FaRegBookmark, FaArrowRight } from 'react-icons/fa';
import { toggleSaveUser } from '../redux/UserSlice';

export default function UserCard({ user }) {
  const dispatch = useDispatch();
  const { savedUsers } = useSelector((state) => state.users);
  const isSaved = savedUsers.some((u) => u.id === user.id);

  return (
    <article className="group relative bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 rounded-2xl p-5 flex flex-col justify-between gap-5 transition-all duration-200">
      {/* Top Row: Avatar + Save */}
      <div className="flex items-start justify-between gap-3">
        <Link to={`/user/${user.id}`} className="flex items-center gap-3.5 min-w-0">
          <img
            src={user.image}
            alt={`${user.firstName} ${user.lastName}`}
            className="w-12 h-12 rounded-full object-cover bg-zinc-800 ring-1 ring-zinc-700/80 shrink-0"
          />
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-zinc-100 truncate group-hover:text-white transition">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-xs text-zinc-400 truncate mt-0.5">
              {user.company?.title || 'Team Member'}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => dispatch(toggleSaveUser(user))}
          aria-label={isSaved ? 'Remove from saved' : 'Save contact'}
          className={`p-2 rounded-full transition shrink-0 ${
            isSaved
              ? 'bg-zinc-100 text-zinc-950'
              : 'text-zinc-500 hover:text-zinc-100 hover:bg-zinc-800'
          }`}
        >
          {isSaved ? <FaBookmark className="text-xs" /> : <FaRegBookmark className="text-xs" />}
        </button>
      </div>

      {/* Meta */}
      <div className="space-y-1.5 text-xs">
        <p className="text-zinc-500 truncate">{user.email}</p>
        <div className="flex items-center justify-between pt-2 border-t border-zinc-800/70">
          <span className="px-2.5 py-0.5 rounded-full bg-zinc-800/70 text-zinc-300 text-[11px] font-medium">
            {user.company?.department || 'General'}
          </span>
          <Link
            to={`/user/${user.id}`}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 group-hover:text-zinc-100 transition"
          >
            Profile <FaArrowRight className="text-[9px]" />
          </Link>
        </div>
      </div>
    </article>
  );
}