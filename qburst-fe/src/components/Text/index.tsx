import React from "react";
import { TextProps } from "./types";

import styles from "./styles.module.scss";

import { AlignmentTypes } from "@/types";
import { joinClass } from "@/utils";

const Text = ({
  element: Element = "p",
  content,
  size,
  color,
  weight,
  className,
  textAlignment = AlignmentTypes.left
}: TextProps) => (
  <Element
    className={joinClass(
      styles.text,
      styles[`text__size-${size}`],
      styles[`text__weight-${weight}`],
      styles[`text__color-${color}`],
      styles[`text__align-${textAlignment}`],
      className
    )}
  >
    {content}
  </Element>
);

export default Text;
