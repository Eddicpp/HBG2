import Link from "next/link";
import { days, lessons, path as copy } from "@/lib/content/academy";
import { siteCopy } from "@/lib/content/site";
import { siteRoutes } from "@/lib/site";
import { ContentSection } from "./ContentPage";

/** Il percorso dei 7 giorni: una scheda per giorno, con il compito e la checklist (statica, non salva nulla). */
export function AcademyPath() {
  return <ContentSection id={copy.id} title={copy.title}>
    <p className="body-copy">{copy.intro}</p>
    <ol className="academy-days" role="list">
      {days.map(({ title, task, checklist, href, note }, index) => {
        const route = siteRoutes.find((r) => r.path === href && r.published);
        return <li key={title}>
          <p className="academy-day-number"><span className="sr-only">{copy.day} </span>{index + 1}</p>
          <h3>{title}</h3>
          <p className="body-copy">{task}</p>
          <ul className="academy-checklist">{checklist.map((item) => <li key={item}>{item}</li>)}</ul>
          {note && <p className="academy-note">{note}</p>}
          {route && <Link className="academy-more" href={href}>{siteCopy.more}<span className="sr-only">: {route.label}</span></Link>}
        </li>;
      })}
    </ol>
  </ContentSection>;
}

/** Le video-lezioni non esistono ancora: sono un elenco "in arrivo", senza player. */
export function AcademyLessons() {
  return <ContentSection id={lessons.id} title={lessons.title} tint>
    <p className="body-copy">{lessons.intro}</p>
    <ol className="academy-lessons" role="list">
      {days.map(({ title }, index) => <li key={title}>
        <span><span className="sr-only">{copy.day} </span>{index + 1}</span>
        <p>{title}</p>
        <span className="status-label">{lessons.status}</span>
      </li>)}
    </ol>
    {lessons.pending.map((text) => <p key={text} className="body-copy">{text}</p>)}
  </ContentSection>;
}
