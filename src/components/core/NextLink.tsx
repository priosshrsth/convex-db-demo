"use client";

import clsx from "clsx";
// biome-ignore lint/style/noRestrictedImports: <allow importing next/link here>
import Link, { type LinkProps } from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { type AnchorHTMLAttributes, type ReactNode, useMemo, useState } from "react";

interface Props extends LinkProps {
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
  syncSearchParams?: string[];
  triggerClickOnParent?: boolean;
  preventDefault?: boolean;
  loading?: boolean;
}

const defaultSearchParamsSync = ["redirect", "referral_code"];

export const NextLink = ({
  href,
  prefetch,
  triggerClickOnParent,
  children,
  disabled,
  className,
  preventDefault,
  target,
  syncSearchParams: additionalSearchParams,
  ...props
}: Props) => {
  const [shouldPrefetch, setShouldPrefetch] = useState(false);

  const syncSearchParams = useMemo(() => {
    if (typeof href === "string" && (href.startsWith("/login") || href.startsWith("/register"))) {
      return [...defaultSearchParamsSync, ...(additionalSearchParams ?? [])];
    }
  }, [additionalSearchParams, href]);

  const shouldLinkPrefetch = prefetch || (prefetch === undefined && shouldPrefetch);

  const pathname = usePathname();
  const searchParams = useSearchParams();

  const finalHref = useMemo(() => {
    if (typeof href !== "string") return href;

    if (typeof window === "undefined") {
      return href;
    }

    const url = new URL(href, window.location.origin);
    const existingParams = new URLSearchParams(url.search);

    if (syncSearchParams && syncSearchParams.length > 0) {
      syncSearchParams.forEach((key) => {
        const value = searchParams.get(key);
        if (value !== null) {
          existingParams.set(key, value);
        }
      });
      url.search = existingParams.toString();
    }

    return url.pathname + url.search + url.hash;
  }, [href, searchParams, syncSearchParams]);

  const handleMouseEnter = () => {
    setShouldPrefetch(true);
  };

  const isExternal =
    target === "_blank" || (typeof href === "string" && (href.startsWith("http") || href.startsWith("mailto:")));

  if (isExternal) {
    return (
      <a {...props} className={className} href={href as string} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  const onClick: LinkProps["onClick"] = (e) => {
    if (disabled) {
      return;
    }

    if (triggerClickOnParent) {
      (e.target as HTMLAnchorElement)?.parentElement?.click();
    }

    if (typeof href === "string") {
      const url = new URL(href, window.location.origin);

      if (url.pathname === pathname) {
        return;
      }
    }
    props.onClick?.(e);
  };

  const onNavigate: LinkProps["onNavigate"] = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    props.onNavigate?.(e);
  };

  return (
    <Link
      scroll={true}
      href={finalHref}
      prefetch={shouldLinkPrefetch}
      className={clsx(className, disabled ? "brightness-75 cursor-not-allowed" : "")}
      {...props}
      onNavigate={onNavigate}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </Link>
  );
};
