import { ContentAlignmentProps } from "./types";

import styles from "./styles.module.scss";

import { AlignmentPositions, AlignmentTypes } from "@/types";
import { joinClass } from "@/utils";

const ContentAlignment = ({
  element: Element = "div",
  className,
  children,
  direction = AlignmentPositions.horizontal,
  justifyContent = AlignmentTypes.left,
  alignItems,
  testId
}: ContentAlignmentProps) => {
  return (
    <Element
      className={joinClass(
        styles.contentAlignment,
        styles[`contentAlignment__${direction}`],
        styles[`contentAlignment__align-items-${alignItems}`],
        styles[`contentAlignment__justify-content-${justifyContent}`],
        className
      )}
      data-testid={testId}
    >
      {children}
    </Element>
  );
};

export default ContentAlignment;
