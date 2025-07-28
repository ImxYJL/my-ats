import Loader from "./Loader";

interface LoadingContentProps {
  width?: string;
  height?: string;
  className?: string;
}

const LoadingContent = ({ width = "100%", height = "200px", className = "" }: LoadingContentProps) => {
  return (
    <div
      className={`flex flex-col items-center justify-center ${className}`}
      style={{ width, height }}
    >
      <Loader />
      <p className="mt-4 text-sm text-gray-500">불러오는 중...</p>
    </div>
  );
};

export default LoadingContent;
