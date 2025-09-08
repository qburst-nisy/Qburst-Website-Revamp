import { Maybe } from "@/types";

export const joinClass = (...classNames: Maybe<boolean | string>[]): string =>
  classNames.filter((className) => !!className).join(" ");
