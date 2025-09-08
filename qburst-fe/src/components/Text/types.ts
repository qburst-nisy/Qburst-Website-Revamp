import { Colors } from "@/styles/color-config";
import { AlignmentTypes, FontSizes, FontWeight } from "@/types";

export interface TextProps {
  /**
   * @en Specifies the underlying semantic HTML element to be used
   */
  element?: "p" | "div" | "span" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

  /**
   * Content to be rendered inside the element
   */
  content: string;

  /**
   * Font size of the text
   */
  size?: FontSizes;

  /**
   * Font weight of the text
   */
  weight?: FontWeight;

  /**
   * Color of the text
   */
  color?: Colors;

  /**
   * Class name for custom styling
   */
  className?: string;

  /**
   * Text alignment of the text, default is "left"
   */
  textAlignment?: AlignmentTypes;
}
