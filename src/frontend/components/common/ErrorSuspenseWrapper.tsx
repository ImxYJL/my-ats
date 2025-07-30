import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { Suspense, type ReactNode } from "react";
import type { FallbackProps } from "react-error-boundary";
import { ErrorBoundary } from "react-error-boundary";

interface Props {
  children: ReactNode;
  errorFallback?: (props: FallbackProps) => ReactNode;
  suspenseFallback?: ReactNode;
}

const DefaultFallback = ({ error }: FallbackProps) => (
  <div>에러 발생: {error.message}</div>
);

const ErrorSuspenseWrapper = ({
  children,
  errorFallback,
  suspenseFallback,
}: Props) => {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          fallbackRender={errorFallback ?? DefaultFallback}
        >
          <Suspense fallback={suspenseFallback}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
};

export default ErrorSuspenseWrapper;
