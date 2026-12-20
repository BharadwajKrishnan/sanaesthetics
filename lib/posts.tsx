import Image from "next/image";
import { HeroGarnish, PhotoTags, WholeSpices, type PhotoTag } from "@/components/Artwork";
import { Zoomable } from "@/components/Zoomable";
import { articleLink } from "@/lib/articles";
import { Dabba } from "@/components/BrassDabba";
import { photos } from "@/lib/photos";
import { recipeLink } from "@/lib/recipes";

// Newsletter issues, oldest first. Add one at the end and it gets its own page at /newsletter/<slug>.

export type Post = {
  slug: string;
  title: string;
  eyebrow: string;
  excerpt: string;
  // One or two short lines for the homepage, meant to raise a question rather than answer it.
  teaser: string;
  // The picture beside the teaser, shown whole at its own proportions. Defaults to the cover, which is 900 by 1125.
  teaserPicture?: { src: string; alt: string; width: number; height: number };
  cover?: string;
  coverAlt: string;
  // The cover's frame. Portrait, 4:5, unless the photo is another shape and should be shown whole.
  coverAspect?: string;
  // Labels on the cover photo: a dot at the edge of the ingredient and the text in an empty spot, as percentages of its width and height.
  coverTags?: PhotoTag[];
  // Drawn in place of the cover photo until there is one. Defaults to the thali.
  Cover?: () => React.ReactNode;
  readingTime: string;
  // Set on a festive edition, naming the festival: the issue is picked out on the newsletter page and the homepage.
  festive?: string;
  Body: () => React.ReactNode;
};

const SCIENCE = [
  { taste: "Sweet", how: "sugars bind to sweet taste receptors." },
  { taste: "Sour", how: "driven mainly by acidity and hydrogen ions." },
  { taste: "Salty", how: "sodium ions are central to salty taste perception." },
  { taste: "Bitter", how: "detected by a family of bitter taste receptors." },
  { taste: "Pungent", how: "capsaicin in chilli activates TRPV1 receptors; piperine in black pepper stimulates chemesthetic pathways." },
  { taste: "Astringent", how: "often linked to polyphenols interacting with salivary proteins, creating that dry, puckering sensation." },
];

function RecipeLink({ slug, children }: { slug: string; children: string }) {
  return (
    <a {...recipeLink(slug)} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
      {children}
    </a>
  );
}

