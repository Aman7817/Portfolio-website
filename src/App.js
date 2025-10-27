// import React from "react";
// import "./index.css";

// function App() {
//   const name = "Aman Singh";
//   const role = "Backend / Full Stack Developer";
//   const tagline = "Building scalable web apps, automation & accessibility tools";
//   const email = "amansingh052005@gmail.com";
//   const phone = "+91 78178 76729";
//   const linkedin = "https://linkedin.com/in/aman7817";
//   const github = "https://github.com/Aman7817";
//   const resumeLink = github;

//   const skills = [
//     "Node.js",
//     "Express.js",
//     "React.js",
//     "MongoDB",
//     "REST APIs",
//     "Puppeteer",
//     "JWT Auth",
//     "WebSockets",
//     "Background Jobs (Inngest)",
//     "Tailwind CSS",
//   ];

//   const projects = [
//     {
//       title: "Crowdsourced Price Tracker",
//       desc: "MERN app that tracks product prices, scraping with Puppeteer and sending alerts.",
//       tech: "React, Node.js, Express, MongoDB, Puppeteer, Nodemailer",
//       link: "https://github.com/Aman7817/crowdsourced-price-tracker",
//     },
//     {
//       title: "AI-Powered Ticket Management System",
//       desc: "Backend modules for automated ticket classification & routing using Google Gemini.",
//       tech: "Node.js, Express, MongoDB, AI APIs, Inngest",
//       link: "https://github.com/Aman7817/AI-ticket-system",
//     },
//     {
//       title: "Web Accessibility Testing Platform",
//       desc: "Full-stack platform to scan sites for WCAG issues using Puppeteer and produce accessibility reports.",
//       tech: "React, Node.js, Puppeteer, MongoDB",
//       link: "https://accessibility-scanner-website-qg5h.vercel.app/",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-gray-100 font-sans text-slate-900">
//       <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-extrabold tracking-tight">{name}</h1>
//           <p className="text-sm text-slate-600">
//             {role} — {tagline}
//           </p>
//         </div>
//         <nav className="flex items-center gap-4">
//           <a href="#projects" className="text-sm hover:underline">
//             Projects
//           </a>
//           <a href="#skills" className="text-sm hover:underline">
//             Skills
//           </a>
//           <a href="#contact" className="text-sm hover:underline">
//             Contact
//           </a>
//         </nav>
//       </header>

//       <main className="max-w-5xl mx-auto px-6 py-6">
//         {/* Hero Section */}
//         <section className="grid md:grid-cols-3 gap-8 items-center bg-white shadow-md rounded-2xl p-8">
//           <div className="md:col-span-2">
//             <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
//               Hi, I’m {name} 👋
//             </h2>
//             <p className="text-slate-600 leading-relaxed mb-4">
//               I build backend systems, automation pipelines, and full-stack web
//               applications. I love designing RESTful APIs, working with
//               background jobs and web scraping, and shipping production-ready
//               apps that solve real problems.
//             </p>

//             <div className="flex flex-wrap gap-3">
//               <a
//                 href={resumeLink}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-sm shadow-sm hover:opacity-95"
//               >
//                 View GitHub
//               </a>
//               <a
//                 href={`mailto:${email}`}
//                 className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 text-sm hover:bg-slate-50"
//               >
//                 Email Me
//               </a>
//             </div>
//           </div>

//           <div className="flex flex-col items-center justify-center">
//             <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white text-lg font-bold shadow-lg">
//               AS
//             </div>
//             <p className="mt-4 text-center text-sm text-slate-600">
//               Final-year B.Tech · Cloud Computing · 250+ DSA
//             </p>
//           </div>
//         </section>

//         {/* Projects */}
//         <section id="projects" className="mt-8">
//           <h3 className="text-xl font-bold mb-4">Selected Projects</h3>
//           <div className="grid md:grid-cols-3 gap-6">
//             {projects.map((p) => (
//               <article
//                 key={p.title}
//                 className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition"
//               >
//                 <h4 className="font-semibold text-lg">{p.title}</h4>
//                 <p className="text-sm text-slate-600 mt-2">{p.desc}</p>
//                 <p className="mt-3 text-xs text-slate-500">Tech: {p.tech}</p>
//                 <div className="mt-4 flex gap-3">
//                   <a
//                     href={p.link}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="text-sm px-3 py-1 rounded-md border border-slate-200"
//                   >
//                     View
//                   </a>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* Skills */}
//         <section id="skills" className="mt-8 grid md:grid-cols-3 gap-6">
//           <div className="md:col-span-2 bg-white rounded-xl shadow p-6">
//             <h4 className="font-semibold text-lg">About & Experience</h4>
//             <p className="text-sm text-slate-600 mt-3 leading-relaxed">
//               I focus on building reliable backend systems and full-stack tools
//               that simplify processes. I've implemented authentication,
//               background job processors, webhooks, and accessibility scanning
//               tools; I enjoy automating workflows and improving overall system
//               reliability.
//             </p>

//             <div className="mt-4">
//               <h5 className="text-sm font-medium">Education</h5>
//               <p className="text-xs text-slate-500">
//                 B.Tech in Computer Science & Cloud Computing — Invertis
//                 University (2022–2026)
//               </p>
//             </div>

//             <div className="mt-4">
//               <h5 className="text-sm font-medium">Achievements</h5>
//               <ul className="text-xs text-slate-500 list-disc list-inside mt-2">
//                 <li>250+ DSA problems solved</li>
//                 <li>Active open-source contributor (AI & automation)</li>
//                 <li>Multiple full-stack deployments (Vercel/Heroku)</li>
//               </ul>
//             </div>
//           </div>

