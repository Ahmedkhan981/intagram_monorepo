"use client";

import { useState, Suspense, useRef } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TanStackDevtools } from "@tanstack/react-devtools";
import dynamic from "next/dynamic";

// --- SCROLL CONTAINER ---
const ScrollContainer = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent) => {
    const el = ref.current;
    if (!el) return;

    el.scrollTop += e.deltaY;
    e.stopPropagation(); // prevent page scroll
  };

  return (
    <div
      ref={ref}
      tabIndex={0}
      onWheel={handleWheel}
      className="h-120 overflow-y-auto focus:outline-none scroll-smooth"
    >
      {children}
    </div>
  );
};

// --- LOCAL SKELETON COMPONENT ---
const DevtoolsSkeleton = ({ name }: { name: string }) => (
  <div className="flex flex-col h-full w-full bg-[#0a0a0a] p-6 animate-pulse border-t border-zinc-800">
    <div className="flex items-center justify-between mb-8">
      <div className="h-4 w-32 bg-zinc-800 rounded" />
      <div className="flex gap-2">
        <div className="h-6 w-6 bg-zinc-800 rounded-full" />
        <div className="h-6 w-6 bg-zinc-800 rounded-full" />
      </div>
    </div>

    <div className="space-y-4">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-12 w-full bg-zinc-900/50 rounded border border-zinc-800/50"
        />
      ))}
    </div>

    <div className="mt-auto pt-4 flex items-center gap-2">
      <div className="h-2 w-2 bg-blue-500 rounded-full animate-bounce" />
      <span className="text-[10px] text-zinc-500 uppercase tracking-widest">
        Initializing {name}...
      </span>
    </div>
  </div>
);

// --- DYNAMIC IMPORTS ---
const QueryDevtools = dynamic(
  () =>
    import("@tanstack/react-query-devtools").then(
      (m) => m.ReactQueryDevtoolsPanel,
    ),
  { ssr: false },
);

const FormDevtools = dynamic(
  () =>
    import("@tanstack/react-form-devtools").then((m) => m.FormDevtoolsPanel),
  { ssr: false },
);

const PacerDevtools = dynamic(
  () =>
    import("@tanstack/react-pacer-devtools").then(
      (m) => m.PacerDevtoolsPanel as React.ComponentType<any>,
    ),
  { ssr: false },
);

export function TanStackProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}

      {process.env.NODE_ENV === "development" && (
        <Suspense fallback={null}>
          <TanStackDevtools
            config={{
              position: "bottom-right",
              defaultOpen: false,
            }}
            plugins={[
              {
                name: "TanStack Form",
                render: () => (
                  <ScrollContainer>
                    <Suspense fallback={<DevtoolsSkeleton name="Form" />}>
                      <FormDevtools theme="dark" />
                    </Suspense>
                  </ScrollContainer>
                ),
                defaultOpen: false,
              },
              {
                name: "TanStack Pacer",
                render: () => (
                  <ScrollContainer>
                    <Suspense fallback={<DevtoolsSkeleton name="Pacer" />}>
                      <PacerDevtools theme="dark" devtoolsOpen={true} />
                    </Suspense>
                  </ScrollContainer>
                ),
                defaultOpen: false,
              },
              {
                name: "TanStack Query",
                render: () => (
                  <ScrollContainer>
                    <Suspense fallback={<DevtoolsSkeleton name="Query" />}>
                      <QueryDevtools theme="dark" />
                    </Suspense>
                  </ScrollContainer>
                ),
                defaultOpen: false,
              },
            ]}
          />
        </Suspense>
      )}
    </QueryClientProvider>
  );
}
