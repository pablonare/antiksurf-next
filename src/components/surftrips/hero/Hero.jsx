import { getTranslations } from "next-intl/server";
import Image from "next/image";

import Container from "../../../components/ui/Container/Container";
import Button from "../../../components/ui/Button/Button";

import heroImage from "../../../assets/images/surftrips/hero/trips2027.webp";

import styles from "./Hero.module.css";


export default async function Hero() {
  const t = await getTranslations("surftrips.hero");

  return (
    <section className={styles.hero}>

      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.background}
      />

      <div className={styles.overlay} />


    </section>
  );
}