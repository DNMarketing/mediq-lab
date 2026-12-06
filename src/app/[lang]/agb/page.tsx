import { AgbView, agbMeta } from "@/views/LegalViews";
import { langFromParams, type LangParams } from "@/lib/lang-params";

export async function generateMetadata({ params }: LangParams) {
  return agbMeta(await langFromParams(params));
}

export default async function Page({ params }: LangParams) {
  return <AgbView lang={await langFromParams(params)} />;
}
