import { type CSSProperties, useEffect, useRef, useState } from "react";

const base = "https://www.ecoleglobale.com";
const paths = {
  home: "/",
  article: "/blog/international-boarding-schools-in-india/",
  about: "/about-us/about-school",
  procedure: "/admission/admission-procedure",
  application: "/admission/online-application-process",
  fees: "/admission/fees-structure",
  contact: "/contact",
  safety: "/student-life/safety-well-being",
  boarding: "/pastoral-care/overview",
  campus: "/campus-and-facilities",
  cbse: "/academic/about-cbse-programme",
  cambridge: "/academic/about-cie-programme",
};

const pages = [
  { id: "audit", number: "01", name: "UX Audit", icon: "file" },
  { id: "wireframe", number: "02", name: "Homepage Wireframe", icon: "layout" },
  { id: "decisions", number: "03", name: "UX Decisions", icon: "layers" },
] as const;
type Page = (typeof pages)[number]["id"];
type IconName = "file" | "layout" | "layers" | "arrow" | "external" | "eye" | "compass" | "alert" | "target" | "search" | "people" | "link" | "desktop" | "mobile" | "image" | "book" | "home" | "shield";

const icons: Record<IconName, React.ReactNode> = {
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h6"/></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  external: <path d="M7 17 17 7M7 7h10v10"/>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
  alert: <><path d="m10.3 4.9-7.9 13A1.4 1.4 0 0 0 3.6 20h16.8a1.4 1.4 0 0 0 1.2-2.1l-7.9-13a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 1 1 0 6m2 3a5 5 0 0 1 3 4v2"/></>,
  link: <><path d="m10 13 4-4m-6 6-2 2a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m4 0 2-2a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0" transform="translate(1 0)"/></>,
  desktop: <><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/></>,
  mobile: <><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m3 16 5-4 4 4 4-5 5 5"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/></>,
  home: <><path d="m3 11 9-8 9 8M5 10v10h14V10m-9 10v-6h4v6"/></>,
  shield: <><path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className="shrink-0" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

function Crest() {
  return <svg aria-hidden="true" className="shrink-0" width="36" height="42" viewBox="0 0 36 42" fill="none">
    <path d="M18 2 33 7v13c0 8-5.8 14.7-15 19C8.8 34.7 3 28 3 20V7L18 2Z" stroke="#d6b78b" strokeWidth="1.2"/>
    <path d="M18 6 29 9.7V20c0 6.1-4.2 11.3-11 15-6.8-3.7-11-8.9-11-15V9.7L18 6Z" stroke="#d6b78b" strokeWidth=".65"/>
    <path d="M18 17c-2.5-2-4.5-2-7-1v9c2.5-1 4.5-1 7 1 2.5-2 4.5-2 7-1v-9c-2.5-1-4.5-1-7 1Zm0 0v9m0-16v3m-2-1.5h4" stroke="#d6b78b" strokeWidth="1" strokeLinejoin="round"/>
  </svg>;
}

const eyebrow = "text-sm font-semibold uppercase tracking-[0.13em]";
const frosted = "rounded-2xl border border-white shadow-[inset_0_1px_0_#fff,0_0_0_1px_var(--edge),0_8px_24px_var(--shade)] backdrop-blur-lg";
const paper = `${frosted} bg-linear-to-br from-white to-[var(--milk)]`;
const feature = `${frosted} bg-linear-to-br from-white/85 to-[var(--tint)]/70`;
const body = "text-sm leading-6 text-[#514e4e]";
const mutedLink = "inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline";
const solid = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#222225] px-4 py-2 text-sm font-semibold text-white hover:bg-[#414145]";
const outline = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#aaa] bg-white px-4 py-2 text-sm font-semibold text-[#262626] hover:bg-[#eee]";

const palettes = {
  rose: { "--canvas": "#faf5f5", "--bloom": "#ead4ed", "--wash": "#f5d8d1", "--milk": "#fdf7fa", "--tint": "#f3e2eb", "--edge": "rgba(107,57,87,.16)", "--shade": "rgba(89,47,75,.09)", "--accent": "#78364a", "--sidebar": "#281f2d", "--sidebar-glow": "#50354d", "--swatch": "#a35f7b" },
  teal: { "--canvas": "#f1f8f7", "--bloom": "#cce9e0", "--wash": "#d5e4f6", "--milk": "#f3fbf9", "--tint": "#dceeea", "--edge": "rgba(31,86,83,.18)", "--shade": "rgba(31,86,83,.1)", "--accent": "#215b55", "--sidebar": "#172c2e", "--sidebar-glow": "#285454", "--swatch": "#427a73" },
} satisfies Record<string, Record<`--${string}`, string>>;

function ColorToggle({ cool, onToggle }: { cool: boolean; onToggle: () => void }) {
  return <button type="button" role="switch" aria-label="Teal color theme" aria-checked={cool} onClick={onToggle} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white bg-white/80 px-3 text-sm font-semibold text-[var(--accent)] shadow-[0_0_0_1px_var(--edge)] hover:bg-white">
    <span aria-hidden="true" className="relative h-5 w-9 rounded-full border border-[var(--swatch)] bg-[var(--tint)]">
      <span className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-[var(--swatch)] motion-safe:transition-transform ${cool ? "translate-x-4" : ""}`}/>
    </span>
    {cool ? "Teal glass" : "Rose glass"}
  </button>;
}

function Source({ path, children, mono = false }: { path: keyof typeof paths; children: React.ReactNode; mono?: boolean }) {
  return <a href={base + paths[path]} target="_blank" rel="noreferrer" className={mono ? "inline-flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-[#242424] underline underline-offset-4" : mutedLink}>{children}<Icon name="external" size={15}/></a>;
}

const findings = [
  { title: "First impression", icon: "eye", tone: "On the website", text: "About Us and Admission are visible in the desktop header, alongside Call Now. There is no Contact link in that header. The hero is image-led; the written introduction identifying École Globale as an all-girls residential school appears after the hero.", path: "home", source: "Official homepage" },
  { title: "Navigation clarity", icon: "compass", tone: "On the website", text: "The Admission dropdown groups the procedure and fees sensibly. It also lists Online Registration Process and Online Application Process side by side, with no explanation in the menu. A parent who just wants to ask a question has to infer which action, if any, is intended for them.", path: "procedure", source: "Admission procedure" },
  { title: "Enquiry is harder to find on mobile", icon: "alert", tone: "Usability issue", text: "Desktop shows the enquiry form over the hero. On mobile, it sits below a full-screen carousel, and the header action calls the school rather than jumping to the form. A parent who cannot call must scroll to discover that written enquiry is available.", path: "home", source: "Homepage hero and form" },
  { title: "Make enquiry a direct action", icon: "target", tone: "Recommendation", text: "Keep the existing short form. Add an “Enquire about admissions” button in the hero that jumps to it, including on mobile. Put “View admission process” beside it as a secondary choice so asking a question does not feel like starting an application.", page: "wireframe", source: "See the proposed homepage" },
] as const;

function Heading({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return <header className="border-b border-[var(--edge)] pb-7">
    <p className={`${eyebrow} mb-2.5 w-fit rounded-full border border-white bg-white/65 px-3 py-1 text-[var(--accent)] shadow-[0_0_0_1px_var(--edge)]`}>{label}</p>
    <h1 className="font-display text-[clamp(2.75rem,5.4vw,4.55rem)] leading-[1.03] tracking-[-0.045em] text-[#252027]">{title}</h1>
    <p className="mt-3 max-w-[660px] text-base leading-7 text-[#514e4e]">{children}</p>
  </header>;
}

function Audit({ go }: { go: (page: Page) => void }) {
  return <>
    <Heading label="01 / Website research" title="UX Audit">A first-time parent’s journey from researching girls’ boarding schools to making an admission enquiry.</Heading>
    <section aria-labelledby="project-summary" className={`${paper} mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 p-5 sm:p-6`}>
      <div className="min-w-0 flex-1 basis-[32rem]">
        <h2 id="project-summary" className="font-display text-2xl tracking-tight">Project at a glance</h2>
        <p className={`${body} mt-2`}>I audited École Globale’s official website from the perspective of a parent considering boarding school for their daughter. On mobile, the written enquiry form sat below a full-screen carousel, while the header offered only a phone call as a direct contact action.</p>
        <p className={`${body} mt-2`}>I documented the findings and design decisions, then created a low-fidelity wireframe and a responsive HTML showcase. The proposal keeps the school’s academics, boarding and wellbeing information while adding a direct path to the existing three-field enquiry form. It is a demo, not a live redesign or a user-tested result.</p>
      </div>
      <a href={`${import.meta.env.BASE_URL}showcase.html`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:underline focus-visible:outline-[var(--accent)]">View website showcase <Icon name="arrow" size={16}/></a>
    </section>
    <section aria-labelledby="path-title" className={`${feature} mt-6 px-5 py-4.5 sm:px-6`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 id="path-title" className="flex items-center gap-2 text-base font-semibold"><Icon name="search" /> Research path</h2>
        <span className="rounded-full border border-[var(--edge)] bg-white/85 px-3 py-1 text-xs font-semibold text-[var(--accent)]">Desk research · 17 Dec 2026</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#332b33]">
        <a className="inline-flex min-h-11 items-center gap-1 text-[var(--accent)] underline underline-offset-4" href="https://www.google.com/search?q=Boarding+School+in+India" target="_blank" rel="noreferrer">Google: “Boarding School in India”<Icon name="external" size={14}/></a>
        <Icon name="arrow" size={15}/><span>Official website</span><Icon name="arrow" size={15}/><span>Admission enquiry</span>
      </div>
      <p className={body}>Google returned a rate limit, so no organic placement could be verified and no ads were opened. The school’s sitemap led to a relevant official article: <Source path="article">Top 10 International Boarding Schools in India 2026</Source>.</p>
    </section>
    <section className="mt-8" aria-labelledby="findings">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h2 id="findings" className="font-display text-[2rem] leading-tight tracking-[-0.025em]">Key findings</h2>
        <p className="text-sm text-[#575151]">Observations & proposed improvement</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {findings.map((item) => <article className={`${item.tone === "Recommendation" ? feature : paper} flex flex-col px-5 py-4.5 sm:px-6`} key={item.title}>
          <div className="flex items-center gap-3">
            <span className={`grid size-9 place-items-center rounded-lg border border-white shadow-[0_0_0_1px_var(--edge)] ${item.tone === "Usability issue" ? "bg-[#f6e9de] text-[#794321]" : "bg-[var(--tint)] text-[var(--accent)]"}`}><Icon name={item.icon}/></span>
            <span className="text-xs font-semibold uppercase tracking-[0.095em] text-[var(--accent)]">{item.tone}</span>
          </div>
          <h3 className="mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
          <p className={`${body} mt-1.5 flex-1`}>{item.text}</p>
          {"path" in item ? <Source path={item.path}>{item.source}</Source> : <button className={mutedLink} onClick={() => go(item.page)}>{item.source}<Icon name="arrow" size={15}/></button>}
        </article>)}
      </div>
    </section>
    <section className="mt-9" aria-labelledby="selection">
      <h2 id="selection" className="font-display text-[2rem] tracking-[-0.025em]">Website selection & reasoning</h2>
      <div className={`${paper} mt-4 grid gap-6 p-5 sm:p-6 xl:grid-cols-3`}>
        {([
          ["target", "Why this school?", "Its official site represents an all-girls residential school in Dehradun, a close match for a parent researching boarding for their daughter."],
          ["people", "Who is it for?", "The primary user is a parent or guardian shortlisting schools. Their daughter is a secondary user who may explore academics, boarding life and support."],
          ["link", "Why this website?", "It brings together programme, boarding, safety, admissions and school contact information. Parents can use it to check fit and decide whether to enquire."],
        ] as const).map(([icon, title, text]) => <div key={title}><h3 className="flex items-center gap-2 font-semibold"><Icon name={icon}/>{title}</h3><p className={`${body} mt-2`}>{text}</p></div>)}
      </div>
    </section>
    <section className="mt-8 border-t border-[var(--edge)] pt-5">
      <h2 className="text-base font-semibold">Evidence & scope</h2>
      <p className={`${body} mt-1`}>Reviewed official page content, navigation markup and responsive layout rules. No live enquiry or application was submitted, and no parent usability sessions were run.</p>
      <div className="flex flex-wrap gap-x-5"><Source path="about">About school</Source><Source path="application">Online application</Source><Source path="contact">Contact</Source><Source path="safety">Safety & wellbeing</Source><Source path="boarding">Pastoral care</Source></div>
    </section>
  </>;
}

const schoolLinks = [["About", "wf-about"], ["Academics & Boarding", "wf-study"], ["Student Wellbeing", "wf-safety"], ["Admissions", "wf-admissions"], ["Contact", "wf-contact"]] as const;

function Wireframe() {
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const confirmation = useRef<HTMLParagraphElement>(null);
  useEffect(() => { if (confirmed) confirmation.current?.focus(); }, [confirmed]);
  function jump(id: string) {
    setMenu(false);
    const element = document.getElementById(id);
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: "start" });
  }
  return <>
    <Heading label="02 / Low-fidelity concept" title="Homepage Wireframe">A grayscale homepage concept that keeps the school’s useful content and gives parents a direct path to the existing short enquiry form.</Heading>
    <div className="mt-6 flex flex-wrap justify-between gap-4">
      <div><h2 className="font-display text-[2rem] leading-tight">Proposed homepage</h2><p className={`${body} mt-1`}>Suggested Figma frames: 1440 px desktop and 390 px mobile.</p></div>
      <div role="group" aria-label="Wireframe viewport" className="flex h-fit rounded-lg border border-white bg-white/85 p-1 shadow-[0_0_0_1px_var(--edge)]">
        {([["Desktop", false, "desktop"], ["Mobile", true, "mobile"]] as const).map(([label, value, icon]) => <button key={label} type="button" aria-pressed={mobile === value} onClick={() => { setMobile(value); setMenu(false); }} className={`flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold ${mobile === value ? "bg-[#2b252e] text-white" : "text-[#514e4e] hover:bg-[#f3eee9]"}`}><Icon name={icon}/>{label}</button>)}
      </div>
    </div>
    <p className={`${body} mt-3 max-w-[735px]`}><strong>Review mobile first.</strong> At 390 px, it’s easier to see whether the enquiry action survives the narrower first screen. Use 1440 px to review desktop navigation and content hierarchy. The preview scales to the available space.</p>
    <div className={`mx-auto mt-5 overflow-hidden rounded-xl border border-[#aaa] bg-white text-[#222] ${mobile ? "max-w-[390px]" : ""}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#bbb] bg-[#ececec] px-4 py-3 text-sm text-[#424242]">
        <span aria-hidden="true" className="flex gap-1.5">{[1, 2, 3].map((n) => <span className="size-2 rounded-full bg-[#767676]" key={n}/>)}</span>
        <span>École Globale / Homepage concept</span>
      </div>
      <div className="@container">
        <header className="border-b border-[#c7c7c7] px-4 py-3 @min-[640px]:px-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold">ÉCOLE GLOBALE</span>
            <button type="button" aria-expanded={menu} aria-controls="wireframe-nav" className={`${outline} @min-[640px]:hidden`} onClick={() => setMenu(!menu)}>{menu ? "Close menu" : "Menu"}</button>
            <nav id="wireframe-nav" aria-label="Proposed school navigation" className={`${menu ? "flex" : "hidden"} w-full flex-wrap gap-x-4 border-t border-[#ddd] @min-[640px]:flex @min-[640px]:w-auto @min-[640px]:border-0`}>
              {schoolLinks.map(([label, id]) => <button className="min-h-11 text-left text-sm font-medium hover:underline" key={id} onClick={() => jump(id)}>{label}</button>)}
            </nav>
          </div>
        </header>
        <section id="wf-about" tabIndex={-1} className="grid scroll-mt-4 gap-6 border-b border-[#ccc] p-5 @min-[640px]:grid-cols-[1.2fr_1fr] @min-[640px]:p-8">
          <div>
            <p className="text-sm font-semibold">Dehradun, Uttarakhand · Grades IV–XII</p>
            <h3 className="mt-2 text-3xl leading-tight font-bold tracking-tight @min-[640px]:text-4xl">An all-girls boarding school in Dehradun</h3>
            <p className="mt-3 text-sm leading-6 text-[#424242]">École Globale International Girls’ School offers residential schooling with CBSE and Cambridge programmes.</p>
            <div className="mt-5 flex flex-wrap gap-2"><button type="button" className={solid} onClick={() => jump("wf-enquire")}>Enquire about admissions <Icon name="arrow" size={16}/></button><button type="button" className={outline} onClick={() => jump("wf-admissions")}>View admission process</button></div>
            <Source mono path="about">About the school</Source>
          </div>
          <div className="grid min-h-36 place-content-center justify-items-center gap-2 rounded-md border border-dashed border-[#777] bg-[#eee] text-sm text-[#444]"><Icon name="image" size={28}/>Campus image placeholder</div>
        </section>
        <section id="wf-study" tabIndex={-1} className="grid scroll-mt-4 gap-3 border-b border-[#ccc] p-5 @min-[640px]:grid-cols-2 @min-[640px]:p-8">
          <div className="rounded-md border border-[#aaa] p-4"><Icon name="book"/><h3 className="mt-2 text-lg font-bold">Academics</h3><p className="mt-1 text-sm leading-6">Explore the school’s CBSE and Cambridge programmes.</p><div className="flex flex-wrap gap-x-4"><Source mono path="cbse">CBSE</Source><Source mono path="cambridge">Cambridge</Source></div></div>
          <div className="rounded-md border border-[#aaa] p-4"><Icon name="home"/><h3 className="mt-2 text-lg font-bold">Boarding & facilities</h3><p className="mt-1 text-sm leading-6">See how boarding houses, dining and the infirmary fit into daily life.</p><div className="flex flex-wrap gap-x-4"><Source mono path="boarding">Boarding life</Source><Source mono path="campus">Campus & facilities</Source></div></div>
        </section>
        <section id="wf-safety" tabIndex={-1} className="scroll-mt-4 border-b border-[#ccc] bg-[#f2f2f2] p-5 @min-[640px]:p-8">
          <h3 className="flex items-center gap-2 text-xl font-bold"><Icon name="shield"/>Safety & student wellbeing</h3>
          <p className="mt-2 max-w-xl text-sm leading-6">The school describes visitor ID checks, supervision in boarding houses and support from the pastoral team, a counsellor and medical staff.</p>
          <Source mono path="safety">Read the school’s safety information</Source>
        </section>
        <section id="wf-admissions" tabIndex={-1} className="scroll-mt-4 border-b border-[#ccc] p-5 @min-[640px]:p-8">
          <h3 className="text-xl font-bold">Admission process</h3>
          <ol className="mt-4 grid gap-3 @min-[640px]:grid-cols-3">
            {[
              ["Register", "Submit the registration form with the required documents and fee."],
              ["Assessment & interaction", "The school assesses candidates and holds an interaction as described in its procedure."],
              ["Admission decision", "Offers are subject to the school’s admission criteria. Registration does not guarantee admission."],
            ].map(([title, text], i) => <li key={title} className="rounded-md border border-[#aaa] p-3"><span className="text-sm font-semibold">{i + 1}.</span> <strong className="text-sm">{title}</strong><p className="mt-1 text-sm leading-6">{text}</p></li>)}
          </ol>
          <div className="mt-2 flex flex-wrap gap-x-4"><Source mono path="procedure">Full admission procedure</Source><Source mono path="fees">Fee structure</Source></div>
        </section>
        <section id="wf-enquire" tabIndex={-1} className="grid scroll-mt-4 gap-5 bg-[#f2f2f2] p-5 @min-[640px]:grid-cols-2 @min-[640px]:p-8">
          <div><h3 className="text-xl font-bold">Enquire about admissions</h3><p className="mt-2 max-w-sm text-sm leading-6">Have a question before you apply? This enquiry is not an application.</p><p id="demo-note" className="mt-3 text-sm font-medium">Wireframe only. Use sample details; nothing is sent or saved.</p></div>
          <form aria-label="Demo admission enquiry" aria-describedby="demo-note" className="grid gap-3" onChange={() => setConfirmed(false)} onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); setConfirmed(true); }}>
            {([["Parent or guardian name", "text", "name"], ["Email address", "email", "email"], ["Phone number", "tel", "tel"]] as const).map(([label, type, name]) => <label key={name} className="grid gap-1 text-sm font-semibold">{label}<input type={type} name={name} required autoComplete="off" className="min-h-11 min-w-0 rounded border border-[#777] bg-white px-3 text-base font-normal"/></label>)}
            <button type="submit" className={`${solid} justify-self-start`}>Submit demo enquiry</button>
            {confirmed && <p tabIndex={-1} ref={confirmation} role="status" className="rounded border border-[#888] bg-white p-3 text-sm font-medium">Demo complete. No information was sent to the school.</p>}
          </form>
        </section>
        <footer id="wf-contact" tabIndex={-1} className="scroll-mt-4 border-t border-[#ccc] p-5 @min-[640px]:p-8">
          <h3 className="text-lg font-bold">Contact the school</h3>
          <p className="mt-2 text-sm leading-6">Village Horawalla, Near Sahaspur, Dehradun – 248197, Uttarakhand, India</p>
          <div className="flex flex-wrap gap-x-5">
            <a href="tel:+919557291888" className="inline-flex min-h-11 items-center text-sm underline">+91 9557291888</a>
            <a href="mailto:ecoleglobale@gmail.com" className="inline-flex min-h-11 items-center text-sm underline">ecoleglobale@gmail.com</a>
            <Source mono path="contact">Official contact page</Source>
          </div>
        </footer>
      </div>
    </div>
  </>;
}

