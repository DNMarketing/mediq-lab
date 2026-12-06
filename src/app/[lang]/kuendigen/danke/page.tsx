import { KuendigenDankeView, kuendigenDankeMeta } from "@/views/KuendigenView";
import { langFromParams, type LangParams } from "@/lib/lang-params";

export async function generateMetadata({ params }: LangParams) {
  return kuendigenDankeMeta(await langFromParams(params));
}

export default async function Page({ params }: LangParams) {
  return <KuendigenDankeView lang={await langFromParams(params)} />;
}
