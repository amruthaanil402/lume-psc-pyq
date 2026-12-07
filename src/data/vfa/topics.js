// Village Field Assistant topics. Kerala PSC's detailed syllabus for VFA in the Revenue Department
// (Category No. 049/2024 and 571/2025, total 100 marks) has the same sections and marks as the LDC
// syllabus (503/2023, 504/2023), so the topic ids are shared with ldc/topics.js.
import { topicGroups, topics } from "../ldc/topics";

export const SYLLABUS_REF = "Kerala PSC detailed syllabus, Village Field Assistant (Revenue) Category No. 049/2024 & 571/2025";

export { topicGroups, topics };

export const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
