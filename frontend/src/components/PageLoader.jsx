import { LoaderCircle, ShieldCheck } from "lucide-react";

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-slate-950
                 flex flex-col items-center
                 justify-center text-white"
    >

      <div className="relative flex h-24 w-24
                      items-center justify-center">

        <LoaderCircle
          className="absolute h-24 w-24
                     animate-spin text-blue-500/40
                     motion-reduce:animate-none"
          aria-hidden="true"
        />

        <ShieldCheck
          size={42}
          className="text-blue-400"
          aria-hidden="true"
        />

      </div>

      <h2 className="mt-6 text-2xl font-bold">
        Job<span className="text-blue-400">Shield</span>
      </h2>

      <p className="mt-3 text-sm text-slate-400">
        Loading page, please wait...
      </p>

    </div>
  );
}

export default PageLoader;