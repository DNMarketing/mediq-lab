import { KuendigenView, kuendigenMeta } from "@/views/KuendigenView";
import { langFromParams, type LangParams } from "@/lib/lang-params";

export async function generateMetadata({ params }: LangParams) {
  return kuendigenMeta(await langFromParams(params));
}

export default async function Page({ params }: LangParams) {
  return <KuendigenView lang={await langFromParams(params)} />;
}
