 import Link from "next/link";

const links = [
  {
    title: "First Steps →",
    description:
      "Just the basics - Everything you need to know to set up your database and authentication.",
    href: "https://create.t3.gg/en/usage/first-steps",
  },
  {
    title: "Documentation →",
    description:
      "Learn more about Create T3 App, the libraries it uses, and how to deploy it.",
    href: "https://create.t3.gg/en/introduction",
  },
];

export default function HomePage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center text-white"
      style={{
        background: 'linear-gradient(190deg, #1e3a8a, #9333ea)',
      }}
    >
      <div className="container flex flex-col items-center justify-center gap-12 px-4 py-16">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-[5rem]">
          Create <span className="text-yellow-400">T3</span> App
        </h1>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              className="group flex flex-col gap-4 rounded-xl bg-white/10 p-6 transition-all duration-300 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <h3 className="text-2xl font-bold group-hover:underline">{link.title}</h3>
              <p className="text-lg opacity-90 group-hover:opacity-100">{link.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
