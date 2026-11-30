import type { InteractiveLearningModule } from "../../types/subject";
import { integersModule } from "./mathTopicIntegers";
import { fractionsModule } from "./mathTopicFractions";

export interface TopicPageEntry {
  /** Subject slug, e.g. "mathematics" */
  subject: string;
  subjectName: string;
  /** Last part of the address, e.g. "integers" */
  slug: string;
  /** Must match the topic card title on the subject page exactly */
  topicTitle: string;
  module: InteractiveLearningModule;
}

// Add one entry here for every finished topic. Order = Previous/Next order,
// so keep it in the same order as the topic cards on the subject page.
export const topicPages: TopicPageEntry[] = [
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "integers",
    topicTitle: "Integers",
    module: integersModule,
  },
  {
    subject: "mathematics",
    subjectName: "Mathematics",
    slug: "fractions",
    topicTitle: "Fractions",
    module: fractionsModule,
  },
];

export function getTopicPages(subject: string): TopicPageEntry[] {
  return topicPages.filter((t) => t.subject === subject);
}

export function getTopicPage(
  subject: string,
  slug: string,
): TopicPageEntry | undefined {
  return topicPages.find((t) => t.subject === subject && t.slug === slug);
}