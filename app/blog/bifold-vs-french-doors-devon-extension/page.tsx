import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { getPost } from "@/lib/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = {
  title: "Bifold vs French Doors for a Devon Extension",
  description:
    "Bifold or French doors for a Devon extension? An honest comparison on opening width, glazing, weather performance and what each one costs to own.",
  alternates: { canonical: "/blog/bifold-vs-french-doors-devon-extension" },
};

export default function ArticlePage() {
  const post = getPost("bifold-vs-french-doors-devon-extension")!;

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <PageShell>
      <ArticleJsonLd post={post} />
      <Breadcrumbs items={breadcrumbs} />
      <article className="max-w-article mx-auto px-6 pt-12 pb-16 text-body">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-maroon text-[13px] font-semibold mb-6 hover:underline"
        >
          ← Back to Blog
        </Link>

        <h1 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] text-ink mb-5">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 mb-6 text-[12px] text-bodyMuted">
          {post.categories.map((c) => (
            <span
              key={c}
              className="bg-maroon text-white text-[11px] font-semibold px-2.5 py-1"
            >
              {c}
            </span>
          ))}
          <span className="ml-2">
            By {post.author} · {post.date} · {post.readTime}
          </span>
        </div>

        <ImagePlaceholder
          label="Bifold vs French doors — hero image"
          ratio="1.7 / 1"
          className="mb-8"
          src="/images/doors/timber-bi-folding-doors.jpg"
          alt="Timber bifolding doors opening onto a garden in a Devon extension, made by Devon Joinery"
        />

        <div className="prose-body space-y-5 text-[17px] leading-[1.75] text-body">
          <p>
            Almost every extension we quote for in Devon ends with the same
            question, and it is rarely asked in a useful way. People ask whether
            bifolds or French doors are better. The honest answer is that they
            are good at different things, and the decision is usually made for
            you by the wall you are putting them in, the direction it faces, and
            how often you will actually open them.
          </p>
          <p>
            Here is how we talk it through with customers, including the parts
            that do not usually come up until it is too late to change them.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            What each one actually does
          </h2>
          <p>
            A set of <strong>French doors</strong> is two leaves that meet in
            the middle and swing open, usually outward. The opening is the width
            of the two leaves, typically somewhere between 1.2 and 1.8 metres,
            and the glass is divided by the two meeting stiles and whatever
            glazing bars you choose. Closed, they read as a window you can walk
            through, which is why they suit period houses and rear elevations
            where a very wide opening would look wrong.
          </p>
          <p>
            <strong>Bifolding doors</strong> are a run of leaves hinged to each
            other, concertinaing to one side and stacking against the return
            wall. The point of them is that almost the entire opening clears: a
            five-leaf set on a four-metre opening leaves you with a stack a few
            hundred millimetres wide and nothing else in the way. Closed, they
            are a glazed wall with a vertical frame line every leaf width.
          </p>
          <p>
            So the first question is not aesthetic. It is whether you want an
            opening or a window.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            The width of the wall decides more than taste does
          </h2>
          <p>
            Below about two and a half metres, bifolds rarely make sense. You
            end up with three narrow leaves, which means two extra frame lines
            sitting in the middle of a small glazed area, and a stack that eats
            a meaningful fraction of the opening you were trying to clear.
            French doors in that width give you more glass and a cleaner look,
            and they cost less.
          </p>
          <p>
            Between two and a half and three and a half metres it is a genuine
            choice, and this is where most Devon extensions land. French doors
            with a fixed glazed panel either side is a combination we make a
            lot: it gives you the wide glazed elevation and the symmetry, with a
            door opening sized for walking through rather than for moving
            furniture.
          </p>
          <p>
            Above three and a half metres bifolds start to win clearly, because
            the alternative is several separate door sets with structure between
            them, and at that point you are paying for frame rather than view.
          </p>

          <ImagePlaceholder
            label="Timber French doors with fixed glazed side panels"
            ratio="1.7 / 1"
            className="my-2"
            src="/images/doors/white-french-doors-in-brick-building.jpg"
            alt="Timber French doors with fixed glazed side panels in a Devon extension, made by Devon Joinery"
          />

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            How often will you really open it
          </h2>
          <p>
            A bifold set is at its best fully open. That happens on a warm,
            still day, and in Devon there are fewer of those than the brochures
            imply. For the rest of the year you are looking at a glazed wall
            with a frame line every 600 to 900 millimetres, and most bifold sets
            include a traffic door, one leaf that opens on its own like a normal
            door, because nobody wants to concertina a whole wall to let the dog
            out.
          </p>
          <p>
            French doors are the opposite. They are at their best closed,
            framing a view with a symmetry that bifolds do not have, and one
            leaf opens easily for day-to-day use. If the honest answer is that
            the doors will be fully open a dozen times a year, French doors give
            you a better-looking wall for the other three hundred and fifty
            days.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Weather, and why this matters more here
          </h2>
          <p>
            Both can be made to perform well, but they do not start from the
            same place.
          </p>
          <p>
            A set of French doors has two opening leaves and one meeting point
            to weatherseal. A five-leaf bifold has five leaves, four hinge lines
            between them and a bottom track the leaves run on. That is simply
            more joints, and on an exposed Devon elevation, south-westerly,
            driving rain, salt if you are near the coast, joints are where water
            and draughts get in and where maintenance time goes.
          </p>
          <p>
            This is solvable, and it is mostly about specification rather than
            door type: the right timber, a properly detailed threshold, and
            hardware chosen for the exposure rather than the catalogue. Our{" "}
            <Link
              href="/blog/accoya-vs-oak-vs-softwood-devon-coast"
              className="text-maroon font-semibold underline"
            >
              guide to timber on the Devon coast
            </Link>{" "}
            covers the material side of that in detail, and it is the single
            biggest decision on any external door here. But if the elevation is
            badly exposed and you want the lowest-maintenance answer, fewer
            joints is a real argument for French doors.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Cost, and where the money actually goes
          </h2>
          <p>
            We do not publish prices, because a door set is made once for one
            opening and the number depends on width, timber, glazing
            specification and ironmongery. But the shape of it is consistent.
          </p>
          <p>
            Per square metre of opening, French doors are the cheaper option,
            and the gap widens the narrower the opening is. Bifolds carry more
            hardware, hinges, rollers, track, and a locking system that has to
            work across several leaves, and more of the cost sits in that
            hardware than people expect. Cheap bifold hardware is the most
            common false economy in this whole category: it is the part that
            gets used, and it is the part that fails.
          </p>
          <p>
            What does not vary much between the two is the glass and the timber,
            which is where most of the cost lives on any large glazed opening.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            What we would ask before specifying either
          </h2>
          <p>Six things, and we ask them in this order:</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>How wide is the structural opening</strong>, and is that
              fixed or still movable?
            </li>
            <li>
              <strong>Which way does the wall face</strong>, and how exposed is
              it?
            </li>
            <li>
              <strong>
                Is there a return wall for a bifold stack to sit against
              </strong>
              , and does anything need to go there: a sofa, a radiator, a run of
              units?
            </li>
            <li>
              <strong>Inward or outward opening</strong>, and what does that do
              to the furniture layout inside?
            </li>
            <li>
              <strong>Flush threshold or a small upstand</strong>, and is there
              drainage below?
            </li>
            <li>
              <strong>Is the house listed or in a conservation area</strong>,
              because that may decide it for you. See our{" "}
              <Link
                href="/blog/planning-permission-windows-conservation-area-devon"
                className="text-maroon font-semibold underline"
              >
                guide to planning permission in conservation areas
              </Link>
              .
            </li>
          </ol>
          <p>Answer those and the door type usually chooses itself.</p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Our honest default
          </h2>
          <p>
            For a typical rear extension in Devon, three metres wide, facing a
            garden, not especially exposed:{" "}
            <strong>French doors with fixed glazed panels either side.</strong>{" "}
            More glass, fewer frame lines, fewer joints to maintain, lower cost,
            and an opening that is still comfortable to walk through with a tray
            in both hands.
          </p>
          <p>
            We would specify bifolds when the opening is genuinely wide, when
            there is a good return wall to stack against, and when the room is
            one you will actually live in with the wall open, a kitchen-diner
            that opens onto a sheltered terrace being the clearest case.
          </p>
          <p>
            Both are made in our Exeter workshop. You can see the range on our{" "}
            <Link
              href="/expertise/doors"
              className="text-maroon font-semibold underline"
            >
              doors page
            </Link>
            , read more about{" "}
            <Link
              href="/expertise/doors/bifold-doors"
              className="text-maroon font-semibold underline"
            >
              timber bifold doors
            </Link>{" "}
            specifically, and when you have the opening width and the elevation,{" "}
            <Link
              href="/free-estimate"
              className="text-maroon font-semibold underline"
            >
              send us the details
            </Link>{" "}
            and we will tell you which we would put in it.
          </p>

          <div className="pt-6">
            <Link
              href="/free-estimate"
              className="inline-flex items-center gap-2 bg-maroon-button text-white text-[15px] font-semibold btn-lift px-6 py-3"
            >
              Request a Free Estimate <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
