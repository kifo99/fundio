import { BadgeCheck, Store } from 'lucide-react';

export function UserHeader({ user }) {
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ') || `User #${user.id}`;
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
    : null;

  return (
    <header className="flex items-center gap-5 border-b-2 border-[#807e7e]/40 pb-6">
      <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full bg-[#EEF2EC] text-[#3D5A45]">
        {user.avatar ? (
          <img src={user.avatar} alt="" className="h-full w-full object-cover" />
        ) : (
          <Store size={32} />
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="flex items-center gap-2 text-3xl font-bold text-[#3D5A45]">
          {fullName}
          {user.isVerified && (
            <BadgeCheck size={24} className="text-[#B78449]" aria-label="Verified" />
          )}
        </h1>
        {memberSince && <p className="text-sm text-gray-500">Member since {memberSince}</p>}
        {user.bio && <p className="max-w-prose text-gray-700">{user.bio}</p>}
      </div>
    </header>
  );
}