const decisions = [
  ["Group navigation around parent questions", "Keep About, Admissions and academic content easy to recognise. Put boarding and student wellbeing in the main navigation rather than making a new parent work out whether care sits under Student Life or Pastoral Care. Contact gets its own link; the full site can keep its other pages."],
  ["Make the primary action visible before scrolling", "On the current mobile homepage, the form follows a full-screen carousel. A short school introduction and a named enquiry button now precede the image placeholder. “View admission process” stays secondary for parents still comparing options."],
  ["Keep enquiry separate from application", "The hero button jumps directly to the three-field form and moves focus to that section. Preserve the current name, email and phone fields, add visible labels that stay in place when typing, and explain that an enquiry is not an application."],
  ["Build trust with information parents can verify", "Keep the school’s programme links, boarding and safety information, full procedure and official contact details. Let parents check specific practices and ask questions before sharing application information; no new awards, testimonials or promises are added."],
];

function Decisions({ go }: { go: (page: Page) => void }) {
  return <>
    <Heading label="03 / Design rationale" title="UX Decisions">How the proposed layout helps parents understand the school, check whether it fits, and reach admissions without starting an application.</Heading>
    <section className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Design decisions">
      {decisions.map(([title, text], index) => <article className={`${paper} p-5 sm:p-6`} key={title}>
        <span className="grid size-9 place-items-center rounded-lg border border-white bg-[var(--tint)] text-sm font-semibold text-[var(--accent)] shadow-[0_0_0_1px_var(--edge)]">{String(index + 1).padStart(2, "0")}</span>
        <h2 className="mt-3 text-lg font-semibold tracking-tight">{title}</h2><p className={`${body} mt-2`}>{text}</p>
      </article>)}
    </section>
    <section className={`${feature} mt-8 p-5 sm:p-6`}>
      <h2 className="font-display text-[2rem] leading-tight">Figma implementation plan</h2>
      <p className={`${body} mt-2`}>The three views in this Make preview mirror the proposed Figma Design pages. Use the following structure if transferring the work to a native design file.</p>
      <ol className="mt-4 divide-y divide-[var(--edge)]">
        {(["Add the research path, evidence links, website selection and four findings.", "Use 390 px mobile and 1440 px desktop frames. Use grayscale, Auto Layout, reusable navigation, buttons and labelled form fields. Link the primary CTA to the form and the secondary CTA to the process overview.", "Record what changed, why and what to test next. Keep rationale separate from observations."] as const).map((text, index) => <li className="grid gap-1 py-3 text-sm sm:grid-cols-[220px_1fr] sm:gap-4" key={text}><strong>{pages[index].number} — {pages[index].name}</strong><span className="leading-6 text-[#514e4e]">{text}</span></li>)}
      </ol>
    </section>
    <section className="mt-8 border-t border-[var(--edge)] pt-5">
      <h2 className="font-display text-[2rem] leading-tight">What to test next</h2>
      <p className={`${body} mt-2 max-w-[700px]`}>Give first-time parents the task: “Ask about a place for your daughter without starting an application.” On the current site and the concept, observe the first click, whether they find the form without help, and whether they can explain the difference between an enquiry and an application. This is a proposed test, not a result.</p>
      <button className={mutedLink} onClick={() => go("wireframe")}>Open homepage wireframe <Icon name="arrow" size={15}/></button>
    </section>
  </>;
}

function currentPage(): Page {
  return pages.find((page) => `#${page.id}` === window.location.hash)?.id ?? "audit";
}

export default function App() {
  const [view, setView] = useState<Page>(currentPage);
  const [cool, setCool] = useState(false);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    function syncPage() { setView(currentPage()); }
    window.addEventListener("popstate", syncPage);
    window.addEventListener("hashchange", syncPage);
    return () => { window.removeEventListener("popstate", syncPage); window.removeEventListener("hashchange", syncPage); };
  }, []);
  function go(page: Page) {
    if (page === view) return;
    window.history.pushState(null, "", `#${page}`);
    setView(page);
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }
  const active = pages.find((page) => page.id === view)!;
  return <div style={palettes[cool ? "teal" : "rose"] as CSSProperties} className="min-h-screen bg-[var(--canvas)] bg-[radial-gradient(ellipse_at_85%_6%,var(--bloom)_0%,transparent_52%),radial-gradient(ellipse_at_31%_48%,var(--wash)_0%,transparent_48%)] text-[#28232b] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
    <aside className="flex flex-col border-white/30 bg-linear-to-br from-[var(--sidebar-glow)] to-[var(--sidebar)] text-[#f5eff3] lg:sticky lg:top-0 lg:h-screen lg:border-r">
      <div className="flex items-center gap-3 px-5 py-5 lg:px-6 lg:pt-8 lg:pb-7">
        <Crest/><div><p className="font-display text-2xl leading-tight tracking-[-0.025em]">École Globale</p><p className="mt-1 text-sm leading-tight text-[#dcd0dc]">International Girls’ School</p></div>
      </div>
      <div className="mx-5 border-t border-white/20 pt-4 pb-4 lg:mx-4 lg:pt-6">
        <p className={`${eyebrow} mb-2 px-2 text-[#d8b994]`}>Assignment pages</p>
        <nav aria-label="Assignment pages" className="flex flex-wrap gap-1 lg:flex-col">
          {pages.map((page) => <a href={`#${page.id}`} key={page.id} aria-current={view === page.id ? "page" : undefined} onClick={(event) => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); go(page.id); }} className={`flex min-h-11 items-center gap-2.5 rounded-lg border px-2.5 py-2 text-sm font-medium ${view === page.id ? "border-white/35 bg-white/12 text-white shadow-[inset_0_1px_0_#ffffff26] backdrop-blur-md" : "border-transparent text-[#e4dbe4] hover:bg-white/10"}`}><Icon name={page.icon} size={16}/><span className="font-mono text-xs text-[#e2c6d5]">{page.number}</span>{page.name}</a>)}
        </nav>
      </div>
      <div className="mt-auto hidden px-6 pb-6 lg:block"><div className="border-t border-white/20 pt-5"><p className="text-sm font-semibold">UI/UX Design Internship</p><p className="mt-1 text-sm leading-6 text-[#dcd0dc]">Website evaluation &<br/>admissions wireframe</p></div></div>
    </aside>
    <div className="min-w-0">
      <div className="border-b border-white bg-white/65 shadow-[0_1px_0_var(--edge)] backdrop-blur-xl">
        <div className="mx-auto flex min-h-15 max-w-[1190px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-8 xl:px-12">
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-[#514852]"><span>Internship Assignment</span><span aria-hidden="true" className="text-[#7b6776]">/</span><strong className="text-[#312a32]">{active.name}</strong></p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <ColorToggle cool={cool} onToggle={() => setCool((value) => !value)}/>
            <a className={mutedLink} href={`${import.meta.env.BASE_URL}showcase.html`}>Website showcase <Icon name="arrow" size={15}/></a>
            <a className={mutedLink} href={base} target="_blank" rel="noreferrer">Official website <Icon name="external" size={15}/></a>
          </div>
        </div>
      </div>
      <main ref={main} tabIndex={-1} className="mx-auto max-w-[1190px] px-5 pt-8 pb-12 outline-none sm:px-8 sm:pt-10 xl:px-12">
        {view === "audit" && <Audit go={go}/>}
        {view === "wireframe" && <Wireframe/>}
        {view === "decisions" && <Decisions go={go}/>}
        <footer className="mt-10 flex flex-wrap justify-between gap-2 border-t border-[var(--edge)] pt-4 text-sm text-[#514e4e]"><span>École Globale · Internship case study</span><span>Independent evaluation · Not an official school website</span></footer>
      </main>
    </div>
  </div>;
}
