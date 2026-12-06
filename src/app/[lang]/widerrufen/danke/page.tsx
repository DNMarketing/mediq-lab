import { WiderrufenDankeView, widerrufenDankeMeta } from "@/views/WiderrufenView";
import { langFromParams, type LangParams } from "@/lib/lang-params";

export async function generateMetadata({ params }: LangParams) {
  return widerrufenDankeMeta(await langFromParams(params));
}

export default async function Page({ params }: LangParams) {
  return <WiderrufenDankeView lang={await langFromParams(params)} />;
}
