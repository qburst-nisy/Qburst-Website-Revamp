import { AlignmentPositions } from "../../types";

export interface ContentAlignmentProps {
  /**
   * @en Specifies the underlying semantic HTML element to be used
   */
  element?: "div" | "section";
  /**
   * Class name
   */
  className?: string;

  /**
   * Children elements to be rendered inside the Element
   */
  children?: React.ReactNode;

  /**
   * Positioning of the Element, default is horizontal
   */
  direction?: AlignmentPositions;

  /**
   * Justify content alignment of the Element, default is left
   */
  justifyContent?: string;

  /**
   * align Items of the Element, default is flex-start
   */
  alignItems?: string;

  /**
   * Test id for Element component
   */
  testId?: string;
}
