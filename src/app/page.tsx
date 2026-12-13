
import Link from "next/link";
import {ArrowRight,BookOpen,GraduationCap,MapPin,Search,ShieldCheck,Users,Video,Wallet,Star,CheckCircle2,} from "lucide-react";

const subjects = [
  { name: "Mathematics", icon: "📐", tutors: "120+ Tutors" },
  { name: "Physics", icon: "⚛️", tutors: "85+ Tutors" },
  { name: "Chemistry", icon: "🧪", tutors: "70+ Tutors" },
  { name: "English", icon: "📚", tutors: "95+ Tutors" },
  { name: "Biology", icon: "🧬", tutors: "60+ Tutors" },
  { name: "Programming", icon: "💻", tutors: "45+ Tutors" },
];

const steps = [
  {
    number: "01",
    title: "Find a Tutor",
    description:
      "Explore qualified tutors based on your subject, class, and learning preferences.",
    icon: Search,
  },
  {
    number: "02",
    title: "Apply for Tuition",
    description:
      "Choose the right tuition and send your application directly to the tutor.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Start Learning",
    description:
      "Connect with your tutor and begin your learning journey with confidence.",
    icon: GraduationCap,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-white">
              <GraduationCap size={25} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-blue-950">
              Mentor<span className="text-sky-500">Lagbe</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/" className="text-blue-900">Home</Link>
            <Link href="#subjects" className="transition hover:text-blue-700">Find Tutors</Link>
            <Link href="#how-it-works" className="transition hover:text-blue-700">How It Works</Link>
            <Link href="#about" className="transition hover:text-blue-700">About</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-blue-900 transition hover:bg-blue-50 sm:block"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-sky-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white px-4 py-2 text-sm font-medium text-blue-900 shadow-sm">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              Your learning journey starts here
            </div>

            <h1 className="max-w-xl text-4xl leading-tight font-extrabold tracking-tight text-blue-950 sm:text-5xl lg:text-6xl">
              The Right Tutor.
              <br />
              <span className="text-sky-500">The Right Future.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Find trusted tutors, explore learning opportunities, and connect
              with the right mentor to achieve your academic goals.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#subjects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-800"
              >
                Find a Tutor <ArrowRight size={18} />
              </Link>
              <Link
                href="#how-it-works"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-blue-950 transition hover:border-blue-300 hover:bg-blue-50"
              >
                How It Works
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Trusted tutors
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Flexible learning
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -top-8 -left-8 h-40 w-40 rounded-full bg-sky-200/50 blur-3xl" />
            <div className="absolute -right-8 -bottom-8 h-40 w-40 rounded-full bg-amber-100 blur-3xl" />

            <div className="relative rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Learning made easier</p>
                  <h2 className="mt-1 text-xl font-bold text-blue-950">Meet your mentor</h2>
                </div>
                <div className="rounded-xl bg-sky-50 p-3 text-blue-900">
                  <GraduationCap size={27} />
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-linear-to-br from-blue-900 to-blue-700 p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                    Personalized Learning
                  </span>
                  <Star size={20} className="fill-amber-400 text-amber-400" />
                </div>
                <div className="mt-8 flex h-32 items-center justify-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10">
                    <Users size={48} />
                  </div>
                </div>
                <h3 className="text-center text-xl font-bold">Learn with Confidence</h3>
                <p className="mt-2 text-center text-sm text-blue-100">
                  Your goals, our mentors, one platform.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-sky-50 p-4">
                  <BookOpen className="text-blue-900" size={22} />
                  <p className="mt-3 font-bold text-blue-950">Multiple Subjects</p>
                  <p className="mt-1 text-xs text-slate-500">Learn what matters</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4">
                  <ShieldCheck className="text-amber-600" size={22} />
                  <p className="mt-3 font-bold text-blue-950">Trusted Platform</p>
                  <p className="mt-1 text-xs text-slate-500">Learn with peace of mind</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-10 md:grid-cols-4 lg:px-8">
          {[
            ["500+", "Learning Opportunities"],
            ["200+", "Qualified Tutors"],
            ["20+", "Subjects"],
            ["2", "Learning Modes"],
          ].map(([value, label]) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extrabold text-blue-950">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="scroll-mt-24 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold tracking-widest text-sky-600 uppercase">
              Explore Subjects
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              What Do You Want to Learn?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
              Discover tutors across different subjects and find the learning
              support that matches your needs.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <div
                key={subject.name}
                className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{subject.icon}</span>
                  <ArrowRight
                    size={20}
                    className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-900"
                  />
                </div>
                <h3 className="mt-5 text-lg font-bold text-blue-950">
                  {subject.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{subject.tutors}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="text-sm font-bold tracking-widest text-sky-600 uppercase">
              Simple Process
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-blue-950 sm:text-4xl">
              How MentorLagbe Works
            </h2>
            <p className="mt-4 text-slate-500">
              Three simple steps to begin your learning journey.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-blue-900">
                      <Icon size={27} />
                    </div>
                    <span className="text-3xl font-extrabold text-slate-100">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-blue-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning modes */}
      <section id="about" className="scroll-mt-24 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 rounded-3xl bg-blue-950 p-8 text-white md:grid-cols-2 md:p-14">
            <div>
              <span className="text-sm font-bold tracking-widest text-sky-300 uppercase">
                Learn Your Way
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
                Learning That Fits Your Lifestyle
              </h2>
              <p className="mt-5 leading-8 text-blue-100">
                Whether you prefer studying from home or learning face to face,
                MentorLagbe helps you explore flexible tuition opportunities.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
                <Video size={30} className="text-sky-300" />
                <h3 className="mt-5 text-lg font-bold">Online Learning</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Learn from anywhere with flexible online sessions.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
                <MapPin size={30} className="text-sky-300" />
                <h3 className="mt-5 text-lg font-bold">Offline Learning</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">
                  Find learning opportunities near your location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-sky-50 px-6 py-14 text-center sm:px-12">
          <Wallet size={35} className="mx-auto text-blue-900" />
          <h2 className="mt-5 text-3xl font-extrabold text-blue-950">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
            Join MentorLagbe and discover a smarter way to connect, teach, and learn.
          </p>
          <Link
            href="/sign-up"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-900 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-800"
          >
            Join MentorLagbe <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-5 py-12 text-slate-300 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <Link href="/" className="text-2xl font-extrabold text-white">
              Mentor<span className="text-sky-400">Lagbe</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              Connecting students with tutors and making quality learning
              opportunities easier to discover.
            </p>
          </div>

          <div className="md:text-right">
            <h3 className="font-bold text-white">Quick Links</h3>
            <div className="mt-4 flex flex-wrap gap-5 text-sm md:justify-end">
              <Link href="#subjects" className="hover:text-sky-400">Find Tutors</Link>
              <Link href="#how-it-works" className="hover:text-sky-400">How It Works</Link>
              <Link href="/sign-in" className="hover:text-sky-400">Sign In</Link>
              <Link href="/sign-up" className="hover:text-sky-400">Sign Up</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          © 2026 MentorLagbe. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
