const experience = [
  {
    when: "2026 to Present",
    title: "HR Systems / Recruiting Operations",
    org: "CarMax",
    body: "Contract role through Robert Half. Workday troubleshooting, recruiting process analysis, and figuring out why a business process did something nobody expected.",
    tech: "Workday · process analysis · recruiting ops",
  },
  {
    when: "2024",
    title: "Code Team Member",
    org: "RLVNT",
    body: "Summer internship in Richmond, and my first time writing Swift. Developed and tested features for an e-commerce iOS app, including user authentication, product browsing, and payment functionality with an Apple Pay prototype. Worked in a multi developer GitHub workflow with branching.",
    tech: "Swift · SwiftUI · PassKit · GitHub",
  },
  {
    when: "2026",
    title: "B.S. Computer Science",
    org: "William & Mary",
    body: "Relevant coursework: network systems, human computer interaction, cybersecurity.",
    tech: "",
  },
];

const projects = [
  {
    when: "2026 to Present",
    title: "soccer-match-api",
    href: "https://github.com/jvvargas350/soccer-match-api",
    visual: null,
    body: "FastAPI backend for retrieving and processing real soccer match data. Right now I am hardening the foundation with PostgreSQL migrations and API key access controls. Next up is an MCP server and AI match summaries. The end goal is backtested match predictions.",
    tech: "Python · FastAPI · PostgreSQL · Alembic",
  },
  {
    when: "2026 to Present",
    title: "soccer-data-platform",
    href: null,
    visual: "sources → raw landing → entity resolution → quality gates → published tables",
    body: "Companion data pipeline so the API is not limited by a provider cap of 100 requests a day. Raw inputs are preserved with checksums and provenance, team and player identities are resolved across sources, and quality gates run before anything is published.",
    tech: "Python · DuckDB · data quality · entity resolution",
  },
  {
    when: "2025",
    title: "FeedFinder",
    href: null,
    visual: null,
    body: "HCI course project with a four person team. FeedFinder is a social app that connects college students through shared music taste instead of photos. I ran the survey (26 responses) and student interviews, built the prototype, and led usability testing and heuristic evaluation. Then I fixed the navigation and feedback problems users actually hit. The prototype covers onboarding, artist swiping, profiles, groups, and messaging. A live Spotify integration was planned and simulated for the final prototype.",
    tech: "React · TypeScript · Supabase · user research · usability testing",
  },
  {
    when: "Capstone",
    title: "Network Traffic Classification",
    href: null,
    visual: "bars",
    body: "Network Systems capstone on website fingerprinting. The question was whether you can tell which website someone visited from encrypted traffic metadata alone, without URLs or payloads. I collected about half of our 140 Wireshark captures across seven sites and worked on the model. We extracted 28 metadata features and rethought them, using normalized rates and ratios instead of raw packet counts. A 200 tree Random Forest reached 86% accuracy and 0.86 macro F1 on a held out test set, up from a 64% logistic regression baseline.",
    tech: "Python · Scapy · Pandas · scikit-learn · Wireshark",
  },
  {
    when: "Coursework",
    title: "Mini-TCP",
    href: "https://github.com/jvvargas350/mini-tcp",
    visual: "CLOSED → LISTEN → SYN_RCVD → ESTABLISHED → FIN_WAIT → TIME_WAIT",
    body: "Implemented a simplified TCP protocol in Java over UDP, for reliable communication on an unreliable network layer. The core is a finite state machine covering connection establishment, graceful termination, and the states in between. Retransmission timers and acknowledgment handling provide packet loss recovery, duplicate control packets are handled, and a demultiplexer routes incoming datagrams to the right connection.",
    tech: "Java · UDP · state machines · socket programming · timers",
  },
];

const skills = [
  ["Languages", "Python, Java, TypeScript, Swift, SQL, C++, C"],
  ["Backend and data", "FastAPI, PostgreSQL, DuckDB, Supabase, Pandas, scikit-learn"],
  ["Frontend", "React, SwiftUI, Tailwind CSS"],
  ["Cybersecurity", "Kali Linux, Wireshark, Nmap, Nessus, Metasploit, Hashcat"],
  ["Tools", "Git, GitHub, Xcode, Gradle, VS Code, Workday"],
];

function AccuracyBars() {
  return (
    <div className="visual bars" aria-label="Model accuracy comparison">
      <div className="bar-row">
        <span>Logistic regression</span>
        <div className="track"><div className="fill dim" style={{ width: "64%" }} /></div>
        <span>64%</span>
      </div>
      <div className="bar-row">
        <span>Random Forest</span>
        <div className="track"><div className="fill" style={{ width: "86%" }} /></div>
        <span>86%</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="layout">
      <aside className="side">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="photo" src="/joe.jpg" alt="Joe Vargas" width={72} height={72} />
          <h1>Joe Vargas</h1>
          <p className="role">Software developer</p>
          <p className="intro">
            Computer science graduate from William &amp; Mary. I work in HR
            systems at CarMax and build soccer data tools in my spare time.
          </p>
          <nav className="menu" aria-label="Sections">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </nav>
        </div>
        <div className="social">
          <a href="https://github.com/jvvargas350">GitHub</a>
          <a href="https://www.linkedin.com/in/joe-vargas-b287832a1">LinkedIn</a>
          <a href="mailto:joevv350@gmail.com">Email</a>
          <a href="/resume.pdf">Resume</a>
        </div>
      </aside>

      <main className="main">
        <section id="about">
          <h2>About</h2>
          <p>
            I graduated from <strong>William &amp; Mary</strong> in 2026 with a
            B.S. in computer science. My coursework leaned practical. For my
            network systems capstone I worked on classifying encrypted
            traffic, and in an HCI class we researched, prototyped, and
            usability tested a social app.
          </p>
          <p>
            Right now I work in HR systems and recruiting operations at{" "}
            <strong>CarMax</strong> through Robert Half, mostly Workday
            troubleshooting and process analysis. Outside of work I am
            teaching myself AI engineering by building on a soccer match API.
            The long term goal is match prediction, including a player impact
            score in the spirit of baseball&apos;s WAR.
          </p>
          <p>
            Outside of that, I follow the Premier League and spend a lot of
            my free time reading, hiking, and watching movies.
          </p>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article className="row" key={job.title}>
              <div className="when">{job.when}</div>
              <div>
                <h3>
                  {job.title} · <span>{job.org}</span>
                </h3>
                <p>{job.body}</p>
                {job.tech ? <div className="tech">{job.tech}</div> : null}
              </div>
            </article>
          ))}
          <p className="more">
            <a href="/resume.pdf">View full resume ↗</a>
          </p>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          {projects.map((project) => (
            <article className="row" key={project.title}>
              <div className="when">{project.when}</div>
              <div>
                <h3>
                  {project.href ? (
                    <a href={project.href}>{project.title} <span>↗</span></a>
                  ) : (
                    project.title
                  )}
                </h3>
                {project.visual === "bars" ? (
                  <AccuracyBars />
                ) : project.visual ? (
                  <div className="visual flow">{project.visual}</div>
                ) : null}
                <p>{project.body}</p>
                <div className="tech">{project.tech}</div>
              </div>
            </article>
          ))}
          <p className="more">
            <a href="https://github.com/jvvargas350">View all projects on GitHub ↗</a>
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(([group, items]) => (
              <div className="skill-row" key={group}>
                <dt>{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <footer>
          Built with Next.js, deployed on Vercel. Set in Inter.
        </footer>
      </main>
    </div>
  );
}
