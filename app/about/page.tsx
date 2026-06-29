import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TeamCard from "@/components/TeamCard";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { PAGE_META } from "@/lib/metadata";

export const metadata: Metadata = PAGE_META.about;

const FIRM_STORY = [
  "It all began on a journey through the Western States in the late 1970s. George Salter was five years old. The eldest son of a pioneering health food entrepreneur, he helped his father deliver mills and whole grains. Younger brother, James Salter, was newly born. Growing up in Escondido, California, the brothers enjoyed their childhood. They were always outdoors: exploring nature, backpacking, and eventually becoming Eagle Scouts.",
  "In the fall of 1995, with the backing of a soccer scholarship, George left his hometown to study at Dominican College. It wasn't long before James – a basketball player – followed in his brother's footsteps. Reunited at Dominican, the brothers earned their bachelor's degrees. They then completed Dominican's MBA program, which emphasized sustainable development. As part of their education, and with the encouragement and support of new friends, George and James traveled the world. Between them, the brothers learned from the sustainability practices of dozens of cultures spread over six continents and 70 countries.",
  "The brothers soon found their place in finance. Fresh out of law school, George started at the world's largest financial planning firm in 2002. James worked as a family wealth manager in Berkeley. In 2007, George and James teamed up at a prestigious brokerage firm. It was a time of considerable change for the financial industry. Out of the carnage, the brothers saw an opportunity to combine their focus on finance with their passion for sustainability.",
  "George and James went back to their roots and found their calling. They returned to their alma mater – which had grown into Dominican University of California – to volunteer in the GreenMBA program. The brothers supported the group initiative of creating a private equity fund focused on green companies. This vehicle would augment Dominican's curriculum by training students to analyze local companies, identify good investments, and share their suggestions with green entrepreneurs. It would, in turn, benefit the community by creating an outlet for start-up capital.",
  "For George and James, Blossom symbolizes the realization of a lifelong passion. The brothers' childhood adventures, schooling, travels, and industry experience have coalesced in the demonstration of the benefits of sustainable investing. They have seen it practiced from the beaches of Uruguay to the goldfields of Africa. Now, with the creation of Blossom Wealth Management, George and James bring their expertise to others who are eager to do well by doing good.",
];

