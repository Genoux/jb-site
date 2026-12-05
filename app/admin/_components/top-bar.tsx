"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ADMIN_ROUTES } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SignOutButton } from "./sign-in-actions";

const SECTIONS = [
  { href: ADMIN_ROUTES.projects, label: "Projects", prefix: ADMIN_ROUTES.projectsPrefix },
  { href: ADMIN_ROUTES.content, label: "Content", prefix: ADMIN_ROUTES.content },
  { href: ADMIN_ROUTES.profile, label: "Profile", prefix: ADMIN_ROUTES.profile },
  { href: ADMIN_ROUTES.settings, label: "Settings", prefix: ADMIN_ROUTES.settings },
];

type Account = { name: string; email: string; image?: string | null };

export function TopBar({ account }: { account: Account }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 -mx-4 bg-bg/85 px-4 pt-4 pb-2 backdrop-blur-md sm:-mx-6 sm:px-6">
      <nav className="flex h-12 items-stretch overflow-hidden rounded-[4px] border border-line bg-cell">
        <Link href={ADMIN_ROUTES.projects} className="flex items-center border-r border-line px-4 font-pixel text-lg">
          JB
        </Link>
        {SECTIONS.map((section) => {
          const isActive = pathname === section.href || pathname.startsWith(section.prefix);
          return (
            <Link
              key={section.href}
              href={section.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center border-r border-line px-4 text-sm transition-colors duration-150",
                isActive ? "bg-cell-raised text-fg" : "text-muted hover:text-fg",
              )}
            >
              {section.label}
            </Link>
          );
        })}
        <span className="flex-1" />
        <a
          href={ADMIN_ROUTES.preview}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center border-l border-line px-4 text-sm text-muted transition-colors hover:text-fg sm:flex"
        >
          Preview
        </a>
        <AccountMenu account={account} />
      </nav>
    </header>
  );
}

const MENU_ID = "account-menu";

function AccountMenu({ account }: { account: Account }) {
  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        aria-label="Account"
        className="flex items-center border-l border-line px-3 [anchor-name:--account] hover:bg-cell-raised"
      >
        {account.image ? (
          <Image src={account.image} alt="" width={28} height={28} className="rounded-full" />
        ) : (
          <span className="size-7 rounded-full bg-line-strong" />
        )}
      </button>
      <div
        id={MENU_ID}
        popover="auto"
        className="m-0 w-64 rounded-[4px] border border-line-strong bg-cell p-0 text-fg [position-anchor:--account] [top:calc(anchor(bottom)+0.5rem)] [right:anchor(right)] [left:auto]"
      >
        <div className="flex flex-col gap-1 border-b border-line px-4 py-3">
          <span className="text-sm">{account.name}</span>
          <span className="truncate text-xs text-muted">{account.email}</span>
        </div>
        <SignOutButton className="h-12 w-full justify-start rounded-none px-4" />
      </div>
    </>
  );
}
