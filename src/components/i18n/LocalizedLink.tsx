"use client";

import Link, { type LinkProps } from "next/link";
import type { ComponentProps } from "react";
import { useI18n } from "./I18nProvider";

type Props = Omit<ComponentProps<typeof Link>, "href"> &
  LinkProps & {
    href: string;
  };

export function LocalizedLink({ href, ...props }: Props) {
  const { localizePath } = useI18n();
  const localizedHref = href.startsWith("http") || href.startsWith("mailto:") ? href : localizePath(href);

  return <Link href={localizedHref} {...props} />;
}
