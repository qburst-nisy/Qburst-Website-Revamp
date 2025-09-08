import Image from "next/image";
import Link from "next/link";
import ContentAlignment from "../ContentAlignment";
import { FooterProps } from "./types";

import styles from "./styles.module.scss";

const Footer = ({ social_links }: FooterProps) => {
  return (
    <ContentAlignment className={styles.footerWrapper}>
      {social_links.map((socialLink) => (
        <Link href="/" key={socialLink.id}>
          <div className={styles.footerIconWrapper}>
            <Image
              src={socialLink.image.url}
              alt={socialLink.image.alternativeText || "socialLogo"}
              className={styles.footerIcon}
              fill
              priority
              sizes="(max-width: 768px) 100px, 100px"
            />
          </div>
        </Link>
      ))}
    </ContentAlignment>
  );
};

export default Footer;