const FAQ = [
  {
    q: "Is Blossom Wealth Management a US or UK firm?",
    a: "Blossom Wealth Management, LLC is a US-based firm registered with the U.S. Securities and Exchange Commission. We are located in Alamo, California, in the San Francisco Bay Area. We are not affiliated with any UK or European firm of a similar name.",
  },
  {
    q: "Who are the founders of Blossom Wealth Management?",
    a: "Blossom Wealth Management was founded in 2009 by brothers George Salter II (JD, MBA, CFP®) and James Salter (MBA, AIF®), both based in the San Francisco Bay Area.",
  },
  {
    q: "What is Blossom Wealth Management's SEC registration?",
    a: "Blossom Wealth Management, LLC is a Registered Investment Adviser with the U.S. Securities and Exchange Commission. Registration does not imply a certain level of skill or training.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Our Story & Team" />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="space-y-6 text-charcoal/80 leading-relaxed">
              {FIRM_STORY.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-primary-dark text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <p className="font-display text-3xl md:text-4xl text-gold">2009</p>
              <p className="text-sm uppercase tracking-wider mt-2 text-white/80">
                Founded
              </p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl text-gold">31</p>
              <p className="text-sm uppercase tracking-wider mt-2 text-white/80">
                Team: 2 internal + 29 external members
              </p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl text-gold">160+</p>
              <p className="text-sm uppercase tracking-wider mt-2 text-white/80">
                Patron Families
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-light-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display text-3xl text-charcoal text-center mb-12">
            Our Team
          </h2>
          <TeamCard
            name="George Salter II"
            credentials="JD, MBA, CFP®"
            title="CEO & Co-Founder"
            phone="925.946.9999"
            email="george@blossomwm.com"
            bio={
              <>
                <p>
                  George&apos;s education began when he earned a soccer scholarship to
                  Dominican University of California in San Rafael. First, George
                  pursued his Bachelor of Arts in Political Science. He then stayed at
                  Dominican to study business, graduating at the top of his class with
                  an MBA in International Finance/Sustainable Development. Realizing
                  how often legal issues arise in the business world, George completed
                  his education at the University of San Diego, School of Law. He
                  earned his J.D. in December 2001.
                </p>
                <p>
                  These graduate studies laid the foundation for the global investment
                  program that George runs today. Whether working for a gold mine in
                  Ghana, traveling extensively through Spain and Brazil, or learning
                  about winegrowing in the Rhinegau region of Germany, George was
                  constantly aware of the interconnected global economy. These
                  experiences, combined with advanced research on behavioral finance
                  during law school, have given George a truly unique perspective on
                  financial planning and wealth migration.
                </p>
                <p>
                  George has been a financial advisor since February 2002. Over the
                  years, he has assisted his clients – and his colleagues&apos; clients –
                  in creating and implementing complex estate and business succession
                  plans. He is a CERTIFIED FINANCIAL PLANNER™, CFP®.
                </p>
                <p>
                  Today, George helps business owners, corporate executives, and other
                  successful individuals grow, protect and transfer their assets.
                  Consistent with his sustainable background, George is an advisor who
                  incorporates triple bottom line investment principles during portfolio
                  creation. He believes that the companies best able to compete in the
                  21st century will be conscious about how they impact society and the
                  environment in addition to being profitable financially.
                </p>
                <p>
                  Outside the office, George is active with several non-profits and
                  community organizations. George is an adjunct faculty member at
                  Dominican, teaching a personal finance course. He sits on two Business
                  Advisory Boards: the first at his alma mater and the second at
                  Benedictine College in Atchison, Kansas. In his free time, George is a
                  soccer enthusiast, inspired chef, and house project extraordinaire. He
                  and his wife, Nicole, recently celebrated their ninth wedding
                  anniversary. They live in Alamo, CA with their two sons, Heathcliff and
                  Julian.
                </p>
              </>
            }
          />
          <TeamCard
            name="James E. Salter"
            credentials="MBA, AIF®"
            title="COO & Co-Founder"
            phone="925.833.9999"
            email="james@blossomwm.com"
            bio={
              <>
                <p>
                  James joined the team in 2007. Prior to becoming a financial advisor,
                  he spent seven years developing web based businesses and working as a
                  family wealth manager in Berkeley. He provides investment planning and
                  asset management strategies for institutions, trusts, endowments,
                  corporate executives and high-net-worth families.
                </p>
                <p>
                  James graduated Summa Cum Laude from Dominican University of California
                  with a Bachelor of Arts in Business Administration and a Concentration
                  in International Business. He also earned his MBA in Global Strategic
                  Management with a focus on sustainable development. While attending
                  Dominican, James played on the Men&apos;s basketball team in the
                  California Pacific Conference. In 2009, he was asked to return to
                  Dominican as an adjunct instructor in the business department. He
                  currently teaches a course titled, &quot;General Principles in Personal
                  Finance.&quot; In addition, James serves on the Alumni Board, where he
                  focuses on career development by arranging internships.
                </p>
                <p>
                  Originally from San Diego, James has lived in the Bay Area for the past
                  12 years. He enjoys meeting entrepreneurs and clean tech professionals
                  to learn more about their businesses. On the weekend, he can be found
                  playing his guitar, snowboarding, cycling, trail running, scuba diving,
                  golfing, and planning adventure photography. Like his two older
                  brothers, James is an Eagle Scout who astounds his wife; by tirelessly
                  working on projects at their San Ramon home. James and his wife Allison
                  recently introduced their first child, Isabella, to the family.
                </p>
                <p>
                  James is a passionate traveler. He has visited Argentina, Australia,
                  Austria, The Bahamas, Barbados, Bolivia, Brazil, the British Virginia
                  Islands, Canada, Chile, China, Costa Rica, Croatia, Cuba, Curacao, The
                  Czech Republic, Denmark, Dominica, Egypt, Estonia, Fiji, Finland,
                  France, Germany, Greece, Guatemala, Hong Kong, Hungary, India, Italy,
                  Jamaica, Kenya, Liechtenstein, Malaysia, Malta, Mexico, The
                  Netherlands, New Zealand, Nicaragua, Norway, Panama, Paraguay, Peru,
                  Poland, Portugal, Russia, Singapore, Slovakia, Spain, Sweden,
                  Switzerland, Tanzania, Thailand, Turkey, Uruguay, the United Kingdom,
                  the U.S. Virgin Islands, and Vatican City.
                </p>
              </>
            }
          />
          <TeamCard
            name="Craig Braemer"
            credentials="MS, CFA®, CFP®"
            title="Portfolio Manager"
            phone="925.899.1093"
            bio=""
            placeholder
          />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl md:text-3xl text-charcoal mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {FAQ.map((item) => (
              <FadeIn key={item.q}>
                <div className="border border-gray-100 p-6">
                  <h3 className="font-display text-lg text-charcoal mb-3">
                    Q: {item.q}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">{item.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
