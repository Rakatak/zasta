import type { ReactNode } from "react";

type CardContainerProps = {
  children: ReactNode;
  className?: string;
  headline?: string;
};

export default function CardContainer({
  children,
  className,
  headline,
}: CardContainerProps) {
  // nothing special here in this component
  return (
    <div className="mx-3 flex flex-1 flex-col gap-3">
      {headline && (
        <h2 className="text-left text-lg font-semibold">{headline}</h2>
      )}
      <section
        className={`flex flex-1 flex-col gap-6 rounded-lg border border-gray-200 bg-white p-6 ${className || ""}`}
      >
        {children}
      </section>
    </div>
  );
}
