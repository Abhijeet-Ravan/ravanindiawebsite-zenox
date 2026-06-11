import { getCaseStudyTypeClass } from "../caseStudiesData";

export default function CaseStudyTypeBadge({ type, className = "" }) {
  const typeClassName = getCaseStudyTypeClass(type);
  const classNames = [className, typeClassName].filter(Boolean).join(" ");

  return <span className={classNames}>{type}</span>;
}
