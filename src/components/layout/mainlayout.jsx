import Header from "./header.jsx";
import Sidebar from "./sidebar.jsx";

function MainLayout({ children }) {
  return (
    <div className="relative h-screen overflow-hidden bg-[#dff3ff] p-3">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_90%_8%,rgba(147,197,253,0.20),transparent_30%),radial-gradient(circle_at_52%_100%,rgba(186,230,253,0.42),transparent_42%),linear-gradient(135deg,#f7fcff_0%,#eaf8ff_38%,#d7efff_100%)]" />

      <div className="pointer-events-none absolute left-[7%] top-[8%] h-64 w-64 rounded-full bg-sky-300/18 blur-3xl" />
      <div className="pointer-events-none absolute right-[8%] top-[7%] h-72 w-72 rounded-full bg-blue-300/14 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-130px] left-[38%] h-96 w-96 rounded-full bg-cyan-200/24 blur-3xl" />

      <div className="relative z-10 flex h-full min-h-0 items-stretch gap-4 overflow-hidden">
        <Sidebar />

        <main className="relative flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[32px] border border-sky-100/85 bg-sky-50/42 px-6 py-5 shadow-none ring-1 ring-white/65 backdrop-blur-[24px]">
          <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[linear-gradient(135deg,rgba(255,255,255,0.72)_0%,rgba(240,249,255,0.48)_42%,rgba(224,242,254,0.52)_100%)]" />
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-white/90" />
          <div className="pointer-events-none absolute -right-28 top-10 h-72 w-72 rounded-full bg-sky-300/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-4 h-72 w-72 rounded-full bg-cyan-200/14 blur-3xl" />

          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            <Header />

            <section className="mt-4 min-h-0 flex-1 overflow-hidden">
              {children}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;