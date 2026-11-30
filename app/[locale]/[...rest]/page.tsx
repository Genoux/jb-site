import { redirect } from "next/navigation";

// The intl middleware sends every unknown path here under a locale; send it to that locale's home.
export default async function UnknownRoute({ params }: PageProps<"/[locale]/[...rest]">) {
  const { locale } = await params;
  redirect(`/${locale}`);
}
