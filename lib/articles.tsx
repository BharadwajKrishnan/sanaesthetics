import Image from "next/image";
import { Zoomable } from "@/components/Zoomable";
import Link from "next/link";
import { recipeLink } from "@/lib/recipes";

// Flavour science articles. Add one here and it gets its own page at /flavour-science/<slug>.

export type Article = {
  slug: string;
  title: string;
  eyebrow: string;
  excerpt: string;
  cover?: string;
  coverAlt: string;
  // Tailwind aspect class for the cover. Defaults to 4:3.
  coverAspect?: string;
  readingTime: string;
  Body: () => React.ReactNode;
};

const SKETCHES_ALT = "Line drawings of a South Indian coffee filter, dabara and tumbler, and decoction being poured";

const ROASTING_ALT =
  "Roasting chemistry: sugars and amino compounds plus heat drive the Maillard reaction, giving brown colour, roasted aroma and deeper flavour";

const STAGES = ["Roasting", "Grinding", "Extraction", "Decoction", "Milk", "The final cup"];

const VARIABLES = [
  {
    title: "Grind size",
    body: [
      "Grinding determines how much surface area of the coffee is exposed to water.",
      "A finer grind generally provides more surface area for extraction, while a coarser grind may allow water to pass through differently.",
      "For a traditional South Indian filter, the grind therefore needs to work with the slow percolation process.",
    ],
  },
  {
    title: "Coffee-to-water ratio",
    body: [
      "More coffee with the same amount of water generally produces a more concentrated decoction.",
      "Too little coffee can result in something weak, while too much can produce a brew that becomes difficult to balance once milk is added.",
    ],
  },
  {
    title: "Water temperature",
    body: [
      "Temperature affects how quickly different compounds are extracted.",
      "Water needs to be sufficiently hot for efficient extraction, but brewing conditions can also influence the balance between acidity, aroma and bitterness.",
    ],
  },
  {
    title: "Contact time",
    body: [
      "South Indian filter coffee extracts relatively slowly.",
      "The longer water remains in contact with the coffee bed, the more opportunity it has to dissolve compounds from the grounds.",
      "Too little extraction can give a weak or thin brew, whereas excessive extraction may emphasise bitterness or astringent sensations.",
    ],
  },
];

