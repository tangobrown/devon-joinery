import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { getPost } from "@/lib/blog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = {
  title: "Planning a Bespoke Media Wall: What to Get Right",
  description:
    "What to settle before a bespoke media wall is built — TV size and height, cable routing, soundbar space, heat, and the kit you will own in five years.",
  alternates: { canonical: "/blog/planning-a-bespoke-media-wall" },
};

export default function ArticlePage() {
  const post = getPost("planning-a-bespoke-media-wall")!;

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
          label="Bespoke media wall — hero image"
          ratio="1.7 / 1"
          className="mb-8"
          src="/images/media-units/wall-to-wall-media-unit.jpg"
          alt="Bespoke wall-to-wall media unit in a Devon living room, made by Devon Joinery"
        />

        <div className="prose-body space-y-5 text-[17px] leading-[1.75] text-body">
          <p>
            A media wall is one of the few pieces of joinery built around
            equipment, and equipment changes faster than joinery does. A
            wardrobe built today will still be the right wardrobe in fifteen
            years. A media wall built tightly around one specific television,
            one soundbar and one games console can be wrong in three.
          </p>
          <p>
            That is the whole problem, and almost everything below is about
            designing for it. These are the decisions we work through before
            anything is cut, in the order they actually matter.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Start with the seat, not the wall
          </h2>
          <p>
            The one measurement that governs everything is the height of the
            television, and the right height is set by where you sit, not by
            what looks balanced on a drawing.
          </p>
          <p>
            Sitting back on a sofa, your eye line lands somewhere around 100 to
            115 centimetres from the floor. The middle of the screen wants to be
            close to that, or a little below it. Screens mounted above a
            fireplace are usually 30 to 40 centimetres too high, which is why
            people watching them end up with their heads tipped back and a stiff
            neck by the end of a film.
          </p>
          <p>
            So we start by sitting in the room. Where the sofa goes, how far
            back it is, and whether anyone watches from a dining chair at the
            other end of an open-plan space, because a compromise height for two
            very different viewing positions is a real design decision and worth
            making deliberately.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Size the opening for the television after next
          </h2>
          <p>This is the single most useful thing in this article.</p>
          <p>
            A recessed opening sized exactly to today's screen is a trap.
            Television sizes drift upward, bezels change, and wall-mount bracket
            depths vary more than you would think. We size the recess
            generously, with enough clearance around the panel that a
            replacement a size or two larger still fits, and then make the
            surround do the work of making it look intentional rather than
            loose.
          </p>
          <p>
            The same logic applies to the shelf a soundbar sits on. Soundbars
            have grown taller and deeper as they have gained up-firing drivers,
            and a shelf with 90 millimetres of clearance that fits perfectly
            today is the reason somebody ends up with their new soundbar
            balanced on top of a cabinet.
          </p>
          <p>
            Generous openings, tidy surrounds. It costs nothing at drawing stage
            and it is the difference between joinery that lasts and joinery that
            gets modified.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Cables are a joinery problem, not an afterthought
          </h2>
          <p>
            Every media wall looks good in a photograph because the cables are
            hidden. Keeping them hidden for ten years is the harder part.
          </p>
          <p>Three things we design in:</p>
          <p>
            <strong>Routes, not holes.</strong> A conduit or a clear chase from
            the screen position down to the equipment position, large enough to
            pull a new cable through later without taking anything apart. A hole
            drilled where this year's HDMI happens to go is not a route.
          </p>
          <p>
            <strong>Access.</strong> Something has to be removable, a back
            panel, a lift-out shelf, a plinth, so that in five years somebody
            can reach behind the equipment without unscrewing the wall. This is
            the detail most often left out, and the one people most regret.
          </p>
          <p>
            <strong>Power in the right places.</strong> Sockets behind the
            screen and behind the equipment, not on the skirting beside it. That
            needs coordinating with the electrician before first fix, which
            means the joinery drawing has to exist before the electrician
            arrives. On the projects that go smoothly, it does.
          </p>

          <ImagePlaceholder
            label="Bespoke media unit with concealed cable routing"
            ratio="1.7 / 1"
            className="my-2"
            src="/images/media-units/large-media-unit.jpg"
            alt="Bespoke media unit with concealed cable routing and integrated storage, made by Devon Joinery"
          />

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Heat, quietly
          </h2>
          <p>
            Equipment in an enclosed cupboard gets hot, and hot equipment
            throttles, whines its fans up, or shortens its own life. An AV
            receiver or a games console in a sealed unit with a solid door is
            the classic mistake.
          </p>
          <p>
            The fixes are undramatic: ventilation at the back or through a
            plinth, a gap above each piece of equipment rather than a tight
            stack, and perforated or mesh panelling where a door has to cover
            something that breathes. If you are putting a receiver in, say so
            early, because it changes the cabinet.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            What the wall is made of, and whether it will take the weight
          </h2>
          <p>
            A media wall is often asked to carry a large screen on a
            cantilevered bracket, and the substrate behind the joinery decides
            whether that is straightforward. Masonry is fine. A stud partition
            needs noggins in the right places, which has to happen before
            plasterboarding, and a dot-and-dab wall needs the bracket fixed
            through to the blockwork rather than into the board.
          </p>
          <p>
            Worth checking early, because the answer occasionally moves the
            television to a different wall, and that is a much cheaper
            conversation to have at drawing stage.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Finishes, and the one that catches people out
          </h2>
          <p>
            Most media walls are painted, in a sprayed finish for the flattest
            result, or made in a timber. Both work. The thing worth knowing is
            how finish interacts with a screen: a high-gloss panel directly
            around or opposite a television reflects it, and a very dark matt
            finish beside a bright screen makes the contrast harder on the eye
            in a dim room.
          </p>
          <p>
            Mid-tone, low-sheen finishes are the safe answer, which is why so
            many media walls end up in muted greens and greys. If you want
            gloss, we would keep it away from the screen surround and put it on
            doors below.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            Where a media wall stops being worth it
          </h2>
          <p>
            Honest answer: if you rent, if you are moving within a couple of
            years, or if the wall in question is the only sensible place for a
            sofa, a freestanding unit is the better buy. Built-in joinery does
            not come with you.
          </p>
          <p>
            It is also worth saying that a full wall-to-wall installation is not
            always the right scale. An alcove either side of a chimney breast,
            fitted out properly with the screen between them, gets most of the
            benefit for a fraction of the work, and in a period room it usually
            looks better than a flat wall of joinery.
          </p>

          <h2 className="text-[26px] md:text-[30px] font-bold text-ink pt-4">
            What we would want to know before drawing
          </h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Where does everyone sit, and how far back?</li>
            <li>Current screen size, and the largest you would ever put there?</li>
            <li>
              What equipment goes in it: console, receiver, soundbar, subwoofer,
              anything with a fan?
            </li>
            <li>Is the wall masonry, stud or dot-and-dab?</li>
            <li>Has the electrician been yet?</li>
            <li>
              Is there a chimney breast, and does the room want a full wall or
              fitted alcoves?
            </li>
          </ol>
          <p>Answer those and the drawing more or less designs itself.</p>
          <p>
            You can see the range on our{" "}
            <Link
              href="/expertise/media-units"
              className="text-maroon font-semibold underline"
            >
              media units page
            </Link>
            , and if storage elsewhere in the room is part of the same job, our{" "}
            <Link
              href="/expertise/wardrobes-and-storage"
              className="text-maroon font-semibold underline"
            >
              wardrobes and storage work
            </Link>{" "}
            covers the alcove and cabinetry side. When you have the measurements
            and a rough idea of the kit,{" "}
            <Link
              href="/free-estimate"
              className="text-maroon font-semibold underline"
            >
              send us the details
            </Link>
            .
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
