import { BookOpen, HeartHandshake, ShieldCheck, Sparkles, UsersRound } from 'lucide-react';

const principles = [
  {
    icon: BookOpen,
    title: 'Make civic information easier to use',
    description: 'Break the voting journey into approachable guides, examples, and interactive learning steps.',
  },
  {
    icon: ShieldCheck,
    title: 'Encourage informed decisions',
    description: 'Help people explore election concepts and claims while pointing them toward official sources.',
  },
  {
    icon: HeartHandshake,
    title: 'Design for more people',
    description: 'Offer a readable, responsive experience with Senior Mode options for larger text and stronger contrast.',
  },
  {
    icon: UsersRound,
    title: 'Stay non-partisan',
    description: 'Focus on voting education and the election process, not endorsements or voting recommendations.',
  },
];

const AboutPage = () => (
  <div className="animate-fade-in-up">
    <section className="bg-gradient-to-br from-indigo-50 via-white to-orange-50 px-4 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-600">
          <Sparkles size={15} />
          About VoteHelper AI
        </div>
        <h1 className="mb-6 font-poppins text-4xl font-black tracking-tight text-gray-900 md:text-6xl">
          Helping voters feel informed and prepared
        </h1>
        <p className="mx-auto max-w-3xl text-lg font-medium leading-relaxed text-gray-600 md:text-xl">
          VoteHelper AI is a civic-learning project focused on making the Indian voting process easier to explore.
          It brings practical guides, interactive scenarios, election-claim explainers, and accessible design together
          in one place.
        </p>
      </div>
    </section>

    <section className="px-4 py-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-indigo-500">Our purpose</p>
          <h2 className="mb-5 font-poppins text-3xl font-black text-gray-900">Civic learning, made approachable</h2>
          <p className="mb-4 leading-relaxed text-gray-600">
            Voting can involve unfamiliar terms, forms, and procedures. VoteHelper AI gives people a friendly place
            to learn the basics at their own pace, whether they are preparing to vote for the first time or checking
            something they have heard.
          </p>
          <p className="leading-relaxed text-gray-600">
            The project is an educational companion, not an election authority. It does not register voters, access
            official electoral rolls, or tell people who to support. For current rules and personal voter services,
            always consult the Election Commission of India.
          </p>
        </div>
        <div className="rounded-3xl border border-indigo-100 bg-indigo-50 p-8 md:p-10">
          <h3 className="mb-5 font-poppins text-xl font-black text-indigo-950">Explore the toolkit</h3>
          <ul className="space-y-4 text-sm leading-relaxed text-indigo-900">
            <li><strong>Voting Guide:</strong> build a general checklist from a few profile answers.</li>
            <li><strong>Election Simulator:</strong> practice decisions in guided, educational scenarios.</li>
            <li><strong>Myth Buster:</strong> explore common election claims and their explanations.</li>
            <li><strong>Election Chat:</strong> get quick answers from the app’s built-in election knowledge base.</li>
          </ul>
        </div>
      </div>
    </section>

    <section className="bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-indigo-500">What guides us</p>
          <h2 className="font-poppins text-3xl font-black text-gray-900">Built around clarity and trust</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon size={21} />
              </div>
              <h3 className="mb-3 font-bold text-gray-900">{title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl rounded-3xl border border-amber-200 bg-amber-50 p-7 md:p-10">
        <h2 className="mb-3 font-poppins text-2xl font-black text-amber-950">A note about demo content</h2>
        <p className="leading-relaxed text-amber-900">
          Some experiences are illustrative: voter-status results are simulated, and the party sentiment gauges use
          demonstration values rather than polling. The chat currently matches questions to built-in responses; it
          does not connect to a live AI service. Election procedures may change, so verify time-sensitive information
          with the <a className="font-bold underline" href="https://eci.gov.in/" target="_blank" rel="noreferrer">Election Commission of India</a>.
        </p>
      </div>
    </section>
  </div>
);

export default AboutPage;
