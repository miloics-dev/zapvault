import {
  Archive,
  BrainCircuit,
  FolderLock,
  LayoutDashboard,
  MessageSquareText,
  ShieldCheck,
  Tags,
  UploadCloud,
} from "lucide-react";
import type { ReactNode } from "react";
import { NAV_ITEMS, type ViewId } from "../../app/navigation";
import { BRAND } from "../../lib/constants/brand";
import { cn } from "../../lib/utils/cn";

interface AppShellProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  children: ReactNode;
}

const icons: Record<ViewId, ReactNode> = {
  dashboard: <LayoutDashboard size={18} />,
  import: <UploadCloud size={18} />,
  library: <Archive size={18} />,
  viewer: <MessageSquareText size={18} />,
  tags: <Tags size={18} />,
  ai: <BrainCircuit size={18} />,
  privacy: <ShieldCheck size={18} />,
};

export const AppShell = ({ activeView, onNavigate, children }: AppShellProps) => (
  <div className="min-h-screen text-br-white">
    <div className="fixed inset-0 -z-10 bg-br-black" />
    <div className="fixed inset-0 -z-10 bg-app-surface opacity-95 lg:left-[292px]" />
    <div className="mx-auto flex min-h-screen w-full max-w-[1680px] flex-col lg:flex-row">
      <aside className="border-b border-white/10 bg-br-black/78 px-4 py-4 backdrop-blur-xl lg:sticky lg:top-0 lg:h-screen lg:w-[292px] lg:border-b-0 lg:border-r lg:px-5 lg:py-6">
        <div className="flex items-center justify-between gap-4 lg:block">
          <button
            className="group flex items-center gap-3 rounded-md text-left outline-none focus:ring-2 focus:ring-br-green/70"
            type="button"
            onClick={() => onNavigate("dashboard")}
          >
            <span className="grid h-12 w-12 place-items-center rounded-md border border-br-green/35 bg-br-green/10 text-br-green shadow-green">
              <FolderLock size={23} />
            </span>
            <span className="flex min-h-12 items-center">
              <span className="block font-display text-xl font-semibold leading-none text-br-white">
                {BRAND.productName}
              </span>
            </span>
          </button>
          <img
            src="/brand/logos/BlackRaptorStudio_LogotipoCompleto_FundoTransparente_8000px_v01.png"
            alt="BlackRaptor Studio"
            className="mx-auto hidden h-auto w-full max-w-[190px] object-contain opacity-95 sm:block lg:mt-6 lg:max-w-[205px]"
          />
        </div>

        <nav className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:mt-8 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id === activeView;

            return (
              <button
                key={item.id}
                className={cn(
                  "flex min-w-[190px] items-center gap-3 rounded-md border px-3 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-br-green/70 lg:w-full lg:min-w-0",
                  isActive
                    ? "border-br-green/55 bg-br-green/10 text-br-white shadow-green"
                    : "border-white/8 bg-white/[0.025] text-br-silver hover:border-br-green/35 hover:bg-br-vault/80 hover:text-br-white",
                )}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <span className={cn("text-br-silver", isActive && "text-br-green")}>{icons[item.id]}</span>
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="mt-0.5 block text-xs text-br-silver/70">{item.description}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 hidden rounded-lg border border-white/10 bg-br-vault/60 p-4 lg:block">
          <p className="font-mono text-xs uppercase text-br-green">Local-first</p>
          <p className="mt-2 text-sm leading-6 text-br-silver">
            Importacao manual de arquivos exportados oficialmente pelo WhatsApp, com privacidade no centro do produto.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  </div>
);
