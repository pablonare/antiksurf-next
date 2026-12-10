import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

import Container from "../../ui/Container/Container";
import Section from "../../layout/Section/Section";

import styles from "./UpcomingTrips.module.css";

type UpcomingTripsProps = {
  titleHref?: string;
  titleKey?: string;
};

export default async function UpcomingTrips({
  titleHref,
}: UpcomingTripsProps) {
  const t = await getTranslations("surftrips.upcomingTrips");

  const title = (
    <h2 className={`section-title ${styles.title}`}>
      {t("title")}
    </h2>
  );

  return (
    <div id="upcoming-trips">
      <Section spacing="lg">
        <Container>

          {titleHref ? (
            <Link href={titleHref} className={styles.titleLink}>
              {title}
            </Link>
          ) : (
            title
          )}

          <ul className={styles.grid}>
            <li>{t("trips.trip1.date")}</li>
            <li>{t("trips.trip2.date")}</li>
            <li>{t("trips.trip3.date")}</li>
            <li>{t("trips.trip4.date")}</li>
            <li>
              {t("trips.trip5.date")}{" "}
              <span className={styles.onlyWaterTrip}>Its only water trip</span>
            </li>
            <li>{t("trips.trip6.date")}</li>
            <li>{t("trips.trip7.date")}</li>
            <li>{t("trips.trip8.date")}</li>
            <li>{t("trips.trip9.date")}</li>
            <li>
              {t("trips.trip10.date")}{" "}
              <span className={styles.onlyWaterTrip}>Its only water trip</span>
            </li>
            <li>{t("trips.trip11.date")}</li>
            <li>{t("trips.trip12.date")}</li>
          </ul>

          <div className={styles.priceInfo}>
            <p className={styles.price}>{t("price")}</p>
            <p className={styles.price}>
              <a
                href="https://www.itsonlywater.es"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.onlyWaterTripsLink}
              >
                {t("onlyWaterTripsNote")}
              </a>
            </p>
          </div>

        </Container>
      </Section>
    </div>
  );
}