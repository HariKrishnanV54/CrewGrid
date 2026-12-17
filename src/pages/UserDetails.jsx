import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaArrowLeft,
  FaBookmark,
  FaRegBookmark,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { getUserDetails, toggleSaveUser } from '../redux/UserSlice';

export default function UserDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { users, selectedUser, status, savedUsers } = useSelector((state) => state.users);

  const numericId = Number(id);
  const localUser = users.find((u) => u.id === numericId);
  const user = localUser || (selectedUser?.id === numericId ? selectedUser : null);

  useEffect(() => {
    if (!localUser && id && id !== 'undefined' && !Number.isNaN(numericId)) {
      dispatch(getUserDetails(id));
    }
  }, [dispatch, id, numericId, localUser]);

  if (!user && status === 'loading') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="h-64 rounded-3xl bg-zinc-900/50 border border-zinc-800/60 animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <p className="text-sm text-zinc-400">Member profile not found.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 text-zinc-950 text-xs font-semibold hover:bg-zinc-200 transition"
        >
          <FaArrowLeft className="text-[10px]" /> Back to Directory
        </Link>
      </main>
    );
  }

  const isSaved = savedUsers.some((u) => u.id === user.id);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition"
      >
        <FaArrowLeft className="text-[10px]" /> Back to Directory
      </Link>

      <section className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-zinc-800/80 pb-8">
          <div className="flex items-center gap-5">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover bg-zinc-800 ring-1 ring-zinc-700"
            />
            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                {user.company?.department || 'Team'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-sm text-zinc-400">
                {user.company?.title} · <span className="text-zinc-500">@{user.username}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleSaveUser(user))}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition shrink-0 ${
              isSaved
                ? 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                : 'bg-zinc-100 text-zinc-950 hover:bg-zinc-200'
            }`}
          >
            {isSaved ? <FaBookmark /> : <FaRegBookmark />}
            {isSaved ? 'Saved' : 'Save Contact'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: FaEnvelope, label: 'Email', value: user.email },
            { icon: FaPhone, label: 'Phone', value: user.phone },
            {
              icon: FaBuilding,
              label: 'Company',
              value: `${user.company?.name || '—'} • ${user.company?.department || '—'}`,
            },
            {
              icon: FaMapMarkerAlt,
              label: 'Location',
              value:
                [user.address?.address, user.address?.city, user.address?.state]
                  .filter(Boolean)
                  .join(', ') || '—',
            },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-3.5 bg-zinc-950/60 border border-zinc-800/80 rounded-2xl p-4"
            >
              <span className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 shrink-0 mt-0.5">
                <Icon className="text-xs" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-zinc-500">{label}</p>
                <p className="text-sm text-zinc-200 break-words mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}