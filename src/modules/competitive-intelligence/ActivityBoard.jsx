import { ActivityStatus, Card, CardHeader } from "../../components/ui";
import { ACTIVITY_TYPES } from "../../data/schema";
import { formatDate, positionInRange } from "../../data/time";
import styles from "./CompetitiveIntelligence.module.css";

/*
 * ActivityBoard — every competitor's explicit status for the selected
 * period, a swimlane of dated activity, and the coverage behind it.
 */
export function ActivityBoard({ activity, period }) {
  return (
    <Card>
      <CardHeader title={`Activity this period · ${period.label}`} as="h3" />
      <div
        className={styles.board}
        role="table"
        aria-label="Competitor activity this period"
      >
        <div className={styles.boardHead} role="row">
          <span role="columnheader">Competitor</span>
          <span role="columnheader">Status</span>
          <span role="columnheader" className={styles.laneHead}>
            <span>{formatDate(period.from, { year: false })}</span>
            <span>{formatDate(period.to, { year: false })}</span>
          </span>
        </div>
        {activity.map(({ competitor, status, items, latest }) => (
          <div key={competitor.id} className={styles.boardRow} role="row">
            <div role="cell" className={styles.who}>
              <strong>{competitor.name}</strong>
              <span>{competitor.detail}</span>
            </div>
            <div role="cell" className={styles.status}>
              <ActivityStatus status={status} />
              <span className={styles.statusNote}>
                {status === "new" &&
                  `${items.length} item${items.length > 1 ? "s" : ""} · latest ${formatDate(items[0].date, { year: false })}`}
                {status === "none" &&
                  `Reviewed: ${competitor.coverage.method.toLowerCase()}`}
                {status === "insufficient" &&
                  (competitor.coverageNote ??
                    "Our review does not cover this full period.") +
                    (latest
                      ? ` Last item found: ${formatDate(latest.date)}.`
                      : "")}
              </span>
            </div>
            <div
              role="cell"
              className={styles.lane}
              aria-label={`${items.length} dated items`}
            >
              <span className={styles.laneLine} />
              {items.map((f, i) => {
                // Same-day items sit side by side instead of overlapping.
                const nudge =
                  items.slice(0, i).filter((g) => g.date === f.date).length *
                  14;
                return (
                  <a
                    key={f.id}
                    href={`#${f.id}`}
                    className={`${styles.dot} ${f.activityType === "campaign" ? styles.dotCampaign : ""}`}
                    style={{
                      left: `calc(${positionInRange(f.date, period.from, period.to) * 100}% - ${nudge}px)`,
                    }}
                    aria-label={`${formatDate(f.date)}: ${f.headline}`}
                  >
                    <span className={styles.dotTip} role="tooltip">
                      <strong>{formatDate(f.date)}</strong> ·{" "}
                      {ACTIVITY_TYPES[f.activityType]}
                      <span>{f.headline}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className={styles.legend}>
        <span className={styles.legendDot} /> Activity{" "}
        <span className={`${styles.legendDot} ${styles.dotCampaign}`} />{" "}
        Campaign or brand platform · Status rule: an empty lane is only “no
        significant activity” when our newsroom review spans the whole period;
        otherwise it reads “insufficient information.”
      </p>
    </Card>
  );
}
