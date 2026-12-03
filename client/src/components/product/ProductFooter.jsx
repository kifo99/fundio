export function ProductFooter({ productId }) {
  // TODO: fetch reviews for productId once the reviews model exists
  return (
    <footer className="mt-12 border-t-2 border-[#807e7e]/40 pt-6">
      <h2 className="mb-3 text-2xl font-bold text-[#3D5A45]">Reviews</h2>
      <p className="text-gray-500">No reviews yet.</p>
    </footer>
  );
}