function DecoctionBody() {
  return (
    <>
      <p>In today’s fast-moving world, we sometimes overlook the small things that once made mornings feel slower and more comforting.</p>
      <p>
        For me, one such memory is the strong aroma of freshly prepared coffee decoction, the familiar clink of the dabara-tumbler set,
        M. S. Subbulakshmi’s Suprabhatam playing in the background, and my father reading the newspaper.
      </p>
      <p>Behind that seemingly simple cup of South Indian filter coffee, however, there is quite a bit of chemistry happening.</p>

      <figure>
        <div className="relative">
          <Image src="/images/filter-coffee-sketches.webp" alt={SKETCHES_ALT} width={1400} height={1050} quality={90} sizes="(min-width: 1024px) 48rem, 90vw" className="w-full rounded-sm" />
          <Zoomable src="/images/filter-coffee-sketches.webp" alt={SKETCHES_ALT} />
        </div>
      </figure>

      <h2>What is a coffee decoction?</h2>
      <p>South Indian filter coffee is traditionally prepared using gravity percolation.</p>
      <p>
        Ground coffee is placed in the upper chamber of a metal filter and hot water is poured over it. Unlike espresso, no external pressure
        is applied. Water slowly moves through the bed of coffee grounds under gravity and collects in the lower chamber.
      </p>
      <p>The concentrated liquid that collects below is what we call the decoction.</p>
      <p>But it is more than simply coffee powder mixed with water.</p>
      <p>It is an extract — a mixture of water-soluble compounds that have moved from the roasted coffee grounds into the brewing water.</p>

      <h2>So what makes a good decoction?</h2>
      <p>A good decoction is not necessarily the darkest or the strongest.</p>
      <p className="font-serif text-2xl font-medium text-ink">It is about balance.</p>
      <p>
        Aroma, acidity, bitterness, concentration and body all need to work together — especially because the decoction is usually only
        the first step.
      </p>
      <p>Once hot milk and, depending on preference, sugar are added, the sensory experience changes again.</p>
      <p>Milk can soften bitterness, contribute sweetness and creaminess, and alter the way aroma compounds are perceived.</p>
      <p>So the familiar cup of South Indian filter coffee is actually the result of several transformations:</p>
      <figure>
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 bg-parchment px-6 py-5 font-serif text-xl font-semibold text-maroon">
          {STAGES.map((stage, i) => (
            <li key={stage} className="flex items-center gap-3">
              {i > 0 && (
                <span aria-hidden="true" className="text-brass">
                  →
                </span>
              )}
              {stage}
            </li>
          ))}
        </ol>
      </figure>
      <p>What appears to be a simple morning ritual is, in reality, a small flavour experiment happening every day in our kitchens.</p>

      <h2>The chemistry begins before brewing</h2>
      <p>A lot of what we recognise as “coffee flavour” is actually created before water ever touches the coffee.</p>
      <p>Green coffee beans do not smell like the coffee we drink.</p>
      <figure>
        <div className="relative">
          <Image src="/images/roasting-chemistry.webp" alt={ROASTING_ALT} width={1400} height={1050} quality={90} sizes="(min-width: 1024px) 48rem, 90vw" className="w-full rounded-sm" />
          <Zoomable src="/images/roasting-chemistry.webp" alt={ROASTING_ALT} />
        </div>
      </figure>
      <p>
        During roasting, heat causes extensive chemical transformations. One important group of reactions is the Maillard reaction, where
        sugars and amino compounds react to generate many new aroma and flavour molecules.
      </p>
      <p>Roasting also causes other thermal reactions that affect the bean&apos;s colour, bitterness, acidity and aroma.</p>
      <p>
        This is why roasting transforms a relatively mild-smelling green bean into something with the familiar roasted, nutty, caramel-like
        and sometimes smoky notes we associate with coffee.
      </p>

      <h2>Where does chicory come in?</h2>
      <p>Many traditional South Indian filter-coffee blends contain coffee and roasted chicory.</p>
      <p>
        Chicory comes from the root of the chicory plant. Once roasted and ground, it contributes its own dark colour, roasted character,
        earthy notes and bitterness.
      </p>
      <p>It can also change the perceived body of the decoction, giving the finished coffee a fuller character.</p>
      <p>
        A commonly encountered blend is around 80% coffee and 20% chicory, although the ratio varies considerably between brands and
        individual preferences.
      </p>
      <p>The coffee-to-chicory ratio therefore becomes another variable affecting the character of the final cup.</p>

      <h2>Four things that can change your decoction</h2>
      <p>Even if you use exactly the same coffee blend, your decoction can taste different depending on how you brew it.</p>
      {/* The four variables are the subject of the sessions: shown blurred, with the invitation on top. */}
      <div className="relative mt-6 max-h-[34rem] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none select-none blur-[5px]">
          {VARIABLES.map((v, i) => (
            <div key={v.title} className="mt-10 first:mt-0">
              <h3 className="font-serif text-2xl font-semibold text-ink">
                <span className="mr-3 text-maroon">{String(i + 1).padStart(2, "0")}</span>
                {v.title}
              </h3>
              {v.body.map((line) => (
                <p key={line.slice(0, 24)} className="mt-4">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-cream" />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl border-l-4 border-maroon bg-parchment p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">Want to explore it further?</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              In my sessions, we will look more closely at how grind size, the coffee-to-water ratio, water temperature and contact
              time influence the decoction — and how to adjust them to make a cup that suits your own taste.
            </p>
            <p className="mt-4">
              <Link href="/#sessions" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}

const INGREDIENTS = [
  { name: "Mustard", what: "pressure builds and the seed pops" },
  { name: "Cumin", what: "rapid toasting and aroma release" },
  { name: "Dal", what: "browning and toasted, nutty aromas" },
  { name: "Curry leaves", what: "moisture vaporisation and volatile aroma release" },
  { name: "Chilli", what: "capsaicin dispersion and toasted aromas" },
  { name: "Hing", what: "sulfur-containing aromas disperse through the oil" },
  { name: "Fenugreek", what: "controlled roasting, aroma development and bitterness" },
];

const OIL = [
  {
    title: "Transfers heat",
    body: "Helps ingredients cook evenly.",
    icon: (
      <path d="M9 4c-3 3 3 5 0 8s3 5 0 8M15 4c-3 3 3 5 0 8s3 5 0 8" />
    ),
  },
  {
    title: "Carries aroma",
    body: "Absorbs and lifts essential flavours.",
    icon: (
      <path d="M12 20c-4-2-5-6-2-9 1 2 3 2 3-1 0-2-1-3-1-5 4 2 7 6 5 11-1 2-3 4-5 4z" />
    ),
  },
  {
    title: "Spreads flavour",
    body: "Distributes taste through the dish.",
    icon: (
      <path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z" />
    ),
  },
];

const ORDER = [
  { title: "Different ingredients need different heat", body: "Each one releases flavour at a specific temperature." },
  { title: "Seeds need time to pop", body: "They bloom first and infuse the oil." },
  { title: "Lentils need time to turn golden", body: "They add crunch and nutty flavour." },
  { title: "Delicate leaves and hing burn quickly", body: "Added last to keep their aroma and prevent bitterness." },
];

const BENEFITS = [
  { name: "Mustard seeds", note: "Glucosinolates and minerals; studied for antioxidant activity." },
  { name: "Cumin seeds", note: "Aromatic cuminaldehyde; traditionally linked with digestion." },
  { name: "Urad dal", note: "Plant protein, fibre, iron and folate." },
  { name: "Chana dal", note: "Plant protein, fibre and minerals." },
  { name: "Fenugreek seeds", note: "Soluble fibre and bioactive compounds studied for metabolic effects." },
  { name: "Curry leaves", note: "Carotenoids and polyphenols with antioxidant potential." },
  { name: "Hing", note: "Sulfur compounds; traditionally associated with digestion." },
];

function TemperingBody() {
  return (
    <>
      <p>
        Tempering — <em>thaalippu</em>, <em>tadka</em> — is one of the quickest flavour-building techniques in South Indian cooking. The
        anjarapetti holds the everyday ingredients, and tempering is where those small ingredients are transformed by heat into aroma,
        texture and flavour.
      </p>
      <p>A little hot oil, a few ingredients, and within seconds the kitchen smells completely different.</p>
      <p className="font-serif text-2xl font-medium text-ink">But what is actually happening?</p>
      <p>
        Tempering is not one single chemical reaction. It is a combination of heating, moisture loss, aroma release, browning, fat
        extraction and physical changes, and each ingredient behaves differently.
      </p>

      <h2>What happens to each ingredient</h2>
      <h3>Mustard seeds — why do they pop?</h3>
      <p>Mustard seeds contain a small amount of moisture. As the seeds heat in oil, that moisture turns to steam and pressure builds inside the seed.</p>
      <p>Eventually the seed coat ruptures — and we hear the familiar pop.</p>
      <p>At the same time, heating changes the way mustard’s characteristic aroma compounds are released and perceived.</p>
      <p>
        That popping sound is therefore more than just a cooking signal. It tells us the seed has reached a stage where heat has
        significantly changed its physical structure.
      </p>

      <h3>Cumin seeds — toasty aromatic compounds</h3>
      <p>Cumin behaves differently from mustard. It does not need to pop; it toasts quickly and releases volatile aromatic compounds into the hot oil.</p>
      <p>Its warm, earthy aroma develops fast, so it should not sit too long in very hot oil or it can turn bitter.</p>

      <h3>Urad dal and chana dal — from pale to nutty</h3>
      <p>They do not pop, but gradually turn golden and develop a toasted aroma.</p>
      <p>Heating drives off moisture and promotes browning reactions, including Maillard chemistry, between amino compounds and reducing sugars.</p>
      <p>These reactions create new aroma molecules that we perceive as roasted, nutty and savoury.</p>
      <p>This is also why timing matters. Golden dal tastes pleasantly toasted; dark brown dal can quickly become bitter.</p>

      <h3>Curry leaves — aroma released into fat</h3>
      <p>Fresh curry leaves contain many volatile aroma compounds.</p>
      <p>When they hit hot oil, the water present in the leaves rapidly vaporises — hence the dramatic sizzling.</p>
      <p>
        At the same time, heat helps release aromatic compounds from the leaf, and the oil acts as a medium that can dissolve and
        distribute some of those fat-compatible aroma molecules through the dish.
      </p>
      <p>That is why curry leaves smell so much stronger after tempering than when simply held raw in the hand.</p>

      <h3>Chilli — heat and aroma</h3>
      <p>Chilli contributes both aroma and pungency.</p>
      <p>
        Its heat comes mainly from capsaicinoids, including capsaicin. These compounds are more soluble in fat than in water, so cooking
        chilli in oil helps distribute the pungency through the dish.
      </p>
      <p>Heat also changes the chilli’s aroma. Brief heating can deepen its roasted character, but excessive heat quickly gives burnt, harsh notes.</p>

      <h3>Asafoetida — from sharp to savoury</h3>
      <p>Raw hing has an extremely strong sulfurous aroma.</p>
      <p>Its characteristic smell comes largely from sulfur-containing volatile compounds.</p>
      <p>
        When heated briefly in fat, the aroma profile changes and disperses through the oil. The sharp raw smell becomes more integrated
        into the dish, contributing a savoury, onion-garlic-like complexity.
      </p>
      <p>Because its aroma compounds are powerful, only a very small amount is needed.</p>

      <h3>Fenugreek — bitterness with a narrow window</h3>
      <p>Fenugreek seeds naturally contain bitter compounds and distinctive aroma molecules.</p>
      <p>Gentle roasting can make them smell warmer and more complex, but they burn easily. Once overheated, their bitterness becomes much more dominant.</p>
      <p>This is a good example of why tempering is partly about temperature control and timing, not just ingredient choice.</p>

      <h2>Tempering is controlled transformation</h2>
      <p>A few seconds of sizzling is actually a sequence of different physical and chemical events:</p>
      <figure>
        <dl className="divide-y divide-line bg-parchment px-6 py-3">
          {INGREDIENTS.map((row) => (
            <div key={row.name} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="flex items-baseline justify-between font-serif text-lg font-semibold text-maroon">
                {row.name}
                <span aria-hidden="true" className="hidden text-brass sm:inline">
                  →
                </span>
              </dt>
              <dd className="text-left leading-relaxed text-ink/80">{row.what}</dd>
            </div>
          ))}
        </dl>
      </figure>
      <p>That is what makes tempering so interesting.</p>
      <p>The same oil, the same heat — but every ingredient responds differently.</p>
      <p className="font-serif text-2xl font-medium text-ink">And that is exactly where cooking becomes flavour science.</p>

      <h2>What is the role of oil?</h2>
      <p>Oil does three important things:</p>
      <figure>
        <ul className="grid gap-6 border-y border-line py-8 sm:grid-cols-3">
          {OIL.map((item) => (
            <li key={item.title} className="flex gap-4 sm:flex-col sm:gap-3">
              <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brass/20 text-maroon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  {item.icon}
                </svg>
              </span>
              <span>
                <span className="block font-serif text-xl font-semibold text-maroon">{item.title}</span>
                <span className="mt-1 block text-left text-base leading-relaxed text-ink/80">{item.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </figure>
      <p className="font-medium text-ink">Ingredients do not all tolerate heat in the same way.</p>
      <p>So the order of tempering ingredients is not arbitrary. It is a practical way of exposing each ingredient to roughly the amount of heat it needs.</p>

      <h2>Why the order matters</h2>
      {/* The order is the subject of the sessions: shown blurred, with the invitation on top. */}
      <div className="relative mt-6 overflow-hidden">
        <ul aria-hidden="true" className="pointer-events-none grid select-none gap-8 bg-parchment px-6 py-10 blur-[5px] sm:px-8">
          {ORDER.map((item, i) => (
            <li key={item.title}>
              <p className="font-serif text-xl font-semibold text-ink">
                <span className="mr-3 text-maroon">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </p>
              <p className="mt-2 max-w-md text-base leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl border-l-4 border-maroon bg-cream p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">Want to know why the order is important?</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              Live demo sessions and online sessions will show you exactly how: which ingredient goes in first, what to listen and look
              for, and when the next one is ready to follow.
            </p>
            <p className="mt-4">
              <Link href="/#sessions" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>

      {/* A side note, boxed, as the author asked. */}
      <aside className="mt-14 bg-parchment p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-maroon">A little chemistry on the side</p>
        <p className="mt-3 font-serif text-2xl font-semibold text-ink">Feel like doing a little chemistry, and the health benefits behind it?</p>
        <p className="mt-3 text-base leading-relaxed text-ink/80">All are used in small quantities, but they have big effects.</p>
        <dl className="mt-5 divide-y divide-line">
          {BENEFITS.map((row) => (
            <div key={row.name} className="grid gap-1 py-3 text-base sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="font-serif text-lg font-semibold text-ink">{row.name}</dt>
              <dd className="text-left leading-relaxed text-ink/80">{row.note}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </>
  );
}

// Each spice's signature molecule, as the article lists them. The box floats beside the spice sections on
// medium screens and again from xl, once the cover sits beside the text; in between the column is too narrow.
const SPICE_BOX = "my-6 md:float-right md:mb-3 md:ml-8 md:mt-1 md:w-72 lg:float-none lg:mb-0 lg:ml-0 lg:mt-6 lg:w-auto xl:float-right xl:mb-3 xl:ml-8 xl:mt-1 xl:w-72";
const MOLECULES = [
  { spice: "Pepper", molecule: "piperine" },
  { spice: "Fennel", molecule: "anethole" },
  { spice: "Coriander", molecule: "linalool" },
  { spice: "Clove", molecule: "eugenol" },
  { spice: "Cinnamon", molecule: "cinnamaldehyde" },
  { spice: "Star anise", molecule: "anethole" },
  { spice: "Black cardamom", molecule: "1,8-cineole + smoky volatile compounds" },
];

function SpicesBody() {
  return (
    <>
      <p>Whole spices may look quiet sitting inside a box, but the moment we crush them, roast them or add them to hot oil, they begin to change.</p>

      <h2>The aroma is already there — but we have to release it</h2>
      <p>
        Many spices contain <strong>volatile aroma compounds</strong> stored within their plant tissues and essential oils. When a spice is
        whole, these compounds are relatively protected.
      </p>
      <p>
        Once we crush or grind it, we break open those structures and expose a much larger surface area. Aroma molecules can then escape
        much more easily into the air — which is why freshly ground spices often smell so much stronger than whole ones.
      </p>
      <p>
        It is also why pre-ground spices can slowly lose their intensity with time. Once the spice has been broken open, those volatile
        compounds have more opportunity to evaporate or change during storage.
      </p>
      <p>
        This is one of the things I find most fascinating about spices. The flavour is not only in the ingredient itself — it is also in{" "}
        <strong>what we do to it</strong>.
      </p>
      <p>A whole coriander seed, freshly crushed coriander and roasted coriander powder can all come from the same spice, yet smell and taste completely different.</p>
      <p>Each spice has its own characteristic chemistry, which is why the same technique can produce very different results.</p>

      <h2>Different spices, different chemistry</h2>
      {/* The list sits in a box at the side, as the author asked; where the column is narrow it sits in the flow instead. */}
      <aside className={`${SPICE_BOX} border-l-4 border-maroon bg-parchment p-5 text-left`}>
        <dl className="divide-y divide-line">
          {MOLECULES.map((row) => (
            <div key={row.spice} className="flex items-baseline gap-2.5 py-2">
              <dt className="shrink-0 font-serif text-lg font-semibold leading-tight text-maroon">{row.spice}</dt>
              <span aria-hidden="true" className="text-brass">
                →
              </span>
              <dd className="text-left text-[0.95rem] italic leading-snug text-ink/80">{row.molecule}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <h3>Black pepper — pungency and aroma</h3>
      <p>Pepper also contains volatile aroma compounds that give freshly crushed pepper its woody, citrusy and warm character.</p>
      <p>That is why freshly cracked pepper can smell so much more vibrant than finely ground pepper that has been sitting in a jar for months.</p>

      <h3>Fennel seeds — naturally sweet and aromatic</h3>
      <p>Fennel has a very distinctive sweet, almost liquorice-like aroma.</p>
      <p>When fennel is lightly roasted or crushed, that aroma becomes much more noticeable because more of the volatile compounds are released.</p>
      <p>This is also why fennel can completely change the personality of a spice mix, even when used in a relatively small quantity.</p>

      <h3>Coriander seeds — citrus hiding inside a seed</h3>
      <p>Whole coriander seeds have a warm, slightly citrusy character.</p>
      <p>Roasting coriander seeds can make their aroma warmer and nuttier, while crushing them releases the fresher aromatic compounds more quickly.</p>
      <p>This makes coriander especially interesting because the same seed can bring both brightness and warmth depending on how it is treated.</p>

      <h3>Cinnamon — warm, woody and sweet</h3>
      <p>When a cinnamon stick is simmered slowly in a dish, its aroma is released gradually.</p>
      <p>Ground cinnamon behaves very differently because so much more of the spice is exposed at once.</p>
      <p>This is why a whole cinnamon stick can quietly perfume a dish, while powdered cinnamon can become much more dominant.</p>

      <h3>Cloves — small spice, powerful aroma</h3>
      <p>This is one of those spices where a tiny amount can influence the whole dish.</p>
      <p>When heated, cloves release their aroma very quickly, which is why they are usually used with some restraint.</p>
      <p>Too many cloves — or too much heat — can easily overpower the rest of the spice blend.</p>

      <h3>Star anise — similar aroma, different spice</h3>
      <p>Although similar to fennel, the overall aroma profile is not identical because each spice contains many other compounds as well.</p>
      <p>
        That is an important part of flavour science: one molecule may be very characteristic of a spice, but the flavour we actually
        experience comes from a <strong>mixture of many compounds</strong>, not just one.
      </p>

      <h3>Black cardamom — smoky, woody and bold</h3>
      <p>Black cardamom has a much deeper and smokier profile than green cardamom.</p>
      <p>Its aroma comes from a complex mixture of volatile compounds, along with other terpenes and smoky notes formed during traditional drying.</p>
      <p>When lightly crushed and cooked, it releases a warm, earthy aroma that works especially well in savoury dishes.</p>

      <h3>Poppy seeds — more about nuttiness than perfume</h3>
      <p>Poppy seeds behave a little differently from spices such as cloves or cinnamon. They contain a relatively high amount of oil.</p>
      <p>When roasted, they develop a deeper, nuttier flavour and a more noticeable toasted character.</p>
      <p>
        They can also contribute body and texture when ground into a paste, which is why their role in cooking can be as much about{" "}
        <strong>mouthfeel and richness</strong> as aroma.
      </p>

      <h2>“So what makes the difference — heat, grinding, oil, or the way we use the spice?”</h2>
      <p>One can either dry roast a spice or grind it or even use it as a whole. It depends on the requirement of the dish and the final taste you want to achieve.</p>
      {/* What heat, grinding and oil do is the subject of the sessions: shown blurred, with the invitation on top. */}
      <div className="relative mt-6 clear-both overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none select-none space-y-5 bg-parchment px-6 py-8 text-base leading-relaxed blur-[5px] sm:px-8">
          <p>
            As the spice warms, moisture is reduced and aromatic compounds become easier to release. Heat can also create new toasted and
            roasted notes through chemical reactions within the spice.
          </p>
          <p className="font-serif text-2xl font-medium text-ink">But there is a very small window between fragrant and burnt.</p>
          <p>Gentle roasting can make spices warmer, deeper and more complex. Too much heat can destroy delicate aroma compounds and create harsh, bitter or burnt flavours instead.</p>
          <p>That is why we often say “roast until aromatic” rather than giving an exact number of minutes. The smell itself becomes an important cooking cue.</p>
          <p>
            Grinding changes flavour mainly by breaking the spice open and increasing its surface area. More aroma compounds are exposed at
            once, which is why freshly ground spices smell so intense — but also why they lose aroma faster during storage.
          </p>
          <p>
            When spices are <strong>heated in oil</strong>, another layer of flavour development happens.
          </p>
          <p>
            Many aroma molecules have some affinity for fat, so oil can help extract and carry them. Once that flavoured oil is mixed through
            the dish, the aroma can spread much more effectively than if the spices had simply been added to water.
          </p>
          <p>This is one reason why a small quantity of spices bloomed in oil can influence an entire curry.</p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl rounded-r-xl border-l-4 border-maroon bg-cream p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">Curious what’s happening behind the blur?</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              We explore this together in my Flavour Science sessions — with real ingredients, tasting and simple experiments.
            </p>
            <p className="mt-4">
              <Link href="/#sessions" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>
      <p>
        The same principle appears in{" "}
        <a {...articleLink("when-ingredients-meet-heat")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          tempering
        </a>{" "}
        too: the oil is not only cooking the spices — it is also helping transport flavour.
      </p>
    </>
  );
}

const OIL_DOES = ["transfer heat", "extract and carry aroma compounds", "change mouthfeel", "help flavour spread through a dish"];
const FAT_FEELS = ["smoother", "richer", "more coating on the palate", "more full-bodied"];
const STABILITY = ["fatty-acid composition", "degree of refining", "natural antioxidants", "heating time", "repeated use"];

// The same tempering in four fats. The subject of the sessions, so shown blurred, as the author asked in her comment.
const SAME_SPICES = [
  { fat: "In a neutral refined oil", what: "the mustard, chilli and curry leaves may dominate." },
  { fat: "In sesame oil", what: "the oil contributes its own deep, characteristic flavour." },
  { fat: "In coconut oil", what: "the coconut aroma becomes part of the final profile." },
  { fat: "With ghee", what: "buttery and cooked-milk aromas add another layer." },
];

const FAT_PICTURE = "/images/fat-carries-flavour.webp";
const FAT_ALT =
  "Six drawn panels on how fat carries flavour: fat-soluble aroma compounds such as terpenes, phenolics and aldehydes; aroma molecules dissolving inside an oil droplet; heat releasing aroma compounds into the oil during tempering; hydrophobic molecules that dissolve in oil but not in water; oil carrying flavour molecules through a dish; and oil forming a thin coating on the tongue that feels smoother, richer and more full-bodied";

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="my-6 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-baseline gap-3 font-serif text-xl font-medium text-ink">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brass" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function FatBody() {
  return (
    <>
      <p className="font-serif text-2xl font-medium italic text-maroon">How oils shape aroma, texture and the way we experience food</p>
      <p>Oil and Indian cooking are almost inseparable.</p>
      <p>
        In South Indian cooking especially,{" "}
        <a href="/newsletter/oils-i-reach-for" target="_blank" rel="noopener" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          the fat we choose
        </a>{" "}
        is often more than a cooking medium. Sesame oil in a kuzhambu, coconut oil in a Kerala-style preparation or ghee over hot pongal
        can completely change the character of a dish.
      </p>
      <p>
        The fat we choose — and the way we use it — influences <strong>aroma, texture, heat transfer and flavour perception</strong>.
      </p>
      <p className="font-serif text-2xl font-medium text-ink">So what exactly is happening?</p>
      <p>Oil can do several things at once:</p>
      <PlainList items={OIL_DOES} />
      <p>
        This is especially clear during{" "}
        <a {...articleLink("when-ingredients-meet-heat")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          tempering
        </a>
        .
      </p>
      <p>Many aroma molecules do not behave equally well in water and fat.</p>
      <p>
        Some are relatively <strong>hydrophobic</strong>, meaning they interact more readily with fats than with water. When they dissolve
        into the fat phase, oil can help distribute them through the dish.
      </p>
      <p>This is one reason a small quantity of spices heated in oil can influence an entire pot of food.</p>
      <p>
        But fat does not simply make every aroma stronger. It can also affect <strong>how and when aroma compounds are released</strong>{" "}
        while we eat.
      </p>
      <p>
        So rather than thinking of fat only as an amplifier, it is useful to think of it as part of the <strong>flavour-delivery system</strong>.
      </p>

      <h2>Flavour is more than taste</h2>
      <p>Our tongue detects basic tastes, but much of what we casually call “taste” is actually aroma perceived through the nose.</p>
      <p>Fat can influence that experience by interacting with aromatic molecules and changing how they are released.</p>
      <p>
        That is why changing the fat in a familiar dish can make it feel surprisingly different — even when the spice mixture remains the
        same.
      </p>
      <figure>
        <div className="relative">
          <Image src={FAT_PICTURE} alt={FAT_ALT} width={1536} height={1024} quality={90} sizes="(min-width: 1024px) 48rem, 90vw" className="w-full rounded-sm" />
          <Zoomable src={FAT_PICTURE} alt={FAT_ALT} />
        </div>
      </figure>

      <h2>Fat changes mouthfeel too</h2>
      <p>Fat can make food feel:</p>
      <PlainList items={FAT_FEELS} />
      <p>That coating effect can also change how long flavours seem to linger in the mouth.</p>
      <p>
        A dish cooked with ghee therefore does not feel the same as one cooked with a neutral oil, even before we consider the aroma of the
        ghee itself.
      </p>

      <h2>The same spices, a different oil</h2>
      {/* Blurred, as the author asked in her comment on this section: what the fats do to the same tempering is for the sessions. */}
      <div className="relative mt-6 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none select-none space-y-5 bg-parchment px-6 py-8 text-base leading-relaxed blur-[5px] sm:px-8">
          <p>Imagine the same basic tempering added to different fats.</p>
          <ul className="grid gap-3">
            {SAME_SPICES.map((row) => (
              <li key={row.fat}>
                <strong className="text-maroon">{row.fat}</strong>, {row.what}
              </li>
            ))}
          </ul>
          <p>The spices may be similar, but the flavour background has changed.</p>
          <p className="font-serif text-2xl font-medium text-ink">So choosing an oil is already a flavour decision.</p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl rounded-r-xl border-l-4 border-maroon bg-cream p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">Want to taste the difference?</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              In my sessions, we add the same tempering to different fats and taste them side by side — and see how the oil alone changes
              the whole dish.
            </p>
            <p className="mt-4">
              <Link href="/#sessions" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>

      <h2>And what about heat?</h2>
      <p>Different fats behave differently when heated.</p>
      <p>The cooking method and the oil itself both matter.</p>
      <p>
        The <strong>smoke point</strong> tells us when visible smoke begins to appear, but it does not tell us everything about how an oil
        behaves during cooking.
      </p>
      <p>Its stability also depends on factors such as:</p>
      <PlainList items={STABILITY} />
      <p>An oil can begin undergoing chemical changes before visible smoke appears, so:</p>
      <p className="font-serif text-2xl font-semibold text-maroon">higher smoke point ≠ automatically better oil</p>

      <h2>Traditional oils and modern kitchens</h2>
      <p>An unrefined oil usually retains more of its natural aroma and flavour.</p>
      <p>
        A refined oil is generally milder, and its behaviour during cooking can differ because some compounds are removed or altered during
        processing.
      </p>
      <p>For me, choosing an oil is not about labelling one traditional oil as “good” and another as “bad”.</p>
      <p>
        It is about understanding <strong>what the oil contributes, how it is processed, how it behaves during cooking and how much of it we use</strong>.
      </p>
      <p>It may look like one of the quietest ingredients in the pan, but chemically and sensorially, they can shape the entire dish.</p>
      <p className="font-serif text-2xl font-semibold text-ink">
        Oil is not just where the cooking happens. Sometimes, it is part of the flavour architecture itself.
      </p>
    </>
  );
}

// How the same pairing changes with preparation. The subject of the workshops and classes, so shown blurred, as the author asked in her comment.
const PAIRING_PREPARATIONS = [
  {
    title: "Freshly ground",
    body: "When coconut and green chilli are ground together, their flavours become evenly distributed. The coconut provides body, while the chilli spreads its heat and fresh aroma throughout the mixture. This is the familiar foundation of many South Indian coconut chutneys.",
  },
  {
    title: "Combined with cumin",
    body: "Adding cumin introduces another aromatic dimension. Its warm, earthy notes complement the freshness of green chilli and the mild sweetness of coconut. This combination is commonly used in ground pastes for kootu and vegetable preparations.",
  },
  {
    title: "Added to cooked dishes",
    body: "When a coconut and green chilli paste is added to a simmering dish, the flavours become more integrated. The heat of cooking changes the intensity of some fresh aromas, while the coconut contributes thickness and texture.",
  },
  {
    title: "Added towards the end",
    body: "Freshly grated coconut and chopped green chilli added towards the end of cooking can preserve more of their fresh character. The result is different from a paste that has been cooked for a longer time.",
  },
];

function PairingBody() {
  return (
    <>
      <p>
        Some of the most interesting flavour combinations are also the simplest. In South Indian cooking, coconut and green chilli are two
        familiar ingredients that often come together in chutneys, kootu, vegetable preparations and spice pastes.
      </p>
      <p>
        At first glance, they may seem like an unlikely pair. Coconut is mild, slightly sweet and rich, while green chilli brings sharp
        heat and a fresh, green aroma. Yet, when combined, they create a flavour that feels balanced and complete.
      </p>
      <p className="font-serif text-2xl font-medium text-ink">What makes this combination work so well?</p>

      <h2>Coconut: More Than Just Creaminess</h2>
      <p>
        <a href="/newsletter/coconut-a-staple-in-my-kitchen" target="_blank" rel="noopener" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          Coconut
        </a>{" "}
        is an interesting ingredient because its composition changes the way it behaves in different preparations.
      </p>
      <p>
        Fresh coconut contains <strong>water, dietary fibre, natural sugars and a considerable amount of fat.</strong> This combination
        gives it its characteristic texture, mild sweetness and rich mouthfeel.
      </p>
      {/* The author asked for "kootu" here to link to the kootu recipe: link it once that recipe is on the site. */}
      <p>
        When we grind fresh coconut with water, the process breaks down its structure and releases fat into the mixture. This contributes
        to the smooth, creamy texture we experience in coconut chutney or a kootu paste.
      </p>
      <p>
        Coconut milk offers another example. <strong>It is an emulsion</strong>: tiny droplets of coconut fat are dispersed in a
        water-based liquid. This gives coconut milk its characteristic richness and creamy appearance.
      </p>
      <p>Coconut contains triglycerides, which are molecules made up of glycerol and three fatty acids.</p>
      <p>
        <a {...articleLink("why-does-fat-carry-flavour")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          Fat also plays an important role in flavour.
        </a>{" "}
        Many aroma compounds are fat-soluble, meaning they can dissolve more readily in fat than in water. The fat in coconut can
        therefore help carry and distribute certain aroma compounds through a dish.
      </p>
      <p>
        This is one reason <strong>coconut contributes more than just thickness.</strong> It influences how a dish feels in the mouth and
        how its aromas are experienced.
      </p>

      <h2>Green Chilli: The Freshness Behind the Heat</h2>
      <p>
        Green chilli brings a completely different character to the combination. Its most familiar feature is pungency, the sensation we
        commonly describe as heat. This is mainly due to a compound called <strong>capsaicin</strong>.
      </p>
      <p>
        Unlike the five basic tastes — sweet, sour, salty, bitter and umami — chilli heat is not technically a taste. It is a{" "}
        <strong>chemical sensation</strong> detected by sensory receptors.
      </p>
      {/* Boxed, as the author asked in her comment on this paragraph. */}
      <aside className="my-8 rounded-r-xl border-l-4 border-maroon bg-parchment p-6 sm:p-7">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-maroon">How we feel the heat</p>
        <p className="mt-3 text-left font-serif text-[1.35rem] font-medium leading-snug text-ink">
          Capsaicin interacts with a receptor called <strong className="font-semibold text-maroon">TRPV1</strong>, which is also involved in
          detecting high temperatures. When capsaicin activates this receptor, our nervous system interprets the signal as a burning or hot
          sensation.
        </p>
      </aside>
      <p>
        Capsaicin is relatively hydrophobic, meaning it has limited solubility in water. It has greater affinity for fatty environments
        than for water.
      </p>
      <p>
        But green chilli offers more than heat. Fresh green chillies contain volatile aroma compounds that contribute to their
        characteristic fresh, grassy and green notes. These aromas are particularly noticeable when the chilli is freshly cut, crushed or
        ground. The intensity of heat and aroma can vary depending on the chilli variety, its maturity and how it is prepared.
      </p>

      <h2>Why Do Coconut and Green Chilli Work Together?</h2>
      <p>Coconut and green chilli contribute different qualities to a dish:</p>
      <ul className="mt-5 grid gap-3">
        <li className="flex items-baseline gap-3">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brass" />
          <span>
            <strong>Coconut:</strong> mild sweetness, richness, creamy texture and a gentle aroma.
          </span>
        </li>
        <li className="flex items-baseline gap-3">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brass" />
          <span>
            <strong>Green chilli:</strong> pungency, fresh green aroma and sharpness.
          </span>
        </li>
      </ul>
      <p>
        The richness of coconut gives the combination a rounded mouthfeel, while green chilli adds contrast and liveliness. The mild
        sweetness of coconut also provides a pleasant counterpoint to the chilli&apos;s sharp heat.
      </p>
      <p>
        It is important to understand that coconut does not simply cancel out chilli heat. Capsaicin is fat-soluble, so fat can help
        disperse it through a preparation, but it does not chemically neutralise the capsaicin. The sensation of heat can still remain.
      </p>
      <p>
        Instead, the combination works because of contrast:{" "}
        <strong>one ingredient brings richness and softness, while the other brings freshness and pungency.</strong>
      </p>
      <p>
        This is an example of how flavour balance is not necessarily about making every sensation equally strong. It is about allowing
        different characteristics to complement one another.
      </p>

      <h2>How Preparation Changes the Pairing</h2>
      <p>The same ingredients can therefore create different flavour experiences depending on when and how they are added.</p>
      {/* Blurred, as the author asked in her comment on these four sections: this is what the workshops and classes are for. */}
      <div className="relative mt-6 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none select-none space-y-6 bg-parchment px-6 py-8 text-base leading-relaxed blur-[5px] sm:px-8">
          {PAIRING_PREPARATIONS.map((row) => (
            <div key={row.title}>
              <p className="font-serif text-xl font-semibold text-ink">{row.title}</p>
              <p className="mt-2">{row.body}</p>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl rounded-r-xl border-l-4 border-maroon bg-cream p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">This is what we get to do in my workshops and classes.</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              We grind, cook and finish with coconut and green chilli in different ways, and taste how the same two ingredients change
              each time.
            </p>
            <p className="mt-4">
              <Link href="/#sessions" className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>

      <h2>Bringing It All Together</h2>
      <p>
        The combination of coconut and green chilli is a lovely example of how traditional cooking brings together ingredients with
        contrasting characteristics.
      </p>
      <p>
        Coconut contributes fat, texture and mild sweetness. Green chilli contributes pungency and fresh aroma. Together, they create a
        combination that is familiar in our kitchens but also interesting from a flavour science perspective.
      </p>
      <p>
        Perhaps this is what makes traditional food so fascinating. We may not always think about the chemistry while cooking, but the
        principles of flavour, aroma and texture are already at work in the ingredients we use every day.
      </p>
      <p className="font-serif text-2xl font-semibold text-ink">
        Sometimes, understanding the science behind a familiar combination makes us appreciate it even more.
      </p>
    </>
  );
}

const STARCH_PICTURE = "/images/rice-starch-molecules.webp";
const STARCH_ALT =
  "The two starches in rice, drawn as chains of glucose rings: amylose, a mostly straight chain joined by alpha 1-4 linkages, which contributes to firmer, less sticky rice; and amylopectin, a branched chain with alpha 1-6 linkages at the branch points, which contributes to softer, stickier textures. Below them, a single glucose molecule, the building block of both";
const GELATINISATION_PICTURE = "/images/rice-starch-gelatinisation.webp";
const GELATINISATION_ALT =
  "Starch gelatinisation in three drawings: a dry rice grain, where the starch granules are tightly packed; the grain with water and heat, where the granules absorb water and swell; and the gelatinised grain, where the starch has lost its original structure and the grain is soft";

// Three preparations from the same grain. The subject of the classes, so shown blurred, as the author asked in her comment.
const RICE_PREPARATIONS = [
  { name: "Steamed rice", what: "The grains absorb water and soften while retaining much of their individual shape." },
  {
    name: "Ven Pongal",
    what: "Rice and moong dal are cooked together with more water until they become soft and cohesive, creating its characteristic creamy texture.",
  },
  {
    name: "Rice porridge",
    what: "More water and prolonged cooking allow the grains to soften further and partially break apart, creating a thicker consistency.",
  },
];

const ARTICLE_LINK = "font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon";

function RiceBody() {
  return (
    <>
      <p>
        Rice is one of the simplest ingredients in our kitchen. A little water, some heat and a handful of grains are often all we need to
        prepare a bowl of steamed rice. Yet, depending on how we cook it and what we add to it, rice can become fluffy and separate, soft
        and creamy, or rich and full of flavour.
      </p>
      <p>
        Have you ever wondered what happens to a grain of rice as it cooks? Or why the same rice can have such different textures in a bowl
        of steamed rice, a comforting{" "}
        <a {...recipeLink("ven-pongal")} className={ARTICLE_LINK}>
          Ven Pongal
        </a>{" "}
        or a soft rice porridge?
      </p>
      <p>
        The answer lies in the way rice interacts with water and heat, and in how the ingredients we add contribute to its final flavour.
      </p>

      <h2>What Is Inside a Grain of Rice?</h2>
      <p>
        Rice is made up largely of starch, which is the main component responsible for its texture when cooked. This starch consists
        primarily of two types of molecules: <strong>amylose and amylopectin</strong>.
      </p>
      <p>Although both are forms of starch, they behave a little differently.</p>
      <figure>
        <div className="relative">
          <Image src={STARCH_PICTURE} alt={STARCH_ALT} width={1536} height={1024} quality={90} sizes="(min-width: 1024px) 48rem, 90vw" className="w-full rounded-sm" />
          <Zoomable src={STARCH_PICTURE} alt={STARCH_ALT} />
        </div>
      </figure>
      <p>
        <strong>Amylose</strong> has a relatively straight molecular structure and generally contributes to firmer, less sticky cooked
        rice. <strong>Amylopectin</strong> has a highly branched structure and tends to contribute to softer and stickier textures.
      </p>
      <p>
        The proportions of these two starch components vary between <strong>rice types.</strong> This is one reason why some rice cooks
        into separate, fluffy grains, while other rice becomes softer and more cohesive.
      </p>
      {/* Boxed, as the author asked in her comment on this sentence. */}
      {/* One line from lg up: the type scales with the box (cqw) so the sentence never wraps there. On narrower screens it wraps. */}
      <aside className="my-8 rounded-r-xl border-l-4 border-maroon bg-parchment px-5 py-6 [container-type:inline-size] sm:py-7">
        <p className="text-balance text-left font-serif text-[1.35rem] font-medium leading-snug text-ink lg:whitespace-nowrap lg:text-[min(2.75cqw,1.35rem)]">
          So, even before we start cooking, the nature of the grain has an influence on the final dish.
        </p>
      </aside>

      <h2>When Rice Meets Water and Heat</h2>
      <p>
        Cooking rice is much more than simply boiling grains in water. It involves a process called <strong>starch gelatinisation</strong>.
      </p>
      <p>The amount of water, cooking temperature and duration all influence the final texture.</p>
      <figure>
        <div className="relative">
          <Image src={GELATINISATION_PICTURE} alt={GELATINISATION_ALT} width={1536} height={1024} quality={90} sizes="(min-width: 1024px) 48rem, 90vw" className="w-full rounded-sm" />
          <Zoomable src={GELATINISATION_PICTURE} alt={GELATINISATION_ALT} />
        </div>
      </figure>
      <p>
        When rice is heated in the presence of water, the starch granules absorb moisture and begin to swell. As the temperature rises,
        their internal structure changes and they lose much of their original organisation. This makes the grains softer and easier to eat.
      </p>
      <p>
        Some starch also escapes from the surface of the grains into the surrounding water. Depending on the rice type and cooking method,
        this can contribute to the stickiness of the cooked rice.
      </p>
      <p>Think about three familiar preparations:</p>
      {/* Blurred, as the author asked in her comment on these three: how the same grain becomes each of them is for the classes. */}
      <div className="relative mt-6 overflow-hidden">
        <ul aria-hidden="true" className="pointer-events-none grid select-none gap-5 bg-parchment px-6 py-8 text-base leading-relaxed blur-[5px] sm:px-8">
          {RICE_PREPARATIONS.map((row) => (
            <li key={row.name}>
              <strong className="text-maroon">{row.name}:</strong> {row.what}
            </li>
          ))}
        </ul>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl rounded-r-xl border-l-4 border-maroon bg-cream p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">This is what we cook in my classes.</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              We take the same rice to three different textures, and see what the water and the cooking time are doing each time.
            </p>
            <p className="mt-4">
              <Link href="/#sessions" className={ARTICLE_LINK}>
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>
      <p>
        It is fascinating that a simple change in the amount of water and cooking time can transform the texture so completely.
      </p>

      <h2>Where Does the Flavour Come From?</h2>
      <p>
        Rice has a relatively mild flavour of its own. Its real beauty lies in how well it works with other ingredients. In South Indian
        cooking, we rarely think of rice as just a cooked grain.
      </p>
      <p>
        Think about some of the rice preparations we make at home. We bring it together with spices, herbs, coconut, pulses, ghee and
        ingredients such as lemon and tamarind. Each contributes something different to the final flavour.
      </p>

      <h3>The role of ghee and oil</h3>
      <p>
        Ghee is an important part of many rice preparations. In Ven Pongal, for example, it brings a rich, buttery aroma that complements
        the mild flavour of rice and dal.
      </p>
      <p>
        <a {...articleLink("why-does-fat-carry-flavour")} className={ARTICLE_LINK}>
          Fat
        </a>{" "}
        also helps dissolve and distribute many aroma compounds from spices. This is one reason why tempering spices in ghee or oil can
        make such a difference to the overall aroma of a dish.
      </p>

      <h3>The aroma of tempering</h3>
      <p>
        Mustard seeds, cumin, black pepper, curry leaves and asafoetida are familiar ingredients in our kitchens. When heated in oil or
        ghee, they release aromatic compounds that contribute to the character of a dish.
      </p>
      <p>
        The temperature and duration of heating matter. Too little heat may not release enough aroma, while excessive heating can make
        spices bitter or burn delicate ingredients. A simple{" "}
        <a {...articleLink("when-ingredients-meet-heat")} className={ARTICLE_LINK}>
          tempering
        </a>{" "}
        can therefore transform a bowl of otherwise plain rice.
      </p>

      <h3>The freshness of citrus and tamarind</h3>
      <p>
        In lemon rice, citrus juice gives a bright, fresh tanginess that balances the richness of the tempering and the nuttiness of
        roasted groundnuts.
      </p>
      <p>
        In tamarind rice, tamarind provides a deeper, more rounded sourness. Combined with roasted spices and sesame, it creates a much
        more complex flavour.
      </p>
      <p>
        Acidity does not simply make a dish sour. It also changes how we perceive the other flavours, helping balance richness and bringing
        freshness to the overall preparation.
      </p>

      <h3>The gentle richness of coconut</h3>
      <p>
        <a {...articleLink("the-science-behind-a-beautiful-pairing")} className={ARTICLE_LINK}>
          Coconut
        </a>{" "}
        is another ingredient that works beautifully with rice. In coconut rice, freshly grated coconut contributes a mild sweetness, a
        characteristic aroma and a little richness.
      </p>
      <p>
        Together with mustard seeds, curry leaves, chillies and other tempering ingredients, it creates a preparation that is simple but
        full of flavour.
      </p>

      <h2>Altogether…</h2>
      {/* In a small box, as the author asked in her comment on this paragraph. */}
      <aside className="my-6 rounded-r-xl border-l-4 border-brass bg-parchment p-5 sm:p-6">
        <p className="text-base leading-relaxed text-ink">
          The starch within the grain determines much of its texture. Water and heat transform that starch, allowing us to create
          everything from separate, tender grains to soft and creamy preparations. The ingredients we add then bring aroma, acidity,
          richness, sweetness and warmth.
        </p>
      </aside>
      <p>
        There is a lovely relationship between the science of cooking rice and the way we use it in our kitchens. Perhaps that is what
        makes rice such a wonderful ingredient to work with. It is simple in itself, but it gives us so many possibilities.
      </p>

      <h2>There Is More to the Story of Rice</h2>
      <p>
        What we have explored here is only one part of the story of{" "}
        <a href="/newsletter/the-ingredient-i-never-run-out-of" target="_blank" rel="noopener" className={ARTICLE_LINK}>
          rice
        </a>
        . There is so much more to discover about this familiar grain.
      </p>
      {/* Blurred, as the author asked in her comment on these three paragraphs, with an invitation to subscribe and to the classes. */}
      <div className="relative mt-6 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none select-none space-y-5 bg-parchment px-6 py-8 text-base leading-relaxed blur-[5px] sm:px-8">
          <p>
            In the articles to come, I would love to explore how different types of rice behave, how the same grain takes on different
            forms – from rice flour and flattened rice (aval) to puffed rice (pori) and fermented batter – and what happens to rice during
            fermentation.
          </p>
          <p>
            Each transformation brings its own textures, flavours and possibilities, along with some fascinating science. An ingredient we
            often take for granted has so many stories waiting to be explored.
          </p>
          <p>And I look forward to discovering them, one grain at a time.</p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <aside className="w-full max-w-xl rounded-r-xl border-l-4 border-maroon bg-cream p-6 shadow-xl shadow-ink/15 sm:p-8">
            <p className="text-left font-serif text-2xl font-semibold">Want to follow the rest of the story?</p>
            <p className="mt-3 leading-relaxed text-ink/85">
              Subscribe for the letters to come, and join a class to see these transformations for real.
            </p>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/#subscribe" className={ARTICLE_LINK}>
                Subscribe to the newsletter
              </Link>
              <Link href="/#sessions" className={ARTICLE_LINK}>
                See the sessions
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}

export const articles: Article[] = [
  {
    slug: "when-ingredients-meet-heat",
    title: "When Ingredients Meet Heat",
    eyebrow: "Flavour science · Tempering",
    excerpt:
      "Thaalippu, tadka, tempering: why mustard pops, dal turns nutty, curry leaves sizzle and hing goes from sharp to savoury, what the oil is doing, and why the order of the pan is not arbitrary.",
    cover: "/images/thalipu-tempering.webp",
    coverAlt:
      "Thalipu, the flavour science behind South Indian tempering: a line drawing of a spice box, bowls of seeds and dal, curry leaves, chillies and a pan of sizzling tempering",
    coverAspect: "aspect-[16/9]",
    readingTime: "5 min read",
    Body: TemperingBody,
  },
  {
    slug: "the-chemistry-behind-the-decoction",
    title: "The Chemistry Behind the Decoction",
    eyebrow: "Flavour science · Coffee",
    excerpt:
      "What happens between the roaster and the dabara: percolation, the Maillard reaction, chicory, and the four brewing variables that change a cup of South Indian filter coffee.",
    cover: "/images/caffeine-molecule.webp",
    coverAlt: "The structure of caffeine, a naturally occurring alkaloid in coffee",
    readingTime: "6 min read",
    Body: DecoctionBody,
  },
  {
    slug: "when-spices-wake-up",
    title: "When Spices Wake Up",
    eyebrow: "Flavour science · Whole spices",
    excerpt: "Whole spices may look quiet sitting inside a box, but the moment we crush them, roast them or add them to hot oil, they begin to change.",
    cover: "/images/spices-wake-up.webp",
    coverAlt:
      "Three ways spices wake up, drawn in watercolour: a pan over a flame for heat, a mortar and pestle for grinding, and spices blooming in a pan of oil, with aroma molecules rising above them",
    coverAspect: "aspect-[16/9]",
    readingTime: "5 min read",
    Body: SpicesBody,
  },
  {
    slug: "why-does-fat-carry-flavour",
    title: "Why Does Fat Carry Flavour?",
    eyebrow: "Flavour science · Oils",
    excerpt:
      "Sesame oil in a kuzhambu, coconut oil in a Kerala dish, ghee over hot pongal: why the fat you cook in changes aroma, mouthfeel and how flavour is released, what a smoke point does and does not tell you, and why choosing an oil is already a flavour decision.",
    // The tempering panel of the drawing; the whole drawing is in the article.
    cover: "/images/fat-carries-flavour-cover.webp",
    coverAlt: "A drawn kadai of tempering over a flame, with aroma molecules rising from the hot oil",
    readingTime: "4 min read",
    Body: FatBody,
  },
  {
    slug: "the-science-behind-a-beautiful-pairing",
    title: "The Science Behind a Beautiful Pairing",
    eyebrow: "Flavour science · Coconut and green chilli",
    excerpt:
      "Coconut is mild, sweet and rich; green chilli is sharp, fresh and hot. What the fat in one and the capsaicin in the other are doing, why coconut does not simply cancel the heat, and why the two feel complete together.",
    cover: "/images/coconut-green-chilli.webp",
    coverAlt:
      "Coconut and green chilli, a perfect pair, as a drawing: a halved coconut beside the structure of a triglyceride, glycerol plus three fatty acids; a green chilli beside the structure of capsaicin and the TRPV1 receptor it activates, sending a heat signal; and a bowl of coconut chutney where coconut brings richness and smooth texture and green chilli brings pungency and fresh aroma",
    coverAspect: "aspect-[3/2]",
    readingTime: "4 min read",
    Body: PairingBody,
  },
  {
    slug: "the-science-of-rice",
    title: "The Science of Rice: From a Simple Grain to a Flavourful Meal",
    eyebrow: "Flavour science · Rice",
    excerpt:
      "What is inside a grain of rice, what water and heat do to its starch, and how ghee, tempering, citrus, tamarind and coconut turn a mild grain into a flavourful meal.",
    // The first two grains of the gelatinisation drawing; the whole drawing is in the article.
    cover: "/images/rice-starch-gelatinisation-cover.webp",
    coverAlt: "A dry rice grain and, after water and heat, the same grain swollen with absorbed water, drawn in pencil and watercolour",
    coverAspect: "aspect-[16/10]",
    readingTime: "4 min read",
    Body: RiceBody,
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

// Articles open in a new tab, like newsletter issues. Spread this onto every link to an article.
export function articleLink(slug: string) {
  return { href: `/flavour-science/${slug}`, target: "_blank", rel: "noopener" } as const;
}
