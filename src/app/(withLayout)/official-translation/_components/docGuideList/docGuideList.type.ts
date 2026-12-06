import { DocLanding } from "@/types/docLanding.type";

export type DocGuideListProps = { landings: Pick<DocLanding, "slug" | "keyword">[] };
