import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getUsers,
  setSearchQuery,
  setSelectedDepartment,
} from '../redux/UserSlice';
import UserCard from '../components/UserCard';

export default function Home() {
  const dispatch = useDispatch();
  const {
    users = [],
    status,
    error,
    searchQuery,
    selectedDepartment,
  } = useSelector((state) => state.users);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(getUsers());
    }
  }, [dispatch, status]);

  const departments = useMemo(() => {
    const depts = users.map((u) => u.company?.department).filter(Boolean);
    return ['All', ...new Set(depts)];
  }, [users]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      const matchesSearch =
        !query ||
        fullName.includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.company?.title?.toLowerCase().includes(query);
      const matchesDept =
        selectedDepartment === 'All' ||
        user.company?.department === selectedDepartment;
      return matchesSearch && matchesDept;
    });
  }, [users, searchQuery, selectedDepartment]);

  const handleResetFilters = () => {
    dispatch(setSearchQuery(''));
    dispatch(setSelectedDepartment('All'));
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Page Intro */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
            Organization
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
            Team Directory
          </h1>
        </div>

        <p className="text-xs text-zinc-400">
          Showing <span className="text-zinc-100 font-medium">{filteredUsers.length}</span> of{' '}
          <span className="text-zinc-100 font-medium">{users.length}</span> members
        </p>
      </div>

      {/* Department Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {departments.map((dept) => {
          const active = selectedDepartment === dept;
          return (
            <button
              key={dept}
              type="button"
              onClick={() => dispatch(setSelectedDepartment(dept))}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                active
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'bg-zinc-900/70 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-100'
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      {/* States */}
      {status === 'loading' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-36 rounded-2xl bg-zinc-900/50 border border-zinc-800/60 animate-pulse"
            />
          ))}
        </div>
      )}

      {status === 'failed' && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-10 text-center space-y-2">
          <p className="text-sm text-zinc-200 font-medium">Couldn&apos;t load directory</p>
          <p className="text-xs text-zinc-500">{error || 'Please try again shortly.'}</p>
        </div>
      )}

      {status === 'succeeded' && filteredUsers.length === 0 && (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-12 text-center space-y-3">
          <p className="text-sm text-zinc-300">No team members match your current filters.</p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-1.5 rounded-full bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-zinc-200 transition"
          >
            Reset filters
          </button>
        </div>
      )}

      {status === 'succeeded' && filteredUsers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}