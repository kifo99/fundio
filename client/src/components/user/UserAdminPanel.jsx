export function UserAdminPanel({ user }) {
  console.log('Admin view for user', user);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-24">
      <p className="text-lg font-semibold text-[#B78449]">
        Admin view (temporary) for user #{user.id}
      </p>
    </div>
  );
}
