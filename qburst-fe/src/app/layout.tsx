import type { Metadata } from "next";

import "../styles/globals.scss";
import styles from "./styles.module.scss";

import { getLayoutData } from "@/apiServices";
import Footer from "@/components/Footer";

// To-Do: Need to take this from translations
export const metadata: Metadata = {
  title: "Full-Service Software Development Company | QBurst",
  description:
    "QBurst is a full-service software provider enabling enterprises to apply digital technology in their business context through data-driven solutions for mobile, cloud, and web platforms. We adopt agile and DevOps practices to rapidly deliver client-focused solutions."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const layoutData = await getLayoutData();
  console.log("layoutData", layoutData);
  const footerData = layoutData?.data?.footer;
  return (
    <html lang="en">
      <body>
        <div className={styles.wrapper}>{children}</div>
        <Footer id={footerData.id} social_links={footerData.social_links} />
      </body>
    </html>
  );
}
