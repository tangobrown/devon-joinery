/**
 * Sub-service content model — the scaffold for the sub-service page programme
 * (e.g. /expertise/windows/sash-windows), one level below the /expertise/[service]
 * pages defined in `service-content.ts`.
 *
 * Content is keyed by parent service slug, then child slug, which mirrors the
 * `/expertise/[service]/[subservice]` route hierarchy and keeps each child bound
 * to a real parent. Body copy is modelled as sections of rich paragraphs so that
 * inline internal links survive editing.
 */

/** A run of text, or an inline internal link. */
export type InlineNode = string | { text: string; href: string };

/** One rich paragraph: an ordered list of text/link nodes. */
export type RichParagraph = InlineNode[];

export type SubServiceSection = {
  h2: string;
  paragraphs: RichParagraph[];
  /** Optional image rendered immediately after this section. */
  image?: { src: string; alt: string };
};

export type SubServiceContent = {
  /** Parent service slug, e.g. "windows". Must match a key in serviceContent. */
  parentSlug: string;
  /** Short breadcrumb/nav label for the parent, e.g. "Windows". */
  parentLabel: string;
  /** Child slug, e.g. "sash-windows". */
  slug: string;
  h1: string;
  /** Meta title source string — brand excluded (the template appends it). */
  title: string;
  metaDescription: string;
  intro?: string;
  /** Hero image, also used as og:image. */
  heroImage?: { src: string; alt: string };
  sections: SubServiceSection[];
};

export const subServiceContent: Record<
  string,
  Record<string, SubServiceContent>
