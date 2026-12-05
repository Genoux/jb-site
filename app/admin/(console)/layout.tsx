import { requireAdmin } from "@/lib/auth/admin";
import { hasUnpublishedChanges } from "@/lib/publishing";
import { PublishBar } from "../_components/publish-bar";
import { ToastProvider } from "../_components/toast";
import { TopBar } from "../_components/top-bar";

export default async function ConsoleLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();
  return (
    <ToastProvider>
      <div className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-8 px-4 pb-32 sm:px-6">
        <TopBar account={{ name: admin.name, email: admin.email, image: admin.image }} />
        {(await hasUnpublishedChanges()) && <PublishBar />}
        {children}
      </div>
    </ToastProvider>
  );
}
