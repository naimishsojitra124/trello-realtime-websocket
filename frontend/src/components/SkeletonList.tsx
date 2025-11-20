const SkeletonList = () => {
  return (
    <div className="w-72 bg-[#0e1111]/40 p-4 rounded-xl animate-pulse">
      <div className="h-5 bg-gray-700/50 rounded mb-4 w-32" />
      <div className="space-y-3">
        <div className="h-10 bg-gray-700/50 rounded" />
        <div className="h-10 bg-gray-700/50 rounded" />
        <div className="h-10 bg-gray-700/50 rounded" />
      </div>
    </div>
  );
};
export default SkeletonList;
