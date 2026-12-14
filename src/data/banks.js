// One entry per exam that has a question bank. An exam is clickable on the home page
// only when it is listed here AND marked "live" in exams.js.
import * as ldcTopics from "./ldc/topics";
import { papers as ldcPapers } from "./ldc/questions";
import * as lgsTopics from "./lgs/topics";
import { papers as lgsPapers } from "./lgs/questions";
import * as tenthTopics from "./tenth/topics";
import { papers as tenthPapers } from "./tenth/questions";
import * as vfaTopics from "./vfa/topics";
import { papers as vfaPapers } from "./vfa/questions";
import * as bfoTopics from "./bfo/topics";
import { papers as bfoPapers } from "./bfo/questions";
import * as firemanTopics from "./fireman/topics";
import { papers as firemanPapers } from "./fireman/questions";
import * as twelfthTopics from "./twelfth/topics";
import { papers as twelfthPapers } from "./twelfth/questions";
import * as cpoTopics from "./cpo/topics";
import { papers as cpoPapers } from "./cpo/questions";
import * as ceoTopics from "./ceo/topics";
import { papers as ceoPapers } from "./ceo/questions";
import * as typistTopics from "./typist/topics";
import { papers as typistPapers } from "./typist/questions";
import * as veoTopics from "./veo/topics";
import { papers as veoPapers } from "./veo/questions";
import * as degreeTopics from "./degree/topics";
import { papers as degreePapers } from "./degree/questions";
import * as secasstTopics from "./secasst/topics";
import { papers as secasstPapers } from "./secasst/questions";
import * as univTopics from "./univ/topics";
import { papers as univPapers } from "./univ/questions";
import * as siTopics from "./si/topics";
import { papers as siPapers } from "./si/questions";
import * as boardTopics from "./board/topics";
import { papers as boardPapers } from "./board/questions";
import * as lpupTopics from "./lpup/topics";
import { papers as lpupPapers } from "./lpup/questions";
import * as hssTopics from "./hsass/topics";
import { papers as hssPapers } from "./hsass/questions";
import * as hsnTopics from "./hsans/topics";
import { papers as hsnPapers } from "./hsans/questions";
import * as hspTopics from "./hsaps/topics";
import { papers as hspPapers } from "./hsaps/questions";
import * as hsmTopics from "./hsamaths/topics";
import { papers as hsmPapers } from "./hsamaths/questions";
import * as hseTopics from "./hsaeng/topics";
import { papers as hsePapers } from "./hsaeng/questions";
import * as hsmlTopics from "./hsamal/topics";
import { papers as hsmlPapers } from "./hsamal/questions";
import * as hshiTopics from "./hsahin/topics";
import { papers as hshiPapers } from "./hsahin/questions";
import * as hsarTopics from "./hsaarb/topics";
import { papers as hsarPapers } from "./hsaarb/questions";
import * as hssaTopics from "./hsasan/topics";
import { papers as hssaPapers } from "./hsasan/questions";
import * as nurseTopics from "./nurse/topics";
import { papers as nursePapers } from "./nurse/questions";
import * as jhiTopics from "./jhi/topics";
import { papers as jhiPapers } from "./jhi/questions";
import * as pharmacistTopics from "./pharmacist/topics";
import { papers as pharmacistPapers } from "./pharmacist/questions";
import * as ksebTopics from "./kseb/topics";
import { papers as ksebPapers } from "./kseb/questions";
import * as kasTopics from "./kas/topics";
import { papers as kasPapers } from "./kas/questions";

