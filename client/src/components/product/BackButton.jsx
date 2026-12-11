import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="flex w-fit items-center gap-1 text-sm font-medium text-[#3D5A45] hover:underline"
    >
      <ArrowLeft size={18} />
      Back
    </button>
  );
}