function ArusuvaiBody() {
  return (
    <>
      <p>Arusuvai means “six tastes” in Tamil. Traditionally, these six are:</p>
      <p className="font-serif text-2xl font-semibold text-maroon">Sweet • Sour • Salty • Bitter • Pungent • Astringent</p>
      <p>
        This concept of Arusuvai is deeply rooted in Tamil food traditions and reflected on Tamil New Year&apos;s Day, which falls
        around the 14th of April every year.
      </p>

      <h2>Where tradition meets science</h2>
      <p>
        What I find especially interesting is that traditional ideas such as Arusuvai and modern sensory science do not always
        describe these sensations in exactly the same way.
      </p>
      <p>Sweet, sour, salty and bitter are considered basic tastes in modern sensory science.</p>
      <p>
        Pungency, such as the heat from chilli or pepper, is experienced differently — it is linked more closely to the way certain
        compounds stimulate heat and pain receptors.
      </p>
      <p>Astringency is also different. It is often experienced as a dry, puckering sensation in the mouth rather than as a basic taste.</p>
      <p>And yet, in a meal, we experience all of these sensations together.</p>

      <aside className="my-10 bg-parchment p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-maroon">The science, in brief</p>
        <dl className="mt-4 divide-y divide-line">
          {SCIENCE.map((row) => (
            <div key={row.taste} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="font-serif text-lg font-semibold">{row.taste}</dt>
              <dd className="leading-relaxed text-ink/80">{row.how}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <p>
        A beautiful example of Arusuvai is <RecipeLink slug="mangai-pachadi">mangai pachadi</RecipeLink>, made with raw mango.
      </p>
      <p>
        The raw mango brings sourness. Jaggery adds sweetness. Chilli contributes pungency. Salt balances the dish. In some
        traditional versions, neem flowers introduce bitterness.
      </p>
      <p>
        What makes the dish interesting is not simply that several tastes are present, but that they are brought together in a way
        that creates a much more complex experience than any one of them could provide alone.
      </p>
      <p>
        Although when we speak about Arusuvai, it does not necessarily mean that every dish — or even every meal — must contain all
        six tastes in equal measure.
      </p>
      <p className="font-serif text-2xl font-medium">For me, Arusuvai is all about balance.</p>
      <p>
        A small amount of one taste can soften another. A touch of sweetness can round out sourness. Bitterness can add depth.
        Pungency can lift an otherwise mild dish. Salt can bring different flavours together.
      </p>
      <p>
        It is less about ticking off six categories and more about understanding how different tastes can support, contrast and
        complement one another without one overpowering the whole meal.
      </p>
      <p>
        Another example is <RecipeLink slug="vathakuzhambu">vathakuzhambu</RecipeLink>.
      </p>
      <p>
        This is a dish that can be strongly sour and pungent, often driven by tamarind, chilli and spices. Fenugreek or certain
        vathal can introduce bitterness, while salt gives structure to the overall flavour.
      </p>
      <p>
        In some recipes, a small amount of jaggery is added — not to make the dish sweet, but to soften and round out the sharper
        edges.
      </p>
      <p>That tiny amount can completely change how the dish is perceived.</p>
      <p>
        This is what fascinates me about South Indian cooking: sometimes balance comes not from equal quantities, but from small
        adjustments that change the entire experience of a dish.
      </p>

      <h2>Why Arusuvai?</h2>
      <p>I wanted to begin with Arusuvai because it represents what I hope to explore through this space.</p>
      <p>
        South Indian cooking is not only about recipes. It is about ingredients, balance, memory, technique and the small decisions
        that shape flavour.
      </p>
      <p>Sometimes I will look at the chemistry behind an ingredient.</p>
      <p>Sometimes I will look at the story behind a traditional recipe.</p>
      <p>And sometimes, as with Arusuvai, I want to look at where traditional knowledge and modern flavour science meet.</p>
      <p>
        Traditional food knowledge often describes how a meal feels as a whole, while science allows us to look more closely at what
        is happening in the mouth, on the tongue and in the nervous system.
      </p>
      <p>For me, neither replaces the other. That is where this journey begins.</p>
    </>
  );
}

const BIG_FIVE = [
  { name: "Mustard seeds", note: "One of the first ingredients that comes to mind when I think of tempering. Their popping sound is almost a signal that the cooking has begun." },
  { name: "Cumin seeds", note: "Warm, earthy and aromatic. I use them in several everyday preparations where I want a softer spice note." },
  { name: "Urad dal", note: "Apart from flavour, urad dal gives a lovely toasted nuttiness and a slight crunch when used in tempering." },
  { name: "Chana dal", note: "Another ingredient I love for its nutty flavour and texture, especially when it turns golden in hot oil." },
  { name: "Fenugreek seeds", note: "Used in much smaller quantities, but incredibly distinctive. A little can add depth and pleasant bitterness; too much can easily dominate." },
];

const SECOND_BOX = ["Turmeric powder", "Chilli powder", "Coriander powder", "Byadagi chilli powder", "Black and white sesame seeds", "Cardamom"];

// The second box from above, cut out of its background. Labels as on the cover: a dot at the edge
// of the ingredient and the text in a quieter spot, as percentages of the picture.
const SECOND_BOX_PHOTO = "/images/anjarapetti-second-box.webp";
const SECOND_BOX_ALT =
  "The second spice box from above: white sesame seeds, coriander powder, chilli powder, cardamom, Byadagi chilli powder, turmeric powder and black sesame seeds";
const SECOND_BOX_TAGS: PhotoTag[] = [
  { label: "White sesame seeds", at: { left: 27, top: 19 }, text: { left: 19, top: 6 } },
  { label: "Coriander powder", at: { left: 71, top: 16 }, text: { left: 81, top: 6 } },
  { label: "Chilli powder", at: { left: 14, top: 44 }, text: { left: 16, top: 33 } },
  { label: "Byadagi chilli powder", at: { left: 88, top: 37 }, text: { left: 80, top: 29 } },
  { label: "Cardamom", at: { left: 50, top: 60 }, text: { left: 50, top: 97 } },
  { label: "Turmeric powder", at: { left: 24, top: 80 }, text: { left: 17, top: 90 } },
  { label: "Black sesame seeds", at: { left: 76, top: 82 }, text: { left: 83, top: 90 } },
];

// Issue 2: the photographed spice box among leaves, chillies and seeds.
function AnjarapettiCover() {
  return (
    <>
      <HeroGarnish />
      <Dabba sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 60vw" className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2" />
    </>
  );
}

function AnjarapettiBody() {
  return (
    <>
      <p>I would rather call this “Inside My Anjarapetti” 😉 because every kitchen has its own story.</p>
      <p>
        The word Anjarapetti literally refers to a spice box with five compartments, although over the years many of us have come
        to use boxes with six or seven compartments depending on what we cook most often.
      </p>
      <p>For me, it is simply a convenient home for the spices, seeds and lentils I reach for almost every day.</p>
      <p>
        These ingredients often come together in thaalipu / tadka /{" "}
        <a {...articleLink("when-ingredients-meet-heat")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          tempering
        </a>{" "}
        — one of the most familiar techniques in South Indian cooking. Not every dish is tempered in the same way, and not every ingredient is used each time, but each one can contribute
        something different: aroma, nuttiness, bitterness, texture or warmth.
      </p>

      <h2>The Big Five</h2>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {BIG_FIVE.map((row) => (
          <div key={row.name} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-5">
            <dt className="font-serif text-xl font-semibold text-maroon">{row.name}</dt>
            <dd className="leading-relaxed text-ink/80">{row.note}</dd>
          </div>
        ))}
      </dl>
      <p>And, of course, tempering does not stop with what is inside the box.</p>
      <p>
        <strong>Curry leaves</strong>, <strong>dried red chillies</strong> and <strong>hing</strong> (asafoetida) are three ingredients I often reach for as well. They bring their own
        powerful aromas and can completely change the character of a dish.
      </p>

      <h2>And then there is the second box...</h2>
      <p>What can I say — one box is never quite enough.</p>
      <p>I also keep another box with ingredients I use often for different kinds of dishes:</p>
      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {SECOND_BOX.map((item) => (
          <li key={item} className="flex items-baseline gap-3 font-serif text-xl">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brass" />
            {item}
          </li>
        ))}
      </ul>
      <figure>
        <div className="relative mx-auto max-w-xl">
          <Image src={SECOND_BOX_PHOTO} alt={SECOND_BOX_ALT} width={1099} height={1079} quality={90} sizes="(min-width: 640px) 36rem, 90vw" className="h-auto w-full" />
          <Zoomable src={SECOND_BOX_PHOTO} alt={SECOND_BOX_ALT} badgePosition="right-1 top-[56%]" />
          <PhotoTags tags={SECOND_BOX_TAGS} />
        </div>
      </figure>
      <p>
        Sesame seeds may not technically be a masala, but they appear often enough in my cooking to deserve their own permanent
        place. I especially love the way their flavour changes when toasted, becoming deeper and nuttier.
      </p>
      <p>
        Cardamom is something I reach for less frequently, but for certain sweets, festive dishes and aromatic preparations, it is
        indispensable.
      </p>

      <h2>More than just a spice box</h2>
      <p>What I like most about an Anjarapetti is that it quietly reflects the way a household cooks.</p>
      <p>Someone else’s box may look completely different from mine — and that is exactly the point.</p>
      <p>
        The ingredients we keep closest to hand say something about the dishes we make often, the flavours we grew up with, and the
        habits we carry into our own kitchens.
      </p>
      <p className="font-serif text-2xl font-medium">So this is not the Anjarapetti. It is my Anjarapetti.</p>
      <p>And perhaps that little box tells more of my cooking story than I realised.</p>
    </>
  );
}

const SPICE_BOX = [
  { name: "Black pepper", note: "warm, sharp and deeply aromatic." },
  { name: "Fennel seeds", note: "slightly sweet, fresh and very fragrant." },
  { name: "Cinnamon sticks", note: "woody, warm and gently sweet." },
  { name: "Coriander seeds", note: "warm, gently citrusy and slightly nutty." },
  { name: "Cloves", note: "tiny, but incredibly powerful in aroma." },
  { name: "Star anise", note: "sweet, liquorice-like and instantly recognisable." },
  { name: "Bay leaves", note: "subtle, but useful for building background aroma." },
  { name: "Poppy seeds", note: "mild and nutty, often used to bring body and texture to certain preparations." },
  { name: "Black cardamom", note: "smoky, bold and completely different from the sweeter green cardamom we are more familiar with." },
];

// Issue 3's board of whole spices is the cover, shown whole with every ingredient labelled.
// Coordinates as on the other covers: percentages of the picture.
const BOARD_PHOTO = "/images/whole-spices-board.webp";
const BOARD_ALT =
  "Whole spices laid out on a bamboo board: star anise, a cinnamon stick, bay leaves, black pepper, fennel seeds, poppy seeds, coriander seeds, cloves and black cardamom";
const BOARD_TAGS: PhotoTag[] = [
  { label: "Star anise", at: { left: 29, top: 12 }, text: { left: 42, top: 6 } },
  { label: "Cinnamon", at: { left: 34, top: 26 }, text: { left: 52, top: 14 } },
  { label: "Bay leaves", at: { left: 12, top: 36 }, text: { left: 7, top: 26 } },
  { label: "Black pepper", at: { left: 35, top: 38 }, text: { left: 50, top: 32 } },
  { label: "Fennel seeds", at: { left: 46, top: 50 }, text: { left: 64, top: 44 } },
  { label: "Poppy seeds", at: { left: 59, top: 54 }, text: { left: 76, top: 58 } },
  { label: "Coriander seeds", at: { left: 22, top: 66 }, text: { left: 12, top: 76 } },
  { label: "Cloves", at: { left: 44, top: 76 }, text: { left: 56, top: 92 } },
  { label: "Black cardamom", at: { left: 62, top: 82 }, text: { left: 78, top: 74 } },
];

function BeyondTheBasicsBody() {
  return (
    <>
      <p>One box is never quite enough in an Indian kitchen 😛</p>
      <p>
        Apart from my{" "}
        <a {...issueLink("inside-the-anjarapetti")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          anjarapetti
        </a>
        , I have another box filled with ingredients that I may not reach for every single day, but that I still would not want my
        kitchen to be without.
      </p>
      <p>
        What I like about this second box is that it changes the mood of the cooking. The anjarapetti feels like everyday rhythm;
        this box feels more like depth, warmth and occasion.
      </p>
      <p>Inside, you will usually find:</p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {SPICE_BOX.map((row) => (
          <div key={row.name} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
            <dt className="font-serif text-xl font-semibold text-maroon">{row.name}</dt>
            <dd className="leading-relaxed text-ink/80">{row.note}</dd>
          </div>
        ))}
      </dl>
      <p>
        And then there are a few ingredients that sit elsewhere in my pantry but come out when a dish needs something a little
        special.
      </p>
      <p>
        <strong>Saffron</strong> brings colour, aroma and a delicate floral character, especially to sweets and festive dishes.
      </p>
      <p>
        <strong>Cashews</strong> are much more familiar in South Indian cooking than saffron. I use them in sweets, payasam, festive rice dishes and
        sometimes in savoury preparations where they add richness and texture.
      </p>
      <p className="font-serif text-2xl font-medium">What I find interesting about whole spices is that they never behave in exactly the same way.</p>
      <p>
        Crushed pepper gives a very different effect from whole pepper simmered in a gravy. Fennel smells completely different after
        roasting. A cinnamon stick slowly infusing into a dish creates a softer aroma than ground cinnamon added directly.
      </p>
      <p>
        And adding them to{" "}
        <a {...articleLink("when-ingredients-meet-heat")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          an oil
        </a>{" "}
        has its own science surprisingly!
      </p>

      <p>
        This is also why I find Chettinad cooking so fascinating. The cuisine shows beautifully how whole spices, freshly ground
        masalas and careful roasting can build flavour in layers rather than all at once.
      </p>
      <p>
        <RecipeLink slug="chettinad-urulai-roast">Chettinad potato roast</RecipeLink> and vegetable kurma are two dishes I keep coming back to — easy enough for everyday cooking, but
        special enough to serve when I have people over 🙂
      </p>
      {/* The Chettinad story, boxed, after the closing paragraph as the author asked. */}
      <aside className="mt-10 border-l-4 border-maroon bg-parchment p-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-maroon">On the side</p>
        <p className="mt-3 font-serif text-2xl font-semibold text-ink">The Chettinad story</p>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Although non-vegetarian dishes are what many people first think of when they hear Chettinad, there is much more to the
          cuisine than that.
        </p>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Its story is closely connected to the Chettiar community, whose trading networks stretched across South and Southeast Asia
          over several centuries and brought new ingredients and influences into their cooking.
        </p>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          What makes Chettinad cuisine especially interesting is that it does not depend only on the ingredients used, but also on
          the techniques behind them — roasting, grinding, tempering and layering spices to build depth and aroma.
        </p>
      </aside>
    </>
  );
}

const OILS = [
  { name: "Coconut oil", note: "distinctly aromatic, rich and very recognisable. It gives dishes a strong regional character and works especially well in Kerala-style cooking, stir-fries and dishes where you actually want to taste the oil itself." },
  { name: "Sesame oil", note: "deep, nutty and slightly earthy. It has a bold flavour, so it becomes part of the dish rather than staying in the background. I especially associate it with kuzhambu, pickles and many Tamil-style preparations." },
  { name: "Groundnut oil", note: "mild, slightly nutty and rounded. It works well for everyday cooking because it supports the spices without overpowering them, and it is very comfortable for frying, roasting and sautéing." },
  { name: "Rapeseed oil", note: "much more neutral in flavour, especially in its refined form. I use it when I want the ingredients, spices and tempering to stand out more than the oil itself." },
  { name: "Ghee", note: "technically not an oil, but clarified butterfat. It is rich, buttery and deeply aromatic, bringing warmth and a fuller mouthfeel. I especially associate it with pongal, sweets, festive dishes and finishing a dish just before serving." },
];

// Issue 4's cover is Sandhya's drawing of the six oils in a row, shown whole.
const OILS_PICTURE = "/images/oils-i-reach-for.webp";
const OILS_ALT =
  "A row of drawn jars and bottles, each labelled: coconut oil beside a halved coconut, sesame oil with a bowl of seeds, groundnut oil with peanuts, rapeseed oil with yellow flowers, ghee in a jar with a spoon, and olive oil with a sprig of olives";

function OilsBody() {
  return (
    <>
      <p>
        Just like my{" "}
        <a {...issueLink("inside-the-anjarapetti")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          anjarapetti
        </a>{" "}
        has five to seven compartments, I also have a small collection of oils that my hands automatically reach for whenever I
        start cooking — whether it is something quick or something that needs a little more time.
      </p>
      <p>The oil I choose does not really depend on what happens to be available. It depends almost entirely on <strong>what I am going to cook</strong>.</p>
      <p>
        For me, certain oils are closely connected to certain dishes. Sometimes it is because of the flavour, sometimes because that
        is simply how I grew up eating it, and sometimes because tradition has taught us that a particular oil belongs there.
      </p>
      <p className="font-serif text-2xl font-medium">Oil may often be almost invisible on the plate, but in some dishes, it quietly plays the main character.</p>

      <p>The oils you will usually find in my cupboard are:</p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {OILS.map((row) => (
          <div key={row.name} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-5">
            <dt className="font-serif text-xl font-semibold text-maroon">{row.name}</dt>
            <dd className="leading-relaxed text-ink/80">{row.note}</dd>
          </div>
        ))}
      </dl>
      <p>And because my kitchen does not stop with South Indian cooking, you will also find a bottle of <strong>olive oil</strong> somewhere in there 😉.</p>
      <p>
        What I find interesting is that each of these brings something completely different to the food — its own aroma, richness,
        mouthfeel and character.
      </p>
      <p className="font-serif text-2xl font-medium">And sometimes, changing just the oil can make a familiar dish feel like a completely different one.</p>

      <h2>So where does the oil really make a difference?</h2>
      <p>
        One of the clearest examples in my kitchen is <strong>Vathakuzhambu</strong>. For me, sesame oil is not optional here — its
        deep, nutty character becomes part of the flavour of the kuzhambu itself.
      </p>
      <p>
        You can find my recipe here:{" "}
        <a {...recipeLink("vathakuzhambu")} className="font-semibold text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          Vathakuzhambu →
        </a>
      </p>
    </>
  );
}

// Issue 5: Sandhya at this year's Deepavali table is the cover; the table itself, with every dish labelled, sits in the body.
const DEEPAVALI_COVER = "/images/deepavali-sandhya.webp";
const DEEPAVALI_COVER_ALT =
  "Sandhya in a red kurta at a table laid for Deepavali: a bowl of vellai appam, a wire basket of ribbon pakoda, paruppu poli, Chettinad urulai roast, legiyam and a spread of sweets, among fairy lights and yellow roses";
const DEEPAVALI_TABLE = "/images/deepavali-table.webp";
const DEEPAVALI_TABLE_ALT =
  "The Deepavali potluck table from above: paruppu poli in a square bowl, a brass bowl of Chettinad urulai roast, a small bowl of legiyam, puliyodharai on a tray, a wire basket of ribbon pakoda, a round bowl of vellai appam, and sweets laid out on gold-printed paper among fairy lights";
const DEEPAVALI_TAGS: PhotoTag[] = [
  { label: "Paruppu poli", at: { left: 22, top: 52 }, text: { left: 14, top: 43 } },
  { label: "Chettinad urulai roast", at: { left: 33, top: 45 }, text: { left: 26, top: 33 } },
  { label: "Deepavali legiyam", at: { left: 44, top: 47 }, text: { left: 55, top: 39 } },
  { label: "Puliyodharai", at: { left: 34, top: 60 }, text: { left: 41, top: 70 } },
  { label: "Ribbon pakoda", at: { left: 29, top: 83 }, text: { left: 26, top: 93 } },
  { label: "Vellai appam", at: { left: 51, top: 60 }, text: { left: 52, top: 52 } },
  { label: "Sweets", at: { left: 77, top: 73 }, text: { left: 84, top: 86 } },
];
// The potluck invitation: the menu as it went out, and the dishes with a written recipe.
const DEEPAVALI_MENU: { name: string; slug?: string }[] = [
  { name: "Paruppu poli", slug: "paruppu-poli" },
  { name: "Ribbon pakoda", slug: "ribbon-pakoda" },
  { name: "Vellai appam", slug: "vellai-appam" },
  { name: "Puliyodharai rice" },
  { name: "Pudalangai kootu" },
  { name: "Avarakkai poriyal" },
  { name: "Chettinad urulai roast", slug: "chettinad-urulai-roast" },
  { name: "Curd rice" },
  { name: "Deepavali legiyam", slug: "deepavali-legiyam" },
];
// What was on the table that has a written recipe.
const DEEPAVALI_RECIPES = [
  { slug: "vellai-appam", title: "Vellai Appam", note: "the fried snack of my Deepavali mornings, from a rice and urad dal batter." },
  { slug: "ribbon-pakoda", title: "Ribbon Pakoda", note: "the part of the mixture I always reached for, pressed from rice flour and gram flour." },
  { slug: "paruppu-poli", title: "Paruppu Poli", note: "a thin flatbread around a chana dal and jaggery filling, cooked with ghee." },
  { slug: "chettinad-urulai-roast", title: "Chettinad Urulai Roast", note: "boiled potatoes tossed in a freshly ground pepper and fennel masala until the edges crisp." },
  { slug: "deepavali-legiyam", title: "Deepavali Legiyam", note: "the small spiced jaggery paste that closes the feast, from everyday kitchen spices." },
  { slug: "homemade-ghee", title: "Homemade Ghee", note: "the jar everything festive starts with." },
];

function DeepavaliBody() {
  return (
    <>
      <p>
        The moment I hear Deepavali, my mind goes straight to waking up early, long before sunrise. It could be the only day of
        the year when I am genuinely excited to wake up that early!
      </p>
      <p>
        In our household, the celebrations begin the night before. We lay out our new clothes, along with the sweets and snacks
        prepared by Amma, in front of the shrine. It is a small ritual, but one that builds so much excitement for the morning
        ahead.
      </p>
      <p>
        The next morning, the eldest person in the family applies a little sesame oil to our hair. We then take our traditional
        oil bath with hot water. This ritual is associated with the celebration of Lord Krishna&apos;s victory over Narakasura.
        Once the bath is done, we put on our new clothes and get ready for the festivities — which, of course, include bursting
        firecrackers!
      </p>
      <p>
        Some of my fondest childhood memories of Deepavali are from visits to my grandparents&apos; house. The whole family would
        come together, exchange homemade sweets and snacks, and spend the evening after sunset bursting firecrackers. There was so
        much excitement, laughter and togetherness. It remains one of my happiest memories, and I would trade anything to
        experience those days again.
      </p>

      <h2>And how can we talk about Deepavali without talking about the food?</h2>
      <p>
        Amma would prepare an elaborate spread of sweets and savouries for the occasion. Once we were done with the excitement of
        the morning firecrackers, we would look forward to her freshly made{" "}
        <RecipeLink slug="vellai-appam">vellai appam</RecipeLink> — a delicious fried snack that was always a favourite.
      </p>
      <p>
        Then came the mixture. As the name suggests, it is a combination of different savoury snacks, often made using gram flour
        and rice flour. Every handful brought together different shapes, textures and crunch. It was almost impossible to stop at
        just one!
      </p>
      <p>
        And, of course, there was the grand South Indian festive meal. After all that eating, we would finish with a small serving
        of <RecipeLink slug="deepavali-legiyam">Deepavali legiyam</RecipeLink> — a traditional herbal preparation made in many
        South Indian homes and believed to help with digestion after the festive feast.
      </p>

      <h2>This year&apos;s table</h2>
      <p>
        This Deepavali, far from Amma&apos;s kitchen, I hosted a potluck at home: from noon onwards, everyone bringing a dish to
        share. Everything on this table was cooked for it, from the vellai appam and ribbon pakoda of my childhood mornings to
        the legiyam that closes the meal.
      </p>
      <aside className="my-8 border-l-4 border-brass bg-parchment p-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-maroon">The invitation</p>
        <p className="mt-2 font-serif text-2xl font-semibold text-ink">Deepavali potluck · Sandhya&apos;s home · 12:00 onwards · bring a dish to share</p>
        <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {DEEPAVALI_MENU.map((dish) => (
            <li key={dish.name} className="flex items-baseline gap-3 font-serif text-xl">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brass" />
              {dish.slug ? <RecipeLink slug={dish.slug}>{dish.name}</RecipeLink> : dish.name}
            </li>
          ))}
        </ul>
      </aside>
      <figure>
        <div className="relative mx-auto w-full">
          <Image src={DEEPAVALI_TABLE} alt={DEEPAVALI_TABLE_ALT} width={1600} height={900} quality={90} sizes="(min-width: 1024px) 44rem, 90vw" className="h-auto w-full rounded-xl" />
          <Zoomable src={DEEPAVALI_TABLE} alt={DEEPAVALI_TABLE_ALT} />
          <PhotoTags tags={DEEPAVALI_TAGS} />
        </div>
        <figcaption className="mt-3 text-sm text-ink/60">The Deepavali potluck table, before the guests arrived.</figcaption>
      </figure>
      <p>The ones with a written recipe, so you can cook them for your own table:</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {DEEPAVALI_RECIPES.map((recipe) => (
          <li key={recipe.slug} className="rounded-xl border border-line/80 bg-white/60 p-4">
            <a {...recipeLink(recipe.slug)} className="font-serif text-xl font-semibold text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
              {recipe.title}
            </a>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/75">{recipe.note}</p>
          </li>
        ))}
      </ul>

      <h2>What stays</h2>
      <p>
        When I think about Deepavali today, I remember more than the sweets, snacks or firecrackers. I remember the excitement of
        waking up before sunrise, the rituals we followed every year, the house filled with the aroma of Amma&apos;s cooking, and
        the joy of having the whole family together.
      </p>
      <p className="font-serif text-2xl font-medium">
        “Some aromas instantly take me back to my childhood kitchen. The smell of butter slowly turning into{" "}
        <RecipeLink slug="homemade-ghee">golden ghee</RecipeLink> is certainly one of them.”
      </p>
      <p>
        Perhaps that is what makes these festivals so special. The food is wonderful, the traditions are meaningful, but it is the
        memories and the people we share them with that stay with us.
      </p>
    </>
  );
}

// Issue 6: the forms coconut takes in the kitchen, each with what it brings to a dish.
const COCONUT_FORMS = [
  { name: "Freshly grated coconut", note: "A familiar finishing touch in many poriyals and vegetable dishes. It adds texture, a gentle sweetness and a fresh coconut aroma. Sometimes, a spoonful added at the end is all a dish needs." },
  { name: "Ground coconut", note: "Coconut ground with green chillies, cumin or other spices forms the base of many kootu and kurma preparations. Apart from contributing flavour, it helps thicken the gravy and gives it a smooth, rounded texture." },
  { name: "Coconut milk", note: "Coconut milk brings richness and creaminess to a dish. It is used in different ways across South Indian cooking, particularly in certain vegetable gravies, stews and festive preparations." },
  { name: "Roasted coconut", note: "Heat changes coconut quite dramatically. Roasting brings out a deeper, toasted aroma and a nutty character. In some preparations, roasted coconut is ground with spices to create a distinctive masala base." },
  { name: "Coconut oil", note: "Coconut oil has a characteristic aroma and flavour of its own. It is used in several South Indian preparations, particularly in certain regional cuisines, where it contributes to the identity of the dish." },
];

function CoconutBody() {
  return (
    <>
      <p>
        Coconut is more than just an ingredient. It is one of those staples that finds its way into most of my recipes, although
        often in very different forms. It could be freshly grated coconut added to a simple poriyal, a coconut and spice paste
        ground for kootu, rich coconut milk in a kurma, or coconut oil used for tempering. Each form brings something different to
        the dish.
      </p>
      <p>
        Coconut&apos;s place in our homes goes beyond the kitchen. It also holds cultural and religious significance in South
        Indian traditions. A whole coconut is offered during prayers and on auspicious occasions as a symbol of devotion and good
        beginnings. In some traditions, coconut shells are also used as the base for small <em>vilakku</em> (lamps), with oil and a
        cotton wick.
      </p>
      <p>
        What I find fascinating about coconut is its versatility. The same ingredient can contribute different flavours, textures
        and aromas depending on the form in which it is used and how it is prepared. It can bring freshness, sweetness, creaminess
        or a deep, toasted aroma to a dish.
      </p>

      <h2>One Coconut, Many Possibilities</h2>
      <p>In traditional South Indian cooking, coconut is rarely limited to one particular preparation.</p>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {COCONUT_FORMS.map((row) => (
          <div key={row.name} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
            <dt className="font-serif text-xl font-semibold text-maroon">{row.name}</dt>
            <dd className="leading-relaxed text-ink/80">{row.note}</dd>
          </div>
        ))}
      </dl>
      <p className="font-serif text-2xl font-medium">
        In my kitchen, coconut is not just a garnish or an occasional addition. It is an ingredient that quietly supports the
        flavour, texture and identity of many dishes.
      </p>

      <h2>A Favourite Pairing: Coconut and Green Chilli</h2>
      <p>
        Coconut also pairs beautifully with several other ingredients. One combination I frequently reach for in my kitchen is
        coconut and green chilli.
      </p>
      <p>
        There is something wonderful about how these two ingredients work together. Fresh coconut has a mild sweetness, a gentle
        aroma and a rich texture. Green chillies, on the other hand, bring a fresh, sharp heat along with their characteristic
        green aroma.
      </p>
      {/* The author asked for "coconut-based kootu" to link to the kootu recipe: wrap it in RecipeLink once that recipe is on the site. */}
      <p>
        Think of a simple coconut chutney or a coconut-based kootu. The coconut brings body and a gentle sweetness, while the green
        chilli adds a lively heat. Neither has to overpower the other. Together, they create a lovely balance of richness,
        freshness and pungency.
      </p>
      <p>
        For me, this is a reminder that a good flavour combination does not always need a long list of ingredients. Sometimes, two
        familiar ingredients are all it takes to create something memorable.
      </p>
      <p>
        <a {...articleLink("the-science-behind-a-beautiful-pairing")} className="font-medium text-maroon underline decoration-maroon/40 underline-offset-[5px] hover:decoration-maroon">
          But what makes these two ingredients work so well together?
        </a>{" "}
        There is an interesting science behind this pairing, from the fat and creamy texture of coconut to the capsaicin
        responsible for the heat of green chilli.
      </p>

      <h2>A Small Ingredient with a Big Role</h2>
      <p>
        Coconut is a wonderful reminder that flavour is not always created by adding more spices. Sometimes, it is the way an
        ingredient is prepared, ground, heated or combined with another ingredient that makes all the difference.
      </p>
      <p>
        From a simple poriyal to a rich kurma, and from everyday cooking to religious offerings, coconut continues to find its
        place in so many aspects of our lives.
      </p>
      <p className="font-serif text-2xl font-medium">Perhaps that is what makes it such a staple in my kitchen.</p>
    </>
  );
}

// Issue 7: the forms rice takes in a South Indian kitchen, as the table in the author's document.
const RICE_FORMS = [
  { name: "Whole rice", note: "Rice grains cooked in water until soft. This is the most familiar form and is used in everyday meals.", dishes: "Steamed rice, Ven Pongal, Sakkarai Pongal" },
  { name: "Rice flour", note: "Rice grains are dried and ground into a fine powder. It is used to prepare dough, dumplings and snacks.", dishes: "Idiyappam, Kozhukattai, Murukku" },
  { name: "Flattened rice (Aval)", note: "Rice is softened, flattened into thin flakes and dried. It cooks quickly and is commonly used for breakfast and snacks.", dishes: "Aval upma, Sweet aval" },
  { name: "Puffed rice (Pori)", note: "Rice is processed using heat so that the grains puff up and become light and crisp.", dishes: "Pori urundai, Spiced pori" },
  { name: "Rice batter", note: "Rice is soaked and ground, often with urad dal, to make a batter. Fermentation helps develop its characteristic texture and flavour.", dishes: "Idli, Dosa, Appam" },
];

function RiceBody() {
  return (
    <>
      <p>
        There is one ingredient you will almost always find in my kitchen. It is something I grew up eating, something I cook with
        regularly, and something that finds its way into so many different dishes.
      </p>
      {/* The author asked for an eye-catching box around this line. */}
      <aside className="my-10 rounded-xl bg-maroon px-6 py-10 text-center sm:py-12">
        <span aria-hidden="true" className="mx-auto block h-px w-16 bg-brass" />
        <p className="my-5 font-serif text-5xl font-semibold leading-none text-cream sm:text-6xl">It is rice.</p>
        <span aria-hidden="true" className="mx-auto block h-px w-16 bg-brass" />
      </aside>
      <p>
        Think of a comforting bowl of <RecipeLink slug="ven-pongal">Ven Pongal</RecipeLink>. Soft rice and moong dal, gently
        flavoured with black pepper, cumin, ginger and curry leaves, finished with a generous spoonful of ghee. Or a simple bowl of
        steamed rice served with sambar, rasam or a vegetable curry.
      </p>
      <p>
        Mixed rice is another lovely way rice finds its place in our everyday cooking. From tangy lemon rice and tamarind rice to
        comforting coconut rice and flavourful curd rice, each preparation brings together rice, spices and a few simple
        ingredients to create something unique. They are simple, convenient and full of flavour, often making a meal on their own.
      </p>
      <p>These are familiar meals, yet each one shows how important rice is in our everyday cooking!!</p>
      <p>
        In South Indian kitchens, rice is much more than a staple. It is part of our everyday meals, festive preparations and food
        traditions. The same ingredient can take on so many different forms and textures, depending on how we prepare it.
      </p>

      <h2>Rice in Everyday Meals and Celebrations</h2>
      <p>
        For many of us, the most familiar form of rice is a pot of freshly cooked rice. It is at the centre of an everyday South
        Indian meal, usually accompanied by sambar, rasam, <RecipeLink slug="vathakuzhambu">kuzhambu</RecipeLink>, curd or a
        selection of vegetable preparations.
      </p>
      <p>
        There is something comforting about this simplicity. A little rice, a spoonful of ghee and perhaps some{" "}
        <RecipeLink slug="mysore-rasam">rasam</RecipeLink> can make a satisfying meal. Rice also brings everything on the plate
        together, allowing the flavours of the accompanying dishes to shine.
      </p>
      <p>
        Beyond everyday meals, rice has a special place in celebrations and traditions. A festive meal would hardly feel complete
        without rice in some form. Sweet preparations such as sakkarai pongal are made with rice, lentils, jaggery and ghee.
      </p>
      <p>
        In many South Indian families, rice is associated with important milestones in life — from a baby&apos;s first solid food
        to weddings and even funeral rites. It is interesting how one humble ingredient finds a place in moments that mark both
        beginnings and endings.
      </p>
      <p>
        One of my fondest childhood memories is sitting on the kitchen countertop beside my mother as she made dosas, one after
        another. I would watch her spread the batter, wait for the edges to turn crisp and look forward to eating them hot, with
        her delicious chutneys. There was something special about those moments — the familiar sounds and aromas of the kitchen,
        and the anticipation of the next crispy dosa. Looking back, these are the simple food memories I cherish the most.
      </p>

      <h2>One Ingredient, Many Possibilities</h2>
      <p>
        What makes rice particularly interesting is how many different forms it can take. It can be cooked as whole grains, dried
        and ground into flour, flattened into flakes, puffed into light and crisp grains, or soaked and ground into batter.
      </p>
      {/* The author asked for this paragraph in double quotes. */}
      <p className="font-serif text-2xl font-medium">
        “These are not different varieties of rice, but different forms in which we use this familiar grain. Each form lends itself
        to a different preparation, texture and experience.”
      </p>

      <h3>Different Forms of Rice in a South Indian Kitchen</h3>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {RICE_FORMS.map((row) => (
          <div key={row.name} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-5">
            <dt className="font-serif text-xl font-semibold text-maroon">{row.name}</dt>
            <dd className="leading-relaxed text-ink/80">
              {row.note}
              <span className="mt-2 block text-left text-[0.95rem] text-ink">
                <span className="mr-2 text-xs font-medium uppercase tracking-[0.2em] text-maroon">Examples of dishes</span>
                {row.dishes}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <p>
        When I think about rice, I realise how easily we take this humble ingredient for granted. It is always there in my kitchen,
        ready to become a simple meal, a favourite breakfast, a snack or something prepared for a special occasion.
      </p>
      <p>
        The ingredient remains familiar, but the possibilities seem endless. Perhaps that is why rice is something I never run out
        of — not just in my pantry, but also in the ideas and memories it brings to my kitchen.
      </p>
    </>
  );
}

export const posts: Post[] = [
  {
    slug: "arusuvai-where-tradition-meets-taste",
    title: "Arusuvai — Where Tradition Meets Taste",
    eyebrow: "Issue 1",
    excerpt:
      "Tamil kitchens counted six tastes long before anyone drew a molecule. Where the old idea and modern sensory science agree, where they part ways, and why balance matters more than a checklist.",
    teaser:
      "Tamil kitchens counted six tastes long before anyone drew a molecule. Sensory science agrees on four of them. So what are the other two doing on the plate?",
    cover: photos.issue1,
    teaserPicture: photos.issue1 ? { src: photos.issue1, alt: "Arusuvai poster: the six tastes in Tamil food tradition", width: 1149, height: 1369 } : undefined,
    coverAlt:
      "Arusuvai poster, the six tastes in Tamil food tradition: sweet (jaggery, payasam), sour (tamarind, raw mango), salty (salt, pickle), bitter (fenugreek, neem flowers, bitter gourd), pungent (chilli, black pepper) and astringent (raw banana, lentils)",
    readingTime: "5 min read",
    Body: ArusuvaiBody,
  },
  {
    slug: "inside-the-anjarapetti",
    title: "Inside the Anjarapetti",
    eyebrow: "Issue 2",
    excerpt:
      "A spice box with five compartments, and the seeds, dals and powders that live in mine. What goes into a tempering, why one box is never enough, and what the box you keep closest to hand says about the way you cook.",
    teaser:
      "A box with five compartments, and no two kitchens fill it the same way. What does the box you keep closest to the stove say about how you cook?",
    cover: "/images/anjarapetti-issue-2.webp",
    coverAlt:
      "An open brass anjarapetti with chana dal, cumin seeds, fenugreek seeds, mustard seeds and urad dal, beside curry leaves, dried red chillies and a jar of hing",
    coverTags: [
      { label: "Chana dal", at: { left: 41, top: 11 }, text: { left: 17, top: 8 } },
      { label: "Cumin seeds", at: { left: 34, top: 28 }, text: { left: 14, top: 26 } },
      { label: "Fenugreek seeds", at: { left: 70, top: 29 }, text: { left: 83, top: 20 } },
      { label: "Mustard seeds", at: { left: 49, top: 51 }, text: { left: 56, top: 59 } },
      { label: "Urad dal", at: { left: 82, top: 49 }, text: { left: 89, top: 57 } },
      { label: "Curry leaves", at: { left: 22, top: 50 }, text: { left: 25, top: 43 } },
      { label: "Dried red chillies", at: { left: 69, top: 82 }, text: { left: 80, top: 89 } },
      { label: "Hing", at: { left: 32, top: 84 }, text: { left: 49, top: 87 } },
    ],
    Cover: AnjarapettiCover,
    readingTime: "3 min read",
    Body: AnjarapettiBody,
  },
  {
    slug: "beyond-the-basics",
    title: "Beyond the Basics: A Peek Inside My Spice Box",
    eyebrow: "Issue 3",
    excerpt:
      "The box beside the anjarapetti: pepper, fennel, cinnamon, cloves, star anise, bay leaves, poppy seeds and black cardamom, with saffron and cashews waiting elsewhere in the pantry. Why whole spices never behave the same way twice, and what that has to do with Chettinad cooking.",
    teaser:
      "Crushed pepper and whole pepper are not quite the same spice, and fennel changes its mind in a hot pan. Why do whole spices never behave the same way twice?",
    cover: BOARD_PHOTO,
    coverAlt: BOARD_ALT,
    coverAspect: "aspect-[16/9]",
    coverTags: BOARD_TAGS,
    // The board alone, with the empty worktop to its right cut away.
    teaserPicture: { src: "/images/whole-spices-board-teaser.webp", alt: BOARD_ALT, width: 1120, height: 900 },
    Cover: WholeSpices,
    readingTime: "3 min read",
    Body: BeyondTheBasicsBody,
  },
  {
    slug: "oils-i-reach-for",
    title: "Oils I Reach For",
    eyebrow: "Issue 4",
    excerpt:
      "Coconut, sesame, groundnut, rapeseed and ghee, with a bottle of olive oil at the back: the oils in Sandhya's cupboard, the dishes each one belongs to, and why vathakuzhambu is not vathakuzhambu without sesame oil.",
    teaser:
      "Five bottles and a jar of ghee, and the dish decides which one comes out. When does an oil stop being what you cook in and become what you taste?",
    cover: OILS_PICTURE,
    coverAlt: OILS_ALT,
    coverAspect: "aspect-[16/9]",
    // The first three oils, close to square, so the drawing reads at teaser size.
    teaserPicture: { src: "/images/oils-i-reach-for-teaser.webp", alt: "Drawn jars and bottles of coconut oil, sesame oil and groundnut oil, each with its seed or nut beside it", width: 780, height: 690 },
    readingTime: "3 min read",
    Body: OilsBody,
  },
  {
    slug: "deepavali-in-my-home",
    title: "Deepavali in My Home: Memories, Rituals and Food",
    eyebrow: "Issue 5 · Festive edition",
    festive: "Deepavali",
    excerpt:
      "Waking before sunrise, the oil bath, Amma's vellai appam and a handful of mixture: Sandhya's Deepavali at home, and the table she cooked for this year's potluck, with the recipes to go with it.",
    teaser:
      "Vellai appam, ribbon pakoda and paruppu poli, cooked for a Deepavali potluck. What is it about this one morning that still makes me wake up before sunrise?",
    cover: DEEPAVALI_COVER,
    coverAlt: DEEPAVALI_COVER_ALT,
    // Paruppu poli, ribbon pakoda and vellai appam together, from the table photo.
    teaserPicture: { src: "/images/deepavali-teaser.webp", alt: "Paruppu poli, a basket of ribbon pakoda and a bowl of vellai appam on the Deepavali table", width: 840, height: 520 },
    readingTime: "4 min read",
    Body: DeepavaliBody,
  },
  {
    slug: "coconut-a-staple-in-my-kitchen",
    title: "Coconut: A Staple in My Kitchen",
    eyebrow: "Issue 6",
    excerpt:
      "Grated over a poriyal, ground into a kootu, pressed into milk, roasted for a masala or poured as oil: the many forms coconut takes in Sandhya's kitchen, its place beyond it, and the green chilli it so often keeps company with.",
    teaser:
      "Grated, ground, roasted, pressed into milk or poured as oil, it is never quite the same ingredient twice. And why does it get on so well with green chilli?",
    cover: "/images/coconut-green-chilli-bowl.webp",
    coverAlt: "A steel bowl of freshly grated coconut with four green chillies laid across it, on a wooden board, seen from above",
    readingTime: "3 min read",
    Body: CoconutBody,
  },
  {
    slug: "the-ingredient-i-never-run-out-of",
    title: "The Ingredient I Never Run Out Of",
    eyebrow: "Issue 7",
    excerpt:
      "Steamed for an everyday meal, ground into flour, flattened, puffed or soaked for batter: the forms rice takes in Sandhya's kitchen, its place in celebrations and milestones, and a childhood memory of dosas hot off the pan.",
    teaser:
      "It is on the plate every day, at every festival and at life's milestones. How does one grain become a meal, a breakfast, a snack and a sweet?",
    cover: "/images/rice-in-hand.webp",
    coverAlt: "A handful of raw white rice held over a container full of rice, a few grains falling from the fingers",
    readingTime: "3 min read",
    Body: RiceBody,
  },
];

export const latestPost = posts[posts.length - 1];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function postPath(slug: string) {
  return `/newsletter/${slug}`;
}

// Issues always open in a new tab. Spread this onto every link that opens an issue.
export function issueLink(slug: string) {
  return { href: postPath(slug), target: "_blank", rel: "noopener" } as const;
}
