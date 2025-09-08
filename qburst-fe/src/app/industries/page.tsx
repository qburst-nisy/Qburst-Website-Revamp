import type { Metadata } from "next";

import styles from "./styles.module.scss";

import { ContentAlignment, Text } from "@/components";
import { Colors } from "@/styles/color-config";
import { AlignmentTypes, FontSizes, FontWeight } from "@/types";

// To-Do: Need to take this from translations
export const metadata: Metadata = {
  title: "Industry-Specific Solutions in Mobility and Data Analytics | QBurst"
};

const Industries = async () => {
  return (
    <ContentAlignment
      justifyContent={AlignmentTypes.flexStart}
      className={styles.title}
    >
      <Text
        textAlignment={AlignmentTypes.flexEnd}
        weight={FontWeight.sectionHeadingsLink}
        size={FontSizes.sectionText1}
        content="Industries"
        color={Colors.RED}
      />
    </ContentAlignment>
  );
};

export default Industries;
