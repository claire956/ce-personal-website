import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Link as LinkIcon, Mail } from 'lucide-react'

export default function App() {
  const milestones = useMemo(
    () => [
      {
        year: 'Pittsburgh Roots',
        title: 'From Steel City Grit to Building My Own Empire',
        body:
          'Born and raised in Pittsburgh, PA, I grew up with a blue-collar work ethic and a love for building things—a combination that’s powered every step of my journey.',
        lesson:
          'Success often starts with work ethic, not money. Skills and discipline compound just like investments.',
        img: null,
      },
      { year: '1994',
        title: 'Graduated with More Drive than Direction',
        body: 'I left Pittsburgh ready to make something big happen. I didn’t have the exact plan yet, but I had the determination to figure it out.',
        lesson: 'You don’t have to know your final destination—just keep moving toward growth.',
        img: null,
      },
      { year: '1997',
        title: 'Finished College in 3 Years—Because Waiting Wasn’t an Option',
        body: 'Earned my Business degree from UNC-Chapel Hill in record time. I was eager to get into the real world and start building my future.',
        lesson: 'Speed matters. The faster you get in the game, the longer your money has to compound.',
        img: null,
      },
      { year: '1997',
        title: 'Launched My First Company with Nothing but Hustle',
        body: 'That same year, I started what would become BOLD Construction. Just two people and a lot of determination—framing houses for other builders to raise our first capital.',
        lesson: 'Start small, but start now. Cash flow from early work can seed future opportunities.',
        img: null,
      },
      { year: '1998',
        title: 'Taught Myself to Code… and Built a Business from One Page',
        body: 'I got my real estate license and opened my first brokerage. I taught myself just enough coding to build a one-page website that brought in clients and kept the lights on.',
        lesson: 'Lean skills—like marketing and tech—can be force multipliers in any business.',
        img: null,
      },
      { year: '1999',
        title: 'Built My First Dream Home—and a Multi-Million Dollar Strategy',
        body: 'I built my first personal home—much of it with my own hands. It became the first of six primary residences I’ve built, generating millions in (mostly tax-free) profit.',
        lesson: 'The IRS exclusion on capital gains for primary residences can be a powerful (and overlooked) wealth-building tool.',
        img: null,
      },
      { year: '2001',
        title: 'One Condo Became a Multi-Million Dollar Portfolio',
        body: 'I bought my first investment property—a 2-bedroom condo near UNC. That one deal was the start of what’s now a portfolio worth tens of millions.',
        lesson: 'Real estate rewards patience. Buy right, hold long, reinvest.',
        img: null,
      },
      { year: '2002–2013',
        title: 'The Only Job I Ever Had for Someone Else—and What It Taught Me',
        body: 'While running my companies, I worked as a mortgage broker for 11 years and became a top producer—learning how money moves and how to structure deals for long-term gain.',
        lesson: 'Understanding how financing works is just as important as finding the deal.',
        img: null,
      },
      { year: '2003',
        title: 'Why My Oldest Friend Became My Best Business Decision',
        body: 'My best friend since preschool, Jason Dell, joined BOLD. We’ve been business partners for 20+ years and friends for 40+ years—a rare and valuable combination.',
        lesson: 'The right partnerships multiply success. Trust is worth more than capital.',
        img: null,
      },
      { year: '2006–2009',
        title: 'The Gondola Ride That Changed My Life → Married My Best Decision',
        body: 'Met Jana in 2006; proposed in a gondola at The Venetian in Las Vegas two years later; married in 2009 in Wilmington, NC.',
        lesson: 'Build a life partner relationship that supports your bigger vision—wealth is more than money.',
        img: null,
      },
      { year: '2012',
        title: 'Double the Trouble, Double the Joy',
        body: 'Our twin boys, Max and Mason, were born—and life instantly became more fun, chaotic, and full.',
        lesson: null,
        img: null,
      },
      { year: '2013',
        title: 'Two Big Deals That Poured Gas on the Fire',
        body: 'We acquired Governors Club Realty, the on-site agency in our community. That same year we bought a distressed self-storage facility, rebranded it, boosted occupancy, and sold for ~3x—seeding future deals via 1031 exchanges.',
        lesson: 'Forced appreciation + tax deferral (1031 exchange) can be rocket fuel for long-term growth.',
        img: null,
      },
      { year: '2016',
        title: 'The Holiday Program That Sparked a Movement',
        body: 'We took over the Holiday Cheer program at our local elementary school, providing gifts for 87 children in need. That effort grew into the BOLD Foundation, which has now served thousands.',
        lesson: 'Giving back builds more than goodwill—it builds a legacy.',
        img: null,
      },
      { year: '2018',
        title: 'When One Company Became Two',
        body: 'Spun off our commercial brokerage into BOLD Commercial Real Estate to better serve a growing client base.',
        lesson: 'Structuring businesses strategically protects assets and creates focus.',
        img: null,
      },
      { year: '2019',
        title: 'Going Bigger with BOLD Development',
        body: 'Launched BOLD Development Group to focus on larger development projects.',
        lesson: null,
        img: null,
      },
      { year: '2022',
        title: 'From ‘Best Of’ to Best in the State',
        body: 'BOLD Construction won the Matsumoto Prize for Best Custom Home in North Carolina—adding to our long list of ‘Best Of’ honors.',
        lesson: null,
        img: null,
      },
      { year: '2025',
        title: 'Taking on 4,500 Acres of Possibility',
        body: 'We launched our first major mountain development portfolio—three projects spanning 4,500 acres.',
        lesson: null,
        img: null,
      },
      { year: 'Today',
        title: 'Still Building—But Not Just Buildings',
        body: 'I’m focused on building businesses, communities, and relationships that stand the test of time. The work is never done—and that’s the way I like it.',
        lesson: 'The real measure of wealth is the freedom to work on what matters most.',
        img: null,
      },
    ],
    []
  )

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <a href="#top" className="font-bold text-xl tracking-tight">CE<span className="text-neutral-400">.com</span></a>
          <nav className="flex items-center gap-6 text-sm">
            <a href="#timeline" className="hover:opacity-80">Timeline</a>
            <a href="#bold" className="hover:opacity-80">Where BOLD Stands</a>
            <a href="https://bold.com" className="inline-flex items-center gap-2 hover:opacity-80" target="_blank" rel="noreferrer">
              BOLD Companies <LinkIcon className="w-4 h-4" />
            </a>
            <a href="https://boldwealth.substack.com/about" className="inline-flex items-center gap-2 hover:opacity-80" target="_blank" rel="noreferrer">
              Newsletter <ArrowRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      </header>

      <section id="top" className="relative">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Chris Ehrenfeld</h1>
            <p className="mt-3 text-lg text-neutral-700">
              Builder, developer, investor, and community optimist. I like turning blank dirt and blank pages into places people love.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border border-neutral-300 hover:bg-neutral-100"
              >
                Explore the timeline <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://boldwealth.substack.com/about"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-black text-white hover:opacity-90"
              >
                Read BOLD Wealth <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full bg-neutral-200 rounded-3xl shadow-inner flex items-center justify-center text-neutral-500">
              <span className="text-sm">Add hero image here (family / lifestyle)</span>
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">My Life in Milestones</h2>
          <p className="text-neutral-700 mt-2">A quick-scroll story of how grit, real estate, and community stacked up over time.</p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-neutral-300" />
          <ul className="space-y-10">
            {milestones.map((m, i) => (
              <li key={i} className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: i * 0.02 }}
                  className={`grid md:grid-cols-2 gap-6 items-start ${i % 2 === 0 ? 'md:[&>*:first-child]:order-1' : ''}`}
                >
                  <div className="relative bg-white rounded-3xl shadow-sm border border-neutral-200 p-6">
                    <div className="text-xs uppercase tracking-wide text-neutral-500">{m.year}</div>
                    <h3 className="text-xl font-semibold mt-1">{m.title}</h3>
                    <p className="mt-3 text-neutral-700 leading-relaxed">{m.body}</p>
                    {m.lesson && (
                      <div className="mt-4 rounded-2xl bg-amber-50 border border-amber-200 p-4">
                        <div className="text-xs font-semibold uppercase text-amber-700">BOLD Wealth Lesson</div>
                        <p className="text-amber-900 mt-1 text-sm">{m.lesson}</p>
                      </div>
                    )}
                  </div>

                  <div className="md:mt-2">
                    <div className="aspect-[16/10] w-full bg-neutral-200 rounded-3xl border border-dashed border-neutral-400 flex items-center justify-center text-neutral-500">
                      <span className="text-xs">Add photo for “{m.title}”</span>
                    </div>
                  </div>
                </motion.div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-6 w-3 h-3 rounded-full bg-black" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="bold" className="bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-3xl font-bold">Where BOLD Stands Today</h2>
          <p className="mt-2 text-neutral-700 max-w-3xl">
            What started with two guys framing houses has grown into a family of companies—each one
            recognized as a leader in its market.
          </p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'BOLD Construction',
                blurb: 'Hundreds of millions of dollars in award-winning custom homes.',
              },
              {
                name: 'BOLD Development',
                blurb: 'Premier communities across North Carolina, including transformative mountain projects.',
              },
              {
                name: 'BOLD Commercial Real Estate',
                blurb:
                  'The go-to firm for investors and business owners buying, selling, and leasing.',
              },
              {
                name: 'BOLD Real Estate',
                blurb: 'Billions of dollars’ worth of homes sold in Chapel Hill and beyond.',
              },
              {
                name: 'BOLD Foundation',
                blurb: 'Thousands of children served through holiday programs and community initiatives.',
              },
            ].map((c, i) => (
              <motion.a
                key={i}
                href="https://bold.com"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                className="block rounded-3xl border border-neutral-200 p-6 hover:shadow-sm hover:border-neutral-300"
              >
                <div className="text-sm uppercase tracking-wide text-neutral-500">Company</div>
                <div className="mt-1 font-semibold text-lg">{c.name}</div>
                <p className="mt-2 text-neutral-700">{c.blurb}</p>
                <div className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-900">
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://boldwealth.substack.com/about"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-black text-white hover:opacity-90"
            >
              Read BOLD Wealth <Mail className="w-4 h-4" />
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border border-neutral-300 hover:bg-neutral-100"
            >
              Back to top
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-600 flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-6 justify-between">
          <div>© {new Date().getFullYear()} Chris Ehrenfeld. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="/" className="hover:opacity-80">Privacy</a>
            <a href="/" className="hover:opacity-80">Terms</a>
            <a href="https://boldwealth.substack.com/about" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:opacity-80">
              BOLD Wealth <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