//           <aside className="bg-white rounded-xl shadow p-6">
//             <h5 className="font-semibold">Skills</h5>
//             <div className="mt-3 flex flex-wrap gap-2">
//               {skills.map((s) => (
//                 <span
//                   key={s}
//                   className="text-xs px-3 py-1 rounded-full border border-slate-200"
//                 >
//                   {s}
//                 </span>
//               ))}
//             </div>
//           </aside>
//         </section>

//         {/* Contact */}
//         <section id="contact" className="mt-8 bg-white rounded-xl shadow p-6">
//           <h4 className="font-semibold text-lg">Contact</h4>
//           <p className="text-sm text-slate-600 mt-2">
//             I’m open to internships and full-time roles. Reach out and let’s
//             build something great.
//           </p>

//           <div className="mt-4 grid md:grid-cols-3 gap-4">
//             <div>
//               <h6 className="text-xs font-medium">Email</h6>
//               <a href={`mailto:${email}`} className="text-sm block mt-1">
//                 {email}
//               </a>
//             </div>
//             <div>
//               <h6 className="text-xs font-medium">Phone</h6>
//               <a href={`tel:${phone}`} className="text-sm block mt-1">
//                 {phone}
//               </a>
//             </div>
//             <div>
//               <h6 className="text-xs font-medium">Profiles</h6>
//               <div className="flex gap-3 mt-1">
//                 <a
//                   href={linkedin}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-sm"
//                 >
//                   LinkedIn
//                 </a>
//                 <a
//                   href={github}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-sm"
//                 >
//                   GitHub
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         <footer className="mt-8 text-center text-sm text-slate-500 pb-8">
//           Built with ❤️ by {name} •{" "}
//           <a href={github} className="underline">
//             GitHub
//           </a>
//         </footer>
//       </main>
//     </div>
//   );
// }

// export default App;



import React from "react";
import "./index.css";

function App() {
  const name = "Aman Singh";
  const role = "Backend / Full Stack Developer";
  const tagline = "Crafting scalable backends & modern web apps";
  const email = "amansingh052005@gmail.com";
  const phone = "+91 78178 76729";
  const linkedin = "https://linkedin.com/in/aman7817";
  const github = "https://github.com/Aman7817";

  const skills = [
    "Node.js",
    "javaScript",
    "c++",
    "Express.js",
    "React.js",
    "MongoDB",
    "REST APIs",
    "JWT Auth",
    "WebSockets",
    "AWS",
    "Docker",
    "Background Jobs",
    "Tailwind CSS",
    "Puppeteer",
  ];

  const projects = [
    {
      title: "Crowdsourced Price Tracker",
      desc: "Tracks product prices using Puppeteer scraping & notifies users via email.",
      tech: "React, Node.js, Express, MongoDB, Puppeteer, Nodemailer",
      link: "https://github.com/Aman7817/crowdsourced-price-tracker",
    },
    {
      title: "AI Ticket Management System",
      desc: "Automates issue classification & assignment using Google Gemini and Inngest jobs.",
      tech: "Node.js, Express, MongoDB, AI APIs",
      link: "https://github.com/Aman7817/AI-ticket-system",
    },
    {
      title: "Accessibility Testing Platform",
      desc: "Scans sites for WCAG issues using Puppeteer and generates detailed reports.",
      tech: "React, Node.js, Puppeteer, MongoDB",
      link: "https://accessibility-scanner-website-qg5h.vercel.app/",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-gray-100 font-sans">
      {/* Navbar */}
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">{name}</h1>
        <nav className="flex gap-6 text-sm text-gray-300">
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section className="text-center py-16">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Hi, I’m {name} 👋
          </h2>
          <p className="text-lg mt-4 text-gray-400">{role}</p>
          <p className="text-sm text-gray-400 mt-2">{tagline}</p>

          <div className="flex justify-center gap-4 mt-8">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:scale-105 transition"
            >
              GitHub
            </a>
            <a
              href={`mailto:${email}`}
              className="px-5 py-2 rounded-md border border-gray-700 hover:bg-gray-800 transition"
            >
              Email Me
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-bold text-cyan-400 mb-6">Projects</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div
                key={p.title}
                className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800 hover:border-cyan-500 transition-all"
              >
                <h4 className="text-lg font-semibold text-white">{p.title}</h4>
                <p className="text-sm text-gray-400 mt-2">{p.desc}</p>
                <p className="text-xs text-gray-500 mt-3">Tech: {p.tech}</p>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-4 text-cyan-400 hover:underline"
                >
                  View Project →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-16">
          <h3 className="text-2xl font-bold text-cyan-400 mb-6">Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span
                key={s}
                className="px-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-sm hover:border-cyan-500 transition"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-800">
          <h3 className="text-2xl font-bold text-cyan-400 mb-3">Contact</h3>
          <p className="text-gray-400 mb-6">
            I’m open to internships and full-time roles. Let’s build something together 🚀
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h5 className="text-sm text-gray-400">Email</h5>
              <a href={`mailto:${email}`} className="text-white hover:text-cyan-400">
                {email}
              </a>
            </div>
            <div>
              <h5 className="text-sm text-gray-400">Phone</h5>
              <a href={`tel:${phone}`} className="text-white hover:text-cyan-400">
                {phone}
              </a>
            </div>
            <div>
              <h5 className="text-sm text-gray-400">Social</h5>
              <div className="flex gap-4 mt-1">
                <a href={linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
                  LinkedIn
                </a>
                <a href={github} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 mt-16 pb-8">
          Built with ❤️ by {name} —{" "}
          <a href={github} className="text-cyan-400 hover:underline">
            GitHub
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;