export const banks = {
  ldc: {
    id: "ldc",
    name: "LD Clerk",
    short: "LDC",
    syllabusRef: ldcTopics.SYLLABUS_REF,
    topicGroups: ldcTopics.topicGroups,
    topics: ldcTopics.topics,
    papers: ldcPapers,
  },
  lgs: {
    id: "lgs",
    name: "Last Grade Servants",
    short: "LGS",
    syllabusRef: lgsTopics.SYLLABUS_REF,
    topicGroups: lgsTopics.topicGroups,
    topics: lgsTopics.topics,
    papers: lgsPapers,
  },
  "10th-prelims": {
    id: "10th-prelims",
    name: "10th Level Preliminary Exam",
    short: "10th Level",
    syllabusRef: tenthTopics.SYLLABUS_REF,
    topicGroups: tenthTopics.topicGroups,
    topics: tenthTopics.topics,
    papers: tenthPapers,
  },
  vfa: {
    id: "vfa",
    name: "Village Field Assistant",
    short: "VFA",
    syllabusRef: vfaTopics.SYLLABUS_REF,
    topicGroups: vfaTopics.topicGroups,
    topics: vfaTopics.topics,
    papers: vfaPapers,
  },
  bfo: {
    id: "bfo",
    name: "Beat Forest Officer",
    short: "BFO",
    syllabusRef: bfoTopics.SYLLABUS_REF,
    topicGroups: bfoTopics.topicGroups,
    topics: bfoTopics.topics,
    papers: bfoPapers,
  },
  fireman: {
    id: "fireman",
    name: "Firefighter (Fireman)",
    short: "Fireman",
    syllabusRef: firemanTopics.SYLLABUS_REF,
    topicGroups: firemanTopics.topicGroups,
    topics: firemanTopics.topics,
    papers: firemanPapers,
  },
  "12th-prelims": {
    id: "12th-prelims",
    name: "12th Level Preliminary Exam",
    short: "12th Prelims",
    syllabusRef: twelfthTopics.SYLLABUS_REF,
    topicGroups: twelfthTopics.topicGroups,
    topics: twelfthTopics.topics,
    papers: twelfthPapers,
  },
  cpo: {
    id: "cpo",
    name: "Civil Police Officer",
    short: "CPO",
    syllabusRef: cpoTopics.SYLLABUS_REF,
    topicGroups: cpoTopics.topicGroups,
    topics: cpoTopics.topics,
    papers: cpoPapers,
  },
  ceo: {
    id: "ceo",
    name: "Civil Excise Officer",
    short: "CEO",
    syllabusRef: ceoTopics.SYLLABUS_REF,
    topicGroups: ceoTopics.topicGroups,
    topics: ceoTopics.topics,
    papers: ceoPapers,
  },
  "ld-typist": {
    id: "ld-typist",
    name: "LD Typist",
    short: "LD Typist",
    syllabusRef: typistTopics.SYLLABUS_REF,
    topicGroups: typistTopics.topicGroups,
    topics: typistTopics.topics,
    papers: typistPapers,
  },
  veo: {
    id: "veo",
    name: "Village Extension Officer",
    short: "VEO",
    syllabusRef: veoTopics.SYLLABUS_REF,
    topicGroups: veoTopics.topicGroups,
    topics: veoTopics.topics,
    papers: veoPapers,
  },
  "degree-prelims": {
    id: "degree-prelims",
    name: "Degree Level Preliminary Exam",
    short: "Degree Prelims",
    syllabusRef: degreeTopics.SYLLABUS_REF,
    topicGroups: degreeTopics.topicGroups,
    topics: degreeTopics.topics,
    papers: degreePapers,
  },
  "secretariat-assistant": {
    id: "secretariat-assistant",
    name: "Secretariat Assistant",
    short: "Secretariat Asst",
    syllabusRef: secasstTopics.SYLLABUS_REF,
    topicGroups: secasstTopics.topicGroups,
    topics: secasstTopics.topics,
    papers: secasstPapers,
  },
  "university-assistant": {
    id: "university-assistant",
    name: "University Assistant",
    short: "University Asst",
    syllabusRef: univTopics.SYLLABUS_REF,
    topicGroups: univTopics.topicGroups,
    topics: univTopics.topics,
    papers: univPapers,
  },
  si: {
    id: "si",
    name: "Sub Inspector of Police",
    short: "SI of Police",
    syllabusRef: siTopics.SYLLABUS_REF,
    topicGroups: siTopics.topicGroups,
    topics: siTopics.topics,
    papers: siPapers,
  },
  "board-assistant": {
    id: "board-assistant",
    name: "Company / Corporation / Board Assistant",
    short: "Board Assistant",
    syllabusRef: boardTopics.SYLLABUS_REF,
    topicGroups: boardTopics.topicGroups,
    topics: boardTopics.topics,
    papers: boardPapers,
  },
  "lp-up": {
    id: "lp-up",
    name: "LP / UP School Teacher",
    short: "LP / UP Teacher",
    syllabusRef: lpupTopics.SYLLABUS_REF,
    topicGroups: lpupTopics.topicGroups,
    topics: lpupTopics.topics,
    papers: lpupPapers,
  },
  "hsa-social-science": {
    id: "hsa-social-science",
    name: "High School Teacher (Social Science)",
    short: "HSA Social Science",
    syllabusRef: hssTopics.SYLLABUS_REF,
    topicGroups: hssTopics.topicGroups,
    topics: hssTopics.topics,
    papers: hssPapers,
  },
  "hsa-natural-science": {
    id: "hsa-natural-science",
    name: "High School Teacher (Natural Science)",
    short: "HSA Natural Science",
    syllabusRef: hsnTopics.SYLLABUS_REF,
    topicGroups: hsnTopics.topicGroups,
    topics: hsnTopics.topics,
    papers: hsnPapers,
  },
  "hsa-physical-science": {
    id: "hsa-physical-science",
    name: "High School Teacher (Physical Science)",
    short: "HSA Physical Science",
    syllabusRef: hspTopics.SYLLABUS_REF,
    topicGroups: hspTopics.topicGroups,
    topics: hspTopics.topics,
    papers: hspPapers,
  },
  "hsa-maths": {
    id: "hsa-maths",
    name: "High School Teacher (Mathematics)",
    short: "HSA Mathematics",
    syllabusRef: hsmTopics.SYLLABUS_REF,
    topicGroups: hsmTopics.topicGroups,
    topics: hsmTopics.topics,
    papers: hsmPapers,
  },
  "hsa-english": {
    id: "hsa-english",
    name: "High School Teacher (English)",
    short: "HSA English",
    syllabusRef: hseTopics.SYLLABUS_REF,
    topicGroups: hseTopics.topicGroups,
    topics: hseTopics.topics,
    papers: hsePapers,
  },
  "hsa-malayalam": {
    id: "hsa-malayalam",
    name: "High School Teacher (Malayalam)",
    short: "HSA Malayalam",
    syllabusRef: hsmlTopics.SYLLABUS_REF,
    topicGroups: hsmlTopics.topicGroups,
    topics: hsmlTopics.topics,
    papers: hsmlPapers,
  },
  "hsa-hindi": {
    id: "hsa-hindi",
    name: "High School Teacher (Hindi)",
    short: "HSA Hindi",
    syllabusRef: hshiTopics.SYLLABUS_REF,
    topicGroups: hshiTopics.topicGroups,
    topics: hshiTopics.topics,
    papers: hshiPapers,
  },
  "hsa-arabic": {
    id: "hsa-arabic",
    name: "High School Teacher (Arabic)",
    short: "HSA Arabic",
    syllabusRef: hsarTopics.SYLLABUS_REF,
    topicGroups: hsarTopics.topicGroups,
    topics: hsarTopics.topics,
    papers: hsarPapers,
  },
  "hsa-sanskrit": {
    id: "hsa-sanskrit",
    name: "High School Teacher (Sanskrit)",
    short: "HSA Sanskrit",
    syllabusRef: hssaTopics.SYLLABUS_REF,
    topicGroups: hssaTopics.topicGroups,
    topics: hssaTopics.topics,
    papers: hssaPapers,
  },
  "staff-nurse": {
    id: "staff-nurse",
    name: "Staff Nurse",
    short: "Staff Nurse",
    syllabusRef: nurseTopics.SYLLABUS_REF,
    topicGroups: nurseTopics.topicGroups,
    topics: nurseTopics.topics,
    papers: nursePapers,
  },
  jhi: {
    id: "jhi",
    name: "Junior Health Inspector",
    short: "Junior Health Inspector",
    syllabusRef: jhiTopics.SYLLABUS_REF,
    topicGroups: jhiTopics.topicGroups,
    topics: jhiTopics.topics,
    papers: jhiPapers,
  },
  pharmacist: {
    id: "pharmacist",
    name: "Pharmacist",
    short: "Pharmacist",
    syllabusRef: pharmacistTopics.SYLLABUS_REF,
    topicGroups: pharmacistTopics.topicGroups,
    topics: pharmacistTopics.topics,
    papers: pharmacistPapers,
  },
  "kseb-se": {
    id: "kseb-se",
    name: "KSEB Sub Engineer",
    short: "KSEB Sub Engineer",
    syllabusRef: ksebTopics.SYLLABUS_REF,
    topicGroups: ksebTopics.topicGroups,
    topics: ksebTopics.topics,
    papers: ksebPapers,
  },
  kas: {
    id: "kas",
    name: "Kerala Administrative Service (KAS)",
    short: "KAS",
    syllabusRef: kasTopics.SYLLABUS_REF,
    topicGroups: kasTopics.topicGroups,
    topics: kasTopics.topics,
    papers: kasPapers,
  },
};