> = {
  windows: {
    "sash-windows": {
      parentSlug: "windows",
      parentLabel: "Windows",
      slug: "sash-windows",
      h1: "Sliding Sash Windows",
      title: "Sliding Sash Windows in Exeter & Devon",
      metaDescription:
        "Traditional sliding sash windows handmade in Exeter. Period-matched proportions and glazing bars, with optional draught seals and slim double glazing.",
      intro:
        "Traditional vertically-sliding sash windows, made in our Exeter workshop to match the proportions and glazing bars of period, listed and conservation-area properties across Devon.",
      heroImage: {
        src: "/images/windows/white-single-hung-window.jpg",
        alt: "Sliding sash window in a period Exeter property",
      },
      sections: [
        {
          h2: "Why sash windows are worth doing properly",
          paragraphs: [
            [
              "A sliding sash window is one of the few pieces of joinery in a house that people notice when it is wrong. The proportions of the boxes, the width of the glazing bars, the depth of the horns on the meeting rail: get any of those slightly off and a Georgian or Victorian facade stops looking right, even to someone who could not tell you why. It is the clearest case there is for ",
              { text: "bespoke windows", href: "/expertise/windows" },
              " made to the opening rather than bought to a standard size.",
            ],
            [
              "That is the argument for making them rather than buying them. Off-the-shelf sash windows are built to a fixed set of sizes and a fixed set of profiles, and the opening gets adjusted to suit the window. We work the other way round: we survey the opening, take the existing details off the original window where there is one, and make the new frames to match.",
            ],
          ],
        },
        {
          h2: "Matching a period property",
          paragraphs: [
            [
              "Most of the sash work we do in Devon is replacement rather than new-build, and most of it is in houses built between about 1780 and 1910. The details that matter vary by period and often by street.",
            ],
            [
              "We take a record of the existing window before it comes out (glazing bar width, sash horn profile, box depth, sill projection, the number and arrangement of panes) and reproduce it in the new frames. Where the original windows have already been replaced badly at some point, which is common, we can work from a neighbouring property or from photographs of the terrace as it was.",
            ],
            [
              "Timber choice matters more here than people expect. Coastal Devon is hard on external joinery: salt, driving rain and long damp winters. Accoya is our usual recommendation for exposed positions: it is modified softwood, dimensionally very stable, and carries a long warranty against rot. Inland, or on a sheltered elevation, a good European redwood or a hardwood such as sapele is often the more sensible spend.",
            ],
            [
              "You can ",
              { text: "see examples of our window work", href: "/gallery" },
              " across period homes in Exeter and the surrounding villages.",
            ],
          ],
          image: {
            src: "/images/windows/bespoke-windows.jpg",
            alt: "Close detail of a sash window meeting rail and horn",
          },
        },
        {
          h2: "Draught seals and slim double glazing",
          paragraphs: [
            [
              "The two common complaints about original sash windows are that they rattle and that they are cold. Both are solvable without changing how the window looks.",
            ],
            [
              "Discreet brush or compression seals sit in the rebates and stop the rattle and the draught. Slim-profile double glazing units (typically around 11 to 14mm overall, against 24mm for a standard modern unit) will fit into a traditional sash section with the correct putty line and glazing bar width retained. From the pavement, a well-executed slim-glazed sash is very hard to distinguish from single glazing.",
            ],
            [
              "You will not get the U-value of a modern casement, and we would rather say so than oversell it. What you get is a substantial improvement in comfort and noise with the character of the building intact.",
            ],
          ],
          image: {
            src: "/images/windows/secondary-glazing.jpg",
            alt: "Sliding sash window seen from inside a Devon home",
          },
        },
        {
          h2: "Conservation areas and listed buildings",
          paragraphs: [
            [
              "A large share of the sash work we do sits in a conservation area, and some of it is listed. Rules vary between authorities (Exeter, East Devon and Teignbridge all take slightly different positions on slim double glazing in particular), so the honest answer to “will this be approved?” is usually “it depends on your officer”.",
            ],
            [
              "What we can do is make a window that gives the application the best chance: correct profiles, correct materials, single glazing where that is the condition, and drawings suitable for submission. We are used to the process and are happy to talk to a conservation officer directly.",
            ],
          ],
        },
        {
          h2: "Repair, or replace?",
          paragraphs: [
            [
              "Not every tired sash window needs replacing. Cords, weights and pulleys can be ",
              {
                text: "overhauled",
                href: "/expertise/windows/sash-window-restoration",
              },
              ", slim double glazing fitted into the existing sashes and draught seals added, and a box frame that is sound in the main is usually worth keeping. What we do not do is patch new timber into a sash that has decayed: where the timber has gone we make a new sash to match the original profiles rather than piecing the old one back together. Replacement makes sense when the boxes themselves have gone, when previous repairs have destroyed the profiles, or when a whole elevation needs to match.",
            ],
            [
              "If you are not sure which side of that line you are on, we will tell you honestly, including when the answer is that the windows are fine and need painting.",
            ],
          ],
        },
        {
          h2: "How we work",
          paragraphs: [
            [
              "Survey and measure, then a quotation with the timber, glazing and finish specified. Manufacture in our workshop at Clyst St Mary. Fitting by our own team or coordinated with your builder, and we make good afterwards.",
            ],
            [
              "When you are ready, ",
              { text: "request a free estimate", href: "/free-estimate" },
              " and we will come and take a look.",
            ],
          ],
        },
      ],
    },
    "sash-window-restoration": {
      parentSlug: "windows",
      parentLabel: "Windows",
      slug: "sash-window-restoration",
      h1: "Sash Window Restoration",
      title: "Sash Window Restoration in Exeter & Devon",
      metaDescription:
        "Overhaul, draught-proofing and slim double glazing for original sash windows in Exeter and across Devon. Keep the frames, improve the performance.",
      intro:
        "Bringing original sash windows back into good working order, so the frames, the proportions and the glass stay as they were built.",
      heroImage: {
        src: "/images/windows/listed-property-windows.jpg",
        alt: "Original sash windows in a listed Devon property",
      },
      sections: [
        {
          h2: "Most sash windows are in better condition than they look",
          paragraphs: [
            [
              "A window that sticks, rattles, draws a draught or has paint flaking off it looks like a window at the end of its life. Often it is not. What has usually failed is the paint, a sash cord, and the seal around the glass. The box frame and the sashes themselves are frequently sound underneath.",
            ],
            [
              "That matters, because the timber in an original window is generally better than what you can buy today. Slow-grown Baltic redwood and heart pine from the nineteenth century is denser and more stable than most modern softwood, so where the sashes are sound, keeping them is both the cheaper option and the better one. If the windows need redecorating rather than any work from us, we will say that.",
            ],
          ],
        },
        {
          h2: "What the work covers",
          paragraphs: [
            [
              "We survey each window rather than the elevation as a whole, because they rarely fail at the same rate. We look at the box frame, the condition of both sashes, the cords, pulleys and weights, the sill, and how much original glass survives.",
            ],
            [
              "Where the sashes are sound, the work covers overhauling the mechanism so the window runs and holds properly, renewing cords and rebalancing the weights, re-puttying and re-securing or re-glazing the glass, fitting draught seals, and redecoration.",
            ],
            [
              "Scope is worth being plain about. We do not patch decayed timber into an original sash. Where the timber itself has gone, we make a new sash or a new window to match the original rather than piecing the old one back together: same profiles, same glazing bar widths, same proportions, taken off the window that is coming out. It is a cleaner job and it lasts longer than a repair in the same position would.",
            ],
            [
              "In practice most elevations are a mixture. We regularly overhaul the sound windows on a house and make ",
              {
                text: "new sliding sash windows",
                href: "/expertise/windows/sash-windows",
              },
              " for the ones that are past saving, matched so you cannot tell which is which.",
            ],
          ],
          image: {
            src: "/images/windows/bespoke-windows.jpg",
            alt: "Sash window rail and glazing bar detail",
          },
        },
        {
          h2: "Draughts, rattle and slim double glazing",
          paragraphs: [
            [
              "This is the part that makes the biggest difference to living with the window, and it is why most people get in touch.",
            ],
            [
              "Slim-profile double-glazed units can go into your existing sashes, keeping the correct putty line and glazing bar width, so from outside the window looks as it did. Whether it is possible on a particular window depends on the rebate depth and on whether the sashes can carry the extra weight, which is a survey question rather than a catalogue one. Discreet brush or compression seals set into the staff bead, parting bead and meeting rail then stop the rattle and cut the draught substantially, and are invisible from outside.",
            ],
            [
              "Draught-proofing is done as part of this work rather than as a job on its own, because the seals need the sashes overhauled and running correctly to seat properly. Sealing a window that does not close squarely does not achieve much.",
            ],
            [
              "As we say on the ",
              {
                text: "sash windows page",
                href: "/expertise/windows/sash-windows",
              },
              ", you will not reach the U-value of a modern casement this way, and we would rather tell you that up front. What you get is a marked improvement in comfort and noise with the building's character untouched.",
            ],
          ],
          image: {
            src: "/images/windows/secondary-glazing.jpg",
            alt: "Sash window with slim double glazing seen from inside a Devon home",
          },
        },
        {
          h2: "Conservation areas and listed buildings",
          paragraphs: [
            [
              "Restoration is very often the route a conservation officer prefers, and because nothing changes externally it frequently needs no consent at all. That is close to the opposite of the position you are in with replacement, where the application can turn on the glazing specification.",
            ],
            [
              "The rules vary between Exeter, East Devon and Teignbridge, particularly on slim double glazing, so the honest answer to what will be approved is usually that it depends on your officer. Our guide to ",
              {
                text: "planning permission for windows in a conservation area",
                href: "/blog/planning-permission-windows-conservation-area-devon",
              },
              " sets out what generally needs consent and what does not.",
            ],
          ],
        },
        {
          h2: "Overhaul, or new windows?",
          paragraphs: [
            [
              "Overhaul is the better answer where the sashes and boxes are sound, where the house is listed or in a conservation area, or where the original glass and proportions are part of why you bought it. New windows are the better answer where decay has gone into the timber, where the existing windows are poor later replacements with nothing worth keeping, or where a whole elevation needs to match.",
            ],
            [
              "There is no reason to treat every opening the same way, and we would rather give you a window-by-window answer than a single number for the house.",
            ],
          ],
        },
        {
          h2: "Sash window work across Devon",
          paragraphs: [
            [
              "We work from our workshop at Clyst St Mary, just outside Exeter, across the city and out through Exmouth, Topsham, Sidmouth and the surrounding villages. Sashes come back to the workshop where the work needs a bench, and the glazing, seals and reinstallation are done on site by our own team.",
            ],
            [
              "If you are not sure whether your windows want overhauling or replacing, ",
              { text: "request a free estimate", href: "/free-estimate" },
              " and we will come and look at them properly.",
            ],
          ],
        },
      ],
    },
    "conservation-windows": {
      parentSlug: "windows",
      parentLabel: "Windows",
      slug: "conservation-windows",
      h1: "Conservation Area & Listed Building Windows",
      title: "Listed & Conservation Area Windows in Exeter",
      metaDescription:
        "Conservation area and listed building windows made to order in Exeter. Period-matched sections, slim double glazing options and conservation-officer-ready detail.",
      intro:
        "Replacement windows for listed buildings and conservation areas across Devon, made to match the original sections and glazing bars closely enough to satisfy a conservation officer.",
      heroImage: {
        src: "/images/windows/home-windows---white-casement.jpg",
        alt: "Timber windows in a period property in a Devon conservation area",
      },
      sections: [
        {
          h2: "What makes these windows different",
          paragraphs: [
            [
              "A window for a listed building or a conservation area is not a better window. It is a window made to somebody else's drawing, the original one. The job is to match what was there, which usually means matching three things: the section sizes of the frame and sashes, the pattern and thickness of the glazing bars, and how far the window sits back in the reveal.",
            ],
            [
              "That last one is the detail most often missed. An original timber window typically sits well back in the opening, and a replacement fitted flush to the outside face changes the shadow on the whole elevation. Conservation officers notice it immediately, and it is the kind of thing that cannot be corrected afterwards.",
            ],
            ["Everything else follows from getting those three right."],
          ],
        },
        {
          h2: "What a conservation officer actually looks at",
          paragraphs: [
            [
              "In our experience, in roughly this order: whether the window is the same type as the original, whether the sections are as slim, whether the glazing bar pattern matches, what the glass looks like, and how the window sits in the reveal.",
            ],
            [
              "Glass is where modern windows most often give themselves away. Modern float glass is perfectly flat and perfectly even, and in a period elevation that reads as wrong next to original glass. Where it matters, there are glasses made to carry a slight distortion, and on a prominent elevation they are worth the money.",
            ],
            [
              "What is permitted varies enormously between authorities, and between a listed building and an unlisted house in a conservation area, which are often spoken of together and are governed differently. Our guide to ",
              {
                text: "planning permission for windows in a conservation area",
                href: "/blog/planning-permission-windows-conservation-area-devon",
              },
              " goes through which case you are in and what each one allows.",
            ],
          ],
          image: {
            src: "/images/windows/white-casement-windows-in-home.jpg",
            alt: "Timber casement windows matched to a period Devon elevation",
          },
        },
        {
          h2: "Double glazing, and when it is possible",
          paragraphs: [
            [
              "The question we are asked most. The answer is that slim double-glazed units, much thinner than a standard modern unit, can often be accommodated in a sash of period proportions without the section having to grow, and that this is accepted in many conservation areas and refused in some. On a listed building it depends on the listing and the officer.",
            ],
            [
              "Where it is not possible, or not permitted, the alternatives are a single-glazed window made properly and draught-sealed, or ",
              { text: "secondary glazing", href: "/expertise/windows" },
              " fitted internally, which leaves the original window untouched and is often the easier consent to obtain.",
            ],
            [
              "We would rather tell you which of these is realistic before you apply than after.",
            ],
          ],
        },
        {
          h2: "Repair first, where there is something to repair",
          paragraphs: [
            [
              "If the existing windows are original and structurally sound, the right answer may not be new windows at all. ",
              {
                text: "Sash window restoration",
                href: "/expertise/windows/sash-window-restoration",
              },
              " keeps the original glass and the original proportions, which no replacement can fully reproduce, and it is almost always the easier consent.",
            ],
            [
              "It is not always possible. Where the timber has gone, it has gone. But it is worth establishing which situation you are in first, because the two routes lead to very different applications.",
            ],
          ],
        },
        {
          h2: "Timber, and what lasts here",
          paragraphs: [
            [
              "Most conservation work is in painted softwood, because that is what the originals were, and a painted finish is usually what the officer expects. Where a more durable timber is wanted and the finish will still be painted, Accoya is the one we reach for on exposed elevations, because it is dimensionally very stable, which matters on a sash that has to keep sliding.",
            ],
            [
              "Our comparison of ",
              {
                text: "Accoya, oak and softwood on the Devon coast",
                href: "/blog/accoya-vs-oak-vs-softwood-devon-coast",
              },
              " covers the trade-offs. On a listed building the choice may be made for you.",
            ],
          ],
        },
        {
          h2: "How we work on these",
          paragraphs: [
            [
              "We survey the existing windows and take the sections off them rather than working from a standard profile, which is the whole point. Where the originals have already been replaced badly, we look at neighbouring properties on the same terrace for the original pattern.",
            ],
            [
              "We can supply drawings and section details for a listed building consent or planning application. We are not planning consultants and we do not submit on your behalf, but the drawings are usually what is asked for.",
            ],
            [
              "If you are at the stage of needing windows priced for an application, ",
              { text: "send us the details", href: "/free-estimate" },
              ". The address, whether it is listed or in a conservation area, and a photograph of the existing windows is enough to start.",
            ],
          ],
        },
      ],
    },
  },
  doors: {
    "front-doors": {
      parentSlug: "doors",
      parentLabel: "Doors",
      slug: "front-doors",
      h1: "Front Entrance Doors",
      title: "Bespoke Front Entrance Doors in Exeter & Devon",
      metaDescription:
        "Handmade front entrance doors for Devon homes. Oak, Accoya and painted hardwood, built to your opening with secure locking and a weather-tight seal.",
      intro:
        "Handmade front entrance doors, designed and built in our Exeter workshop to suit your home, from the timber and glazing through to the locking and finish.",
      heroImage: {
        src: "/images/doors/grand-timber-front-door.jpg",
        alt: "Bespoke timber front entrance door on a Devon home",
      },
      sections: [
        {
          h2: "Why a front door is worth making rather than buying",
          paragraphs: [
            [
              "A front door is the first thing anyone sees of your house, and the one piece of joinery you touch every single day, so it is worth getting right. An off-the-shelf door is built to a standard size and then trimmed to fit the opening. We work the other way round: we make the door to suit the opening, the style of the house and the way you want it to look and feel. That is the real advantage of ",
              { text: "bespoke doors", href: "/expertise/doors" },
              ": the proportions, the panel layout, the mouldings and the ironmongery are all chosen for your home rather than pulled from a catalogue.",
            ],
          ],
        },
        {
          h2: "Timber, and what survives a Devon winter",
          paragraphs: [
            [
              "An external door in Devon has a hard life: driving rain off the moor or the coast, salt air near the estuaries, and long damp winters. The timber matters more here than it does inland.",
            ],
            [
              "Accoya, a modified softwood, is our usual recommendation for exposed doors because it is dimensionally very stable and highly resistant to rot. Oak and durable hardwoods such as sapele suit doors where the grain is meant to be seen, and for a painted finish a good engineered section gives a stable base that holds paint well. You can ",
              { text: "see examples of our door work", href: "/gallery" },
              " across homes around Exeter and the wider county.",
            ],
          ],
          image: {
            src: "/images/doors/black-front-door-in-stone-building.jpg",
            alt: "Painted black front door in a Devon stone cottage",
          },
        },
        {
          h2: "Security, locking and building regulations",
          paragraphs: [
            [
              "A front door has to do more than look good. We build doors to take robust, well-fitted locking and quality ironmongery, specified with you to suit how the door is used. New external doors also need to meet current building regulations for thermal performance, and we take that into account in the door and glazing specification. If your project calls for a particular security or certification standard, tell us at the quotation stage so we can specify the door to meet it.",
            ],
          ],
        },
        {
          h2: "Glazing, ironmongery and finish",
          paragraphs: [
            [
              "Glazing, from a single vision panel to a fully glazed and side-lit entrance, is chosen for light, privacy and style, with obscure or toughened glass where it makes sense. Ironmongery is where a door's character often lives: handles, letter plates, knockers, hinges and locks, chosen to suit the period and the look. Doors can be supplied primed and ready for your decorator, or finished in the colour you choose; just let us know which you would prefer.",
            ],
          ],
        },
        {
          h2: "Period and heritage front doors",
          paragraphs: [
            [
              "Much of the front-door work we do in Devon is for period and character homes, where a replacement needs to match what was there, or what should have been. We can reproduce a traditional panelled door with the correct proportions, mouldings and glazing pattern, working from the existing door, a neighbour's, or old photographs. For listed buildings and homes in conservation areas the detailing matters, and we are used to making doors that suit the building.",
            ],
          ],
          image: {
            src: "/images/doors/timber-front-door.jpg",
            alt: "Traditional panelled timber front door in Exeter",
          },
        },
        {
          h2: "How we work",
          paragraphs: [
            [
              "We start with a survey and measure of the opening, then a quotation setting out the timber, glazing, ironmongery and finish. The door is made in our workshop at Clyst St. Mary, and fitted by our own team or coordinated with your builder. When you are ready, ",
              { text: "request a free estimate", href: "/free-estimate" },
              " and we will come and take a look.",
            ],
          ],
        },
        {
          h2: "Oak, specifically",
          paragraphs: [
            [
              "Oak is the timber most people have in mind when they picture a solid front door, and it behaves differently enough from the alternatives to be worth its own page. If you have settled on the material and want the detail, see ",
              {
                text: "oak front doors",
                href: "/expertise/doors/oak-front-doors",
              },
              ".",
            ],
          ],
        },
      ],
    },
    "oak-front-doors": {
      parentSlug: "doors",
      parentLabel: "Doors",
      slug: "oak-front-doors",
      h1: "Oak Front Doors",
      title: "Bespoke Oak Front Doors in Exeter & Devon",
      metaDescription:
        "Bespoke oak front doors handmade in Exeter. How oak grain, movement and finish behave on an external door, and how it compares with Accoya and painted hardwood.",
      intro:
        "Oak front doors made in our Exeter workshop, and an honest account of how the timber behaves once it is hanging in a Devon doorway.",
      heroImage: {
        src: "/images/doors/timber-front-door.jpg",
        alt: "Bespoke oak front door on a Devon home",
      },
      sections: [
        {
          h2: "Why oak for a front door",
          paragraphs: [
            [
              "Oak is dense, hard, and it ages well rather than merely lasting. A south-west-facing front door in Devon takes driven rain, salt air off the estuaries and strong summer sun, and oak handles all three better than almost anything at a comparable price.",
            ],
            [
              "It is also heavy, which is part of the appeal and part of the engineering. An oak door closes with a weight that a lightweight door cannot imitate. It also means the frame, the hinges and the locking all have to be specified to carry it, which is one of the reasons an oak door is not simply a standard door in a different material.",
            ],
            [
              "This page is about the timber. For door styles, glazing, ironmongery, security and the buying process, see ",
              {
                text: "front entrance doors",
                href: "/expertise/doors/front-doors",
              },
              ".",
            ],
          ],
        },
        {
          h2: "Grain and character",
          paragraphs: [
            [
              "No two oak doors look the same, which is most of the point of choosing it. Cleaner, more consistent stock gives a calmer, more formal door; timber carrying more knots and figure gives a door with obvious character, and on a period property that is very often what people actually want.",
            ],
            [
              "Colour varies too, from pale honey through to a warmer brown, and it shifts over the first year or two as the timber settles and the finish matures. An oak door is darker at five years than at five weeks, and that is worth picturing before you choose a finish.",
            ],
            [
              "We will talk through what we are proposing at quotation stage and why, and you can ",
              { text: "see examples of our door work", href: "/gallery" },
              " to get a sense of how different oak reads once it is finished.",
            ],
          ],
          image: {
            src: "/images/doors/grand-timber-front-door.jpg",
            alt: "Oak front door showing grain and panel detail",
          },
        },
        {
          h2: "How oak moves, and what we do about it",
          paragraphs: [
            [
              "All timber moves with humidity and oak is no exception: it shrinks and swells across the grain through the year. A door built as a single slab will cup. A door built as a frame and panel lets the panels float in their grooves so they can move without splitting the rails, and an engineered construction, with a stable laminated core and solid oak faces, stays flatter still on a wide door.",
            ],
            [
              "Oak also contains tannins, which react with iron. Mild steel fixings and fittings in contact with oak will cause black staining, and tannin washing off a new oak door can mark pale masonry beneath it in the first year or so. Stainless or bronze fixings avoid the first problem; the second generally weathers out, and is worth knowing about before it happens rather than afterwards.",
            ],
          ],
        },
        {
          h2: "Oiled, stained or painted",
          paragraphs: [
            [
              "Oiled oak keeps the grain visible and warms to a deeper gold over the first year. Left unmaintained it silvers, which some people want and some people very much do not. Stained oak holds a colour and offers more UV protection. Oak can be painted, and on some period properties that is the correct answer, though it does cover the thing you paid for.",
            ],
            [
              "Realistic maintenance on an oiled door: re-oiling in the first year or two, then less often as the finish establishes. A west-facing coastal door will want it more frequently than a sheltered north-facing one. This is the main ongoing difference between oak and a painted factory finish, and it is the honest trade-off for the grain being on show.",
            ],
          ],
          image: {
            src: "/images/doors/timber-external-door.jpg",
            alt: "Oiled oak external door with visible grain",
          },
        },
        {
          h2: "Oak, Accoya or painted hardwood?",
          paragraphs: [
            [
              "Oak is not automatically the right answer, and it would be a poor page that pretended otherwise.",
            ],
            [
              "Accoya is more dimensionally stable than oak and more resistant to rot, and it takes paint extremely well. For a door that is going to be painted, and particularly for a wide or very exposed door, Accoya is often the better engineering choice: you are not paying for grain you intend to cover. That is why it is our usual recommendation for exposed positions elsewhere on the site.",
            ],
            [
              "Oak wins where the grain is the point, where the weight and the feel matter, and where the house asks for it. If you are weighing the three up, our guide to ",
              {
                text: "Accoya, oak and softwood on the Devon coast",
                href: "/blog/accoya-vs-oak-vs-softwood-devon-coast",
              },
              " goes through the comparison properly.",
            ],
          ],
        },
        {
          h2: "Oak front doors across Devon",
          paragraphs: [
            [
              "Every door is drawn, cut and finished in our workshop at Clyst St Mary, then fitted by our own team or coordinated with your builder. We work across Exeter, Exmouth, Sidmouth, Topsham and the surrounding villages.",
            ],
            [
              "If you want to talk through whether oak is the right call for your opening, ",
              { text: "request a free estimate", href: "/free-estimate" },
              " and we will come and take a look.",
            ],
          ],
        },
      ],
    },
    "bifold-doors": {
      parentSlug: "doors",
      parentLabel: "Doors",
      slug: "bifold-doors",
      h1: "Bifold Doors",
      title: "Timber Bifold Doors in Exeter & Devon",
      metaDescription:
        "Timber bifold doors handmade in our Exeter workshop. Accoya, oak and painted softwood, with slim sightlines and hardware specified for Devon weather.",
      intro:
        "Timber bifolding doors made to the width of your opening in our Exeter workshop, with the hardware and threshold detail specified for the elevation they are going into.",
      heroImage: {
        src: "/images/doors/white-bi-fold-doors.jpg",
        alt: "Timber bifold doors opening onto a garden in a Devon home",
      },
      sections: [
        {
          h2: "Why timber, for a door that moves this much",
          paragraphs: [
            [
              "A bifold set is the hardest-working external joinery in a house. Every leaf is hinged to the next one, the whole run carries its weight on a track, and the entire assembly has to stay square enough to fold and latch after years of being pushed around. That makes timber selection more consequential here than on a door that simply swings.",
            ],
            [
              "What we are looking for is stability: timber that does not move much with moisture, because movement is what turns a smooth-folding set into one that binds. Accoya is the standout for that reason and is what we would specify on an exposed elevation. Oak is heavier and beautiful and works well in the right opening. Painted softwood is the economical choice and performs perfectly adequately on a sheltered wall.",
            ],
            [
              "Our comparison of ",
              {
                text: "Accoya, oak and softwood on the Devon coast",
                href: "/blog/accoya-vs-oak-vs-softwood-devon-coast",
              },
              " goes through the trade-offs properly, and on a bifold it is the first decision rather than the last.",
            ],
          ],
        },
        {
          h2: "The hardware is most of the engineering",
          paragraphs: [
            [
              "People choose bifolds on the look of the glazing and then live with the hardware. It is the wrong way round.",
            ],
            [
              "The running gear, hinges, rollers, the track, and a locking system that has to engage across several leaves, is what gets used every time the doors are opened, and it is what fails if it was specified down to a price. We would rather fit fewer, better-made sets than compete on the cost of the ironmongery, and on a wide run it is the single place we would not economise.",
            ],
            [
              "Most sets include a traffic door: one leaf that opens on its own like a normal door, so the whole wall does not have to concertina to let somebody out. On a run that will be used daily rather than opened in summer, it is worth having.",
            ],
          ],
          image: {
            src: "/images/doors/sliding-doors.jpg",
            alt: "Large-format glazed timber doors made by Devon Joinery",
          },
        },
        {
          h2: "The threshold, and the detail that causes trouble",
          paragraphs: [
            [
              "A flush threshold, level inside and out, no upstand to step over, is what almost everybody wants, and it is the hardest detail on the whole installation to get right on a wet elevation.",
            ],
            [
              "It can be done, and it needs drainage designed in underneath rather than added afterwards. That means a conversation with whoever is building the opening, before the floor goes down. Where that is not possible, a small weathered upstand is far less trouble and far less likely to let water in during a south-westerly.",
            ],
            [
              "We would rather raise this at drawing stage than explain it afterwards, which is why it is on this page rather than in a footnote.",
            ],
          ],
        },
        {
          h2: "How wide, and when something else is better",
          paragraphs: [
            [
              "Bifolds earn their keep on wide openings. Below about two and a half metres you end up with narrow leaves, extra frame lines through a small glazed area, and a stack that eats a noticeable share of the opening you were trying to clear.",
            ],
            [
              "We would rather tell you that than sell you a set that will disappoint. For narrower openings, ",
              { text: "French doors", href: "/expertise/doors" },
              " with fixed glazed panels either side usually give more glass and a cleaner elevation for less money. Our guide to ",
              {
                text: "bifold versus French doors for a Devon extension",
                href: "/blog/bifold-vs-french-doors-devon-extension",
              },
              " sets out where the line falls and the six questions we would ask first.",
            ],
            [
              "It is also worth checking there is a return wall for the stack to sit against, and that nothing needs to go there: a radiator, a run of units, a sofa.",
            ],
          ],
        },
        {
          h2: "Glazing and sightlines",
          paragraphs: [
            [
              "The appeal of a bifold is glass, so the frame should be as slim as it can be while still doing its job. In timber that is a balance: a section slim enough to look right, deep enough to stay straight across a tall leaf and carry a double-glazed unit.",
            ],
            [
              "We make the sections to suit the leaf size rather than running one profile through every job, which is where a made-to-measure set differs from a standard one. Glazing is usually a standard double-glazed unit; where thermal performance matters more, that specification can go further.",
            ],
          ],
        },
        {
          h2: "What we need to quote",
          paragraphs: [
            [
              "The structural opening width and height, which way the wall faces and how exposed it is, whether the threshold is to be flush, which way you want the leaves to stack, and the timber and finish you have in mind. A photograph of the opening helps more than a description.",
            ],
            [
              "You can see the wider range on our ",
              { text: "doors page", href: "/expertise/doors" },
              ", and when you have the measurements, ",
              { text: "send us the details", href: "/free-estimate" },
              ".",
            ],
          ],
        },
      ],
    },
  },
  staircases: {
    "oak-staircases": {
      parentSlug: "staircases",
      parentLabel: "Staircases",
      slug: "oak-staircases",
      h1: "Oak Staircases",
      title: "Bespoke Oak Staircases in Exeter & Devon",
      metaDescription:
        "Bespoke oak staircases hand-built in Exeter. Solid and engineered oak, traditional cut-string to open-tread designs, engineered to fit your opening exactly.",
      intro:
        "Oak staircases designed, engineered and hand-built in our Exeter workshop, from traditional cut-string flights to contemporary open-tread designs.",
      heroImage: {
        src: "/images/staircases/wooden-staircase.jpg",
        alt: "Bespoke oak staircase in a Devon home",
      },
      sections: [
        {
          h2: "Why oak is the default for a staircase",
          paragraphs: [
            [
              "A staircase is the one piece of joinery in a house that every occupant touches every day, usually with their hands and their feet at the same time. That makes hardness and wear matter more than they do almost anywhere else, and it is the main practical reason oak has been the default staircase timber in this country for centuries.",
            ],
            [
              "Oak also looks better as it wears. Treads develop a sheen where feet fall and a handrail darkens where hands run, and on a well-made oak flight that reads as age rather than damage. A painted softwood tread in the same position chips and shows it.",
            ],
            [
              "It is not the only sensible answer. See the ",
              { text: "staircases overview", href: "/expertise/staircases" },
              " for painted, contemporary and mixed-timber options.",
            ],
          ],
        },
        {
          h2: "Solid oak, or engineered oak?",
          paragraphs: [
            [
              "Both have a place, and the distinction is worth understanding before you compare quotes, because it accounts for a good part of the price difference between two apparently similar staircases.",
            ],
            [
              "Solid oak is exactly that: components machined from solid stock. It is the traditional construction and it suits treads, handrails and newels, where the section is thick and the wear is heavy.",
            ],
            [
              "Engineered oak is a stable laminated core with a solid oak face. On wide components (a long string, a broad riser, a landing nosing) it has a real advantage, because it stays flat where solid stock of the same width would be more inclined to cup. Used where it belongs it is not a cost-saving compromise; used everywhere it would be.",
            ],
            [
              "Which makes sense for your staircase depends on the design and the spans involved, and the quotation will set out what we are proposing and why rather than leaving you to guess.",
            ],
          ],
          image: {
            src: "/images/staircases/staircase-in-the-process-of-manufacturing.jpg",
            alt: "Oak staircase under construction in the Devon Joinery workshop",
          },
        },
        {
          h2: "Traditional and contemporary oak",
          paragraphs: [
            [
              "At the traditional end: cut-string or closed-string flights, turned or square spindles, a shaped handrail, moulded nosings and turned newel posts. This is what most period Devon houses want, and the detailing is what makes it sit right.",
            ],
            [
              "At the contemporary end: open treads, square-section posts, glass or steel infill in place of spindles, and oak left oiled rather than stained. The timber is the same; the detailing is deliberately stripped back.",
            ],
            [
              "Oak takes both because the grain carries a plain design and does not fight an ornate one. Whichever direction you go, the balustrade is a large part of what you see and a large part of the cost. The ",
              { text: "balustrades page", href: "/expertise/balustrades" },
              " covers the options in their own right.",
            ],
          ],
          image: {
            src: "/images/staircases/winding-staircase.jpg",
            alt: "Winding oak staircase with timber balustrade",
          },
        },
        {
          h2: "Fitting an oak staircase into an old house",
          paragraphs: [
            [
              "A new build gives you a square opening, a level floor and a known floor-to-floor height. A two-hundred-year-old Devon cottage gives you none of those, and that is where a made-to-measure staircase earns its cost.",
            ],
            [
              "Building regulations set limits on rise, going, headroom and the gaps a balustrade can leave, and those limits shape what is possible in a given opening. Working out what will fit, and what it will mean for the layout at the top and bottom of the flight, is a setting-out exercise we go through with you and your builder before anything is cut. Where a project needs formal sign-off or structural input, we will say so at quotation stage and agree who is arranging it.",
            ],
          ],
        },
        {
          h2: "Finish and movement",
          paragraphs: [
            [
              "Oak is usually oiled or lacquered on a staircase rather than painted. Oil is more repairable, which matters on a surface that takes this much wear: a worn patch can be cleaned and re-oiled in place, where lacquer generally has to be sanded back and redone as a whole.",
            ],
            [
              "Expect some seasonal movement and the occasional creak. Oak shrinks and swells with humidity, and a staircase is a large assembly of components doing that together through a heating season. Good joinery accommodates it rather than preventing it, and a flight that is entirely silent in February is usually one that has not been through a winter yet.",
            ],
            [
              "If you are weighing oak against the alternatives on cost and durability, our guide to ",
              {
                text: "Accoya, oak and softwood",
                href: "/blog/accoya-vs-oak-vs-softwood-devon-coast",
              },
              " is a useful starting point, though it is written mainly with external joinery in mind.",
            ],
          ],
        },
        {
          h2: "Oak staircases across Devon",
          paragraphs: [
            [
              "Every staircase is drawn, engineered and built in our workshop at Clyst St Mary, then fitted by our own team or coordinated with your builder. We work across Exeter, Exmouth, Sidmouth, Topsham and the surrounding villages.",
            ],
            [
              "We cannot quote a staircase from a description. What we need is the opening: the floor-to-floor height, the available run and width, and what sits above and below. Send photographs and rough measurements and we will tell you what is realistic in the space, then ",
              { text: "request a free estimate", href: "/free-estimate" },
              " for a surveyed, fixed price.",
            ],
          ],
        },
      ],
    },
  },
  gates: {
    "driveway-gates": {
      parentSlug: "gates",
      parentLabel: "Gates",
      slug: "driveway-gates",
      h1: "Wooden Driveway Gates",
      title: "Wooden Driveway Gates in Exeter & Devon",
      metaDescription:
        "Bespoke wooden driveway gates made to measure in our Exeter workshop. Hardwood and softwood, hung and balanced to suit your opening and your slope.",
      intro:
        "Wooden driveway gates designed, made and hung by our own team, sized to your opening and built to stay square through a Devon winter.",
      heroImage: {
        src: "/images/gates/driveway-gates-full.jpg",
        alt: "Bespoke wooden driveway gates on a Devon property",
      },
      sections: [
        {
          h2: "Why a driveway gate is the hardest thing we make",
          paragraphs: [
            [
              "A driveway gate is the most exposed piece of joinery most properties have. It hangs in free air with nothing sheltering it, it carries its own weight on two hinges, and it is the only joinery in the house that gets pushed, leaned on and driven at. Everything that makes timber move, rain, sun, frost and wind, gets at a gate from all four sides at once.",
            ],
            [
              "That is why a driveway gate is worth having made rather than bought. An off-the-peg pair is built to a price and a standard size, and the first thing that happens on a sloping Devon driveway is that it does not fit the opening and will not swing clear of the ground. Ours are measured to the opening, the fall and the surface, which is most of the job.",
            ],
          ],
        },
        {
          h2: "Timber choice matters more here than anywhere",
          paragraphs: [
            [
              "On an internal staircase or a run of wardrobes, timber choice is largely about how it looks. On a gate it decides how often you will be repainting it and how long it will last. Oak, Iroko and Sapele all hold up well outside; softwood is cheaper and perfectly serviceable if it is properly treated and you are prepared to maintain it; Accoya is the most stable of the lot and the best choice if the gate is close to the sea.",
            ],
            [
              "We will tell you honestly what the difference is worth on your particular gate rather than steering you to the dearest option. Our guide to ",
              {
                text: "Accoya, oak and softwood",
                href: "/blog/accoya-vs-oak-vs-softwood-devon-coast",
              },
              " sets out how the three compare on movement and rot resistance, and it is written with exactly this kind of exposed external joinery in mind.",
            ],
          ],
        },
        {
          h2: "Designing a pair that suits the house",
          paragraphs: [
            [
              "A driveway gate is the first thing anyone sees of a property, and it sets an expectation before they reach the front door. A Victorian terrace, a thatched cottage and a new-build all want something different, and getting it wrong is conspicuous in a way that an internal door never is.",
            ],
            [
              "In practice the decisions are: solid or open-boarded, flat-topped or curved, vertical or horizontal boards, and how much of the drive you want to be able to see through. We will draw what we are proposing before anything is cut, so you are approving a design rather than a description. The wider range of styles is on the ",
              { text: "gates overview", href: "/expertise/gates" },
              ".",
            ],
            [
              "Height is worth thinking about early. A tall solid gate gives you privacy and takes a great deal of wind; an open-boarded gate of the same height takes far less and needs lighter ironmongery. On an exposed site that single choice can decide what is practical.",
            ],
          ],
          image: {
            src: "/images/gates/driveway-gates.jpg",
            alt: "Open-boarded wooden driveway gates in a Devon driveway",
          },
        },
        {
          h2: "Hanging, hinges and the ground",
          paragraphs: [
            [
              "A made-to-measure gate that is badly hung will drop within a year, and a well-hung gate will still be closing properly in twenty. The weight of a pair of hardwood driveway gates is considerable and it all goes through the hinges and whatever they are fixed to, so the posts or piers matter as much as the gates.",
            ],
            [
              "We look at what the gates will hang from before quoting. Existing stone piers, brick piers, timber posts and a wall of unknown construction are four different problems, and occasionally the honest answer is that what the gates hang from needs attention first. We specify the hinges and ironmongery to suit the structure they are going onto, so the fixings match the piers or posts rather than the other way round.",
            ],
          ],
        },
        {
          h2: "Driveway gates across Devon",
          paragraphs: [
            [
              "Every gate is drawn, made and finished in our workshop at Clyst St Mary, then fitted by our own team. We work across Exeter, Exmouth, Sidmouth, Topsham and the surrounding villages.",
            ],
            [
              "We cannot quote a gate from a description. What we need is the opening: the width between the piers or posts, the fall across it, what the gates will hang from, and whether there is a slope either side. Send photographs and rough measurements and we will tell you what will work in the space, then ",
              { text: "request a free estimate", href: "/free-estimate" },
              " for a surveyed, fixed price.",
            ],
          ],
        },
      ],
    },
  },
  "wardrobes-and-storage": {
    "fitted-wardrobes": {
      parentSlug: "wardrobes-and-storage",
      parentLabel: "Wardrobes & Storage",
      slug: "fitted-wardrobes",
      h1: "Fitted Wardrobes",
      title: "Fitted Wardrobes in Exeter & East Devon",
      metaDescription:
        "Made-to-measure fitted wardrobes built in our Exeter workshop for awkward eaves, chimney breasts and sloping ceilings. Designed around what you own.",
      intro:
        "Fitted wardrobes designed around the room you have and the clothes you actually own, built in our Exeter workshop and installed by our own team.",
      heroImage: {
        src: "/images/wardrobes-and-storage/wardrobe-for-homes-2.jpg",
        alt: "Bespoke fitted wardrobes in a Devon bedroom",
      },
      sections: [
        {
          h2: "What fitted actually buys you",
          paragraphs: [
            [
              "A freestanding wardrobe is a box that has to fit through a door, so it is built to a standard height and depth and it leaves dead space above it and dust behind it. A fitted wardrobe is built in the room, floor to ceiling and wall to wall, which typically gives you somewhere between a quarter and a third more usable storage in the same footprint.",
            ],
            [
              "The second thing it buys you is that the room looks finished rather than furnished. A run of fitted wardrobes reads as part of the house, in the same way a staircase or a window does, and it is one of the few pieces of joinery that estate agents reliably mention.",
            ],
          ],
        },
        {
          h2: "Awkward rooms are the point",
          paragraphs: [
            [
              "Most of our wardrobe work is in rooms where nothing off the shelf would go. Eaves bedrooms with a sloping ceiling, a chimney breast with an alcove either side of it, a bay, a room with a door that opens into the only sensible wall. These are the jobs where made-to-measure stops being a preference and becomes the only option.",
            ],
            [
              "A sloping ceiling is the common one, and it is worth knowing how it is solved: full-height hanging where the headroom allows it, shallower shelving or drawers where it does not, and the very low section given over to something you do not need to stand up in front of. The result uses the whole wall rather than stopping at the point where a square box would hit the slope.",
            ],
            [
              "Chimney breasts are the other. The two alcoves are rarely the same size as each other, which is why a matched pair of shop-bought units almost never works, and why we measure both.",
            ],
          ],
          image: {
            src: "/images/wardrobes-and-storage/wood-and-glass-storage.jpg",
            alt: "Fitted wardrobe interior with hanging rails and shelving",
          },
        },
        {
          h2: "Designing the inside, not just the doors",
          paragraphs: [
            [
              "The doors are what you see and the inside is what you use, and the inside is where a fitted wardrobe is either worth the money or is not. We start from what is going in it: how much long hanging you need against short, how many drawers, whether shoes go at the bottom or on a rack, whether anything needs to be out of a child's reach.",
            ],
            [
              "That conversation changes the design more than any aesthetic decision does. Two people with identical rooms and identical budgets routinely end up with completely different interiors, and the one who talked through their clothes gets the better wardrobe.",
            ],
            [
              "Door styles then follow the room: shaker and panelled for period houses, flat slab for contemporary ones, painted or in a timber finish. The ",
              {
                text: "wardrobes and storage overview",
                href: "/expertise/wardrobes-and-storage",
              },
              " covers the wider range, including dressing rooms and freestanding pieces.",
            ],
          ],
        },
        {
          h2: "Finish, and how it sits in the room",
          paragraphs: [
            [
              "Most fitted wardrobes are painted, because paint lets the run disappear into the wall if you want it to or stand out deliberately if you do not. Matching the existing wall colour makes a small bedroom feel larger; a contrasting colour makes the wardrobes the feature.",
            ],
            [
              "Scribing is the detail that separates a fitted wardrobe from a fitted-looking one. Walls are not flat, floors are not level and ceilings are not square, so every panel that meets the fabric of the house is cut to follow it. Done properly there is no gap and no filler line, and that is most of what you are paying for over a flat-pack run.",
            ],
          ],
        },
        {
          h2: "Fitted wardrobes across Devon",
          paragraphs: [
            [
              "Everything is designed, made and finished in our workshop at Clyst St Mary and installed by our own team, so the person fitting it has the drawings and can deal with whatever the room turns out to be. We work across Exeter, Exmouth, Sidmouth, Topsham and the surrounding villages.",
            ],
            [
              "We survey before quoting rather than working from your measurements, because the room's irregularities are exactly what the price depends on. Send photographs and the rough dimensions to start with and we will tell you what is realistic, then ",
              { text: "request a free estimate", href: "/free-estimate" },
              " for a surveyed, fixed price.",
            ],
          ],
        },
      ],
    },
  },
};

/** All {service, subservice} pairs, for generateStaticParams and the sitemap. */
export function listSubServiceParams(): {
  service: string;
  subservice: string;
}[] {
  return Object.entries(subServiceContent).flatMap(([service, children]) =>
    Object.keys(children).map((subservice) => ({ service, subservice })),
  );
}

export function getSubService(
  service: string,
  subservice: string,
): SubServiceContent | undefined {
  return subServiceContent[service]?.[subservice];
}
