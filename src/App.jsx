import { useState } from "react";

export default function AIClubWebsite() {
  const navItems = ["Home", "About", "Events", "Projects", "Resources", "Contact"];
  const [currentPage, setCurrentPage] = useState("Home");

  const offerings = [
    {
      title: "Hands-On Projects",
      text: "Work on real AI-based applications with fellow students and build practical experience you can talk about on your resume.",
    },
    {
      title: "Workshops",
      text: "Learn tools like ChatGPT, Python, analytics platforms, and other emerging AI technologies through guided sessions.",
    },
    {
      title: "Career Preparation",
      text: "Develop technical and professional skills for internships, research opportunities, and future careers.",
    },
    {
      title: "Community",
      text: "Collaborate with students interested in business, cybersecurity, healthcare, data, and innovation.",
    },
  ];

  const events = [
    {
      title: "Weekly Club Meetings",
      text: "Students gather together every week on Thursday from 3:30PM to 5:00PM to discuss related topics including project planning, club management, and teamwork exercises. Members are encouraged to bring friends and other guests along.",
    },
    {
      title: "AI Tools Workshops",
      text: "Several activities are provided for practical use and academic advancement such as practice vibe-coding sessions, developing chatbots, providing data for statistical analysis, creating working games using AI, and much more. Potential tournaments for healthy rivalry amongst members is currently in the works, stay tuned.",
    },
    {
      title: "Guest Speaker Sessions",
      text: "On occasion, S²AIL will invite professional experts and faculty in various fields such as cybersecurity, analytics, and much more to speak about their experience with AI in the real world. Members will gain extremely valuable and insightful information from these special meetings, and are encouraged to share their own findings as well.",
    },
    {
      title: "Project Showcase Sessions",
      text: "During showcase nights, students are supported in their chance to rise up to the occasion and present their research no matter how intensive or superficial. Encouraged to share prototypes created through AI or assisted by, the league offers a productive environment to present progress with individual projects.",
    },
  ];

  const projects = [
    "Chatbot Development",
    "Cybersecurity + AI Applications",
    "Data Visualization Projects",
    "AI Website Development",
    "Research Explorations",
    "Automation Tools",
  ];

  const resources = [
    {
      title: "Beginner Resources",
      items: [
        "AI overview session",
        "Peer guide buddy",
        "How-to guides",
        "Youtube channel tutorials",
      ],
    },
    {
      title: "Club Tools",
      items: [
        "ChatGPT Plus",
        "Codex",
        "Claude",
        "Gemini Pro",
      ],
    },
    {
      title: "Career Resources",
      items: [
        "Internship preparation",
        "Resume review",
        "Career guidance",
        "Networking opportunities",
      ],
    },
  ];

  const youtubeGuides = [
    {
      name: "Linus Tech Tips",
      url: "https://www.youtube.com/@LinusTechTips",
    },
    {
      name: "Cybernews",
      url: "https://www.youtube.com/@cybernews",
    },
    {
      name: "AI Explained",
      url: "https://www.youtube.com/@aiexplained-official",
    },
    {
      name: "The AI Daily Brief",
      url: "https://www.youtube.com/@TheAIDailyBrief",
    },
  ];

  const techNews = [
    {
      category: "Cybersecurity News",
      site: "The Hacker News",
      url: "https://thehackernews.com/",
      text: "A cybersecurity-focused news site covering breaches, vulnerabilities, malware, privacy issues, and security research updates.",
    },
    {
      category: "Artificial Intelligence News",
      site: "AI News",
      url: "https://artificialintelligence-news.com/",
      text: "A dedicated artificial intelligence news platform covering breakthroughs, research developments, industry adoption, policy discussions, and emerging trends shaping the future of AI.",
    },
    {
      category: "Business Analytics News",
      site: "MIT Sloan Management Review",
      url: "https://sloanreview.mit.edu/topic/analytics-business-intelligence/",
      text: "A business-focused resource for analytics, artificial intelligence, management strategy, and data-driven decision-making insights.",
    },
  ];

  const PageShell = ({ eyebrow, title, description, children }) => (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        {description ? <p className="mt-5 text-lg leading-8 text-slate-300">{description}</p> : null}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );

  const renderPage = () => {
    switch (currentPage) {
      case "Home":
        return (
          <>
            <section className="relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_left,rgba(139,92,246,0.2),transparent_35%)]" />
              <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
                <div className="flex flex-col justify-center">
                  <span className="mb-4 inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
                    Explore • Build • Innovate
                  </span>
                  <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
                    Salem State Artificial Intelligence League
                  </h1>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                    A student-led organization committed to spreading awareness of AI and inspiring students and professionals alike to collaborate with peers and colleagues in preparation for the future of technology. Tomorrow’s leaders are today’s learners.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <button
                      onClick={() => setCurrentPage("Contact")}
                      className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]"
                    >
                      Contact the League
                    </button>
                    <button
                      onClick={() => setCurrentPage("Events")}
                      className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
                    >
                      View Events
                    </button>
                    <button
                      onClick={() => setCurrentPage("Projects")}
                      className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                    >
                      Explore Projects
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 self-center">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Mission</p>
                    <p className="mt-3 text-lg leading-8 text-slate-200">
                      Empowering students of all majors to participate in a collaborative environment to further use AI ethically, intelligently, and responsibly. Let’s bridge the gap between theory and reality together.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 bg-slate-900 p-5">
                      <p className="text-2xl font-bold">All Majors Welcome</p>
                      <p className="mt-2 text-sm text-slate-400">Beginners and experienced professionals alike, the SSU AI club invites you to come join our team.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-slate-900 p-5">
                      <p className="text-2xl font-bold">Real-World Projects</p>
                      <p className="mt-2 text-sm text-slate-400">Work together with like-minded peers to conduct experiments, learn practical AI usage, and build your portfolio.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-16">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Our Mission</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">S²AIL: A Centralized Hub</h2>
                <p className="mt-5 text-lg leading-8 text-slate-300">
                  We strive to provide students with the best possible opportunities in exploring and working with AI in a constructive environment through hands-on workshops, in-depth research, and thoughtful discussion, free of judgement and full of support.
                </p>
              </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 pb-20">
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">What We Offer</p>
                <h2 className="mt-2 text-3xl font-bold md:text-4xl">Created to GROW: Goals, Reality, Option, & Will</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {offerings.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        );

      case "About":
        return (
          <PageShell
            eyebrow="About"
            title="About S²AIL"
            description="Bridging the divide between thought and innovation one query at a time."
          >
            <div className="grid gap-8 md:grid-cols-[1.3fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-2xl font-semibold">Our Purpose</h3>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  S²AIL was founded in order to create a space where students can learn about artificial intelligence through conducting fun experiments, collaborating with peers, working on projects, and growing their academic and professional careers. As we aim to expand our understanding of AI in the pursuit of knowledge, we welcome every and all majors who are interested in exploring the ever-growing world of AI, and we hope to see you join us in our dedicated endeavours.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900 p-8">
                <h3 className="text-2xl font-semibold">Our Goals</h3>
                <ul className="mt-5 space-y-3 text-slate-300 list-disc pl-6">
                  <li>Promoting ethical and responsible use of AI</li>
                  <li>Improving AI literacy and understanding</li>
                  <li>Building technical skills through hands-on projects</li>
                  <li>Supporting collaboration between peers</li>
                  <li>Creating opportunities for networking with professionals</li>
                  <li>Establishing safe, welcoming community</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8">
              <h3 className="text-2xl font-semibold">Who Should Join</h3>
              <p className="mt-4 max-w-4xl text-base leading-8 text-slate-200">
                Students who will greatly benefit from joining are individuals with a passion for cybersecurity, business analytics, healthcare technology, management scientists, aspiring software engineers, creative artists, financial studies, and economists. All are encouraged to apply, no experience required at all.
              </p>
            </div>
          </PageShell>
        );

      case "Events":
        return (
          <PageShell
            eyebrow="Events"
            title="Club Activities"
            description="Our league hosts regular meetings that involve various activities related to AI such as technology focused discussions, collaborative workshop sessions, guest speaker spotlights, and current news updates within the AI sphere."
          >
            <div className="grid gap-6 md:grid-cols-2">
              {events.map((event) => (
                <div key={event.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                  <h3 className="text-xl font-semibold">{event.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{event.text}</p>
                </div>
              ))}
            </div>
          </PageShell>
        );

      case "Projects":
        return (
          <PageShell
            eyebrow="Projects"
            title="Student Works"
            description=""
          >
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-2xl font-semibold">Project Focus Areas</h3>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  Students of all majors are heavily encouraged to contribute work and/or research for constructive feedback, or simply to be further discussed with like-minded peers. Current members are also free to submit projects for the aforementioned reasons and a potential highlight spot on the club’s website.
                </p>
                <button
                  onClick={() => setCurrentPage("Contact")}
                  className="mt-8 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
                >
                  Submit Your Project
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                  <div key={project} className="rounded-3xl border border-white/10 bg-slate-900 p-5 text-sm font-medium text-slate-200">
                    {project}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8">
              <h3 className="text-2xl font-semibold mb-6">Student Highlight</h3>

              <div className="grid gap-6 md:grid-cols-[260px_1fr] items-center">
                <div className="flex h-[260px] w-[260px] items-center justify-center rounded-3xl border-2 border-dashed border-white/20 bg-white/5 text-center text-sm font-semibold tracking-wide text-slate-300">
                  HIGHLIGHT EXPECTEE
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-lg text-slate-300">
                  This is where YOU may be featured on our page by submitting your project and/or research. Contact us today and secure your spot on our highlight section!
                </div>
              </div>
            </div>
          </PageShell>
        );

      case "Resources":
        return (
          <PageShell
            eyebrow="Resources"
            title="Helpful Materials"
            description=""
          >
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {resources.map((section) => (
                <div key={section.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-semibold">{section.title}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                    {section.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-semibold">Youtube Guides</h3>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                  {youtubeGuides.map((guide) => (
                    <li key={guide.name}>
                      • <a href={guide.url} target="_blank" rel="noreferrer" className="text-cyan-200 hover:text-cyan-100 underline underline-offset-4">
                        {guide.name} YouTube Channel
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8">
              <h3 className="text-2xl font-semibold">Tech Sphere News</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
                Explore trusted websites that provide current updates across cybersecurity, artificial intelligence, and business analytics.
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {techNews.map((news) => (
                  <a
                    key={news.category}
                    href={news.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">{news.category}</p>
                    <h4 className="mt-3 text-xl font-semibold text-white">{news.site}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{news.text}</p>
                    <p className="mt-5 text-sm font-semibold text-cyan-200">Visit Website →</p>
                  </a>
                ))}
              </div>
            </div>
          </PageShell>
        );

      case "Contact":
        return (
          <PageShell
            eyebrow="Contact"
            title="Get in touch with the League"
            description="Have questions about meetings, membership, or projects? Reach out and get involved with the Salem State Artificial Intelligence League."
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <div className="space-y-3 text-slate-300">
                  <p><span className="font-semibold text-white">Club Email:</span> ai-club@salemstate.edu</p>
                  <p><span className="font-semibold text-white">President Email:</span> w_spring@salemstate.edu</p>
                  <p><span className="font-semibold text-white">Faculty Email:</span> ajain@salemstate.edu</p>
                  <p><span className="font-semibold text-white">Instagram:</span> COMING SOON</p>
                  <p><span className="font-semibold text-white">YouTube:</span> COMING SOON</p>
                  <p><span className="font-semibold text-white">Meeting Location:</span> Bertolon School of Business in CC115 on Central Campus</p>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl">
                <h3 className="text-2xl font-semibold">Send a Message</h3>
                <div className="mt-6 grid gap-4">
                  <input className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Name" />
                  <input className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Email" />
                  <input className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Major" />
                  <textarea className="min-h-[140px] rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm outline-none placeholder:text-slate-500" placeholder="Message" />
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLSfFo-qY7Ryt1hNJLa57TDgkeWgRU3iaZFaNeqsXkyfkWl4z6A/viewform?usp=publish-editor" target="_blank" rel="noreferrer" className="inline-flex justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
                    Send Message
                  </a>
                </div>
              </div>
            </div>
          </PageShell>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold tracking-wide">Salem State Artificial Intelligence League</p>
            <p className="text-sm text-slate-400">Official Club Website</p>
          </div>
          <nav className="hidden gap-2 md:flex md:flex-wrap md:justify-end">
            {navItems.map((item) => {
              const active = currentPage === item;
              return (
                <button
                  key={item}
                  onClick={() => setCurrentPage(item)}
                  className={`rounded-xl px-4 py-2 text-sm transition ${
                    active
                      ? "bg-white text-slate-950 font-semibold"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main>{renderPage()}</main>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Salem State Artificial Intelligence League</p>
          <p>MIS 450 Capstone Team Project</p>
        </div>
      </footer>
    </div>
  );
}
