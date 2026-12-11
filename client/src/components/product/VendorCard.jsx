import { Link } from 'react-router';
import { Store } from 'lucide-react';
import { useGetVendor } from '../../queries/user.queries';

export function VendorCard({ vendorId }) {
  const { data: vendor, isLoading, isError } = useGetVendor(vendorId);

  if (isLoading) return <div className="h-12 w-48 animate-pulse rounded-lg bg-[#EEF2EC]" />;
  if (isError) return <p className="text-sm text-gray-500">Vendor info unavailable.</p>;
  if (!vendor) return null;

  const fullName = [vendor.firstName, vendor.lastName].filter(Boolean).join(' ');

  return (
    <Link
      to={`/user/${vendorId}`}
      className="flex w-fit items-center gap-3 rounded-lg border border-[#3D5A45]/20 px-3 py-2 transition-colors hover:border-[#3D5A45] hover:bg-[#3D5A45]/5"
    >
      <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-[#EEF2EC] text-[#3D5A45]">
        {vendor.avatar ? (
          <img src={vendor.avatar} alt="" className="h-full w-full object-cover" />
        ) : (
          <Store size={20} />
        )}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-xs text-gray-500">Sold by</span>
        <span className="font-semibold text-[#3D5A45]">{fullName ?? `Vendor #${vendorId}`}</span>
      </span>
    </Link>
  );
}
