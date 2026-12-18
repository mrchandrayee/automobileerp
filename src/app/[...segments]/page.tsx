import { OperationsWorkspace } from "@/components/operations-workspace";
import { auxiliaryModules, modules } from "@/lib/demo-data";

const routes = ["/login", ...modules.map((module) => module.route), ...auxiliaryModules.map((module) => module.route)];

export function generateStaticParams() {
  return routes.map((route) => ({ segments: route.slice(1).split("/") }));
}

export default async function WorkspacePage({
  params,
}: PageProps<"/[...segments]">) {
  const { segments } = await params;
  return <OperationsWorkspace pathname={`/${segments.join("/")}`} />;
}
