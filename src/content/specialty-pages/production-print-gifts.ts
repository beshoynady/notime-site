/**
 * Print & Gifts' structure: its hero, printed in front of you, and one stage per service (the copy
 * is in the messages). Each stage is a workshop photo in its natural colours (mood imagery, D202);
 * `work` is a real piece of NO TIME's, shown on the table in front of it. All the pieces on the
 * table are in `pages/production-print-gifts-pieces.tsx`.
 */
import type { Blur, SpecialtyPage } from ".";
import { ai, photo } from "./media";

/** A workshop photo, with its tiny blurred copy (24px webp), shown until it loads. */
const scene = (name: string, blur: Blur) => ({ scene: ai(`pt-${name}`), blur });

/** A real piece from the client's own designs or the company profile. */
const work = (name: string) => `/images/work/${name}.webp`;

/** A cut-out with its size. */
const cut = (name: string, width: number, height: number) => ({ src: ai(`pt-${name}`), width, height });

/** Corporate gifts, a staff recognition day: what lies on the table. */
export const GIFT_CUTS = {
  notebook: cut("notebook", 356, 526),
  bottle: cut("bottle", 178, 556),
  dates: cut("dates", 220, 220),
  mug: cut("mug", 304, 280),
  medal: cut("medal", 168, 339),
};

/** Merchandise, an event crew: what hangs from the rail. */
export const WEAR_CUTS = {
  ivory: cut("shirt", 730, 914),
  navy: cut("shirt-navy", 438, 548),
  orange: cut("shirt-orange", 438, 548),
  teal: cut("shirt-teal", 438, 548),
  cap: cut("cap-teal", 328, 159),
  tote: cut("tote-plain", 204, 334),
  bottle: cut("bottle", 178, 556),
  squeegee: cut("squeegee", 448, 206),
};

/** Stands, a property show: the workshop, and the finished stand among its visitors. */
export const STAND_PHOTOS = { workshop: photo("pt-workshop", "42% 50%"), hall: photo("pt-hall", "45% 50%") };

/** NO TIME's own pieces, each beside the service it belongs to; the only pictures marked as our work. */
export const OUR_PIECES = {
  packaging: [work("print/awards-box")],
  gifts: [work("print/set-box"), work("print/gift-set")],
  merchandise: [work("print/cap-plate"), work("print/gift-bag")],
  fabrication: [work("smith-gulf/smith-gulf-1")],
};

export const printGifts: SpecialtyPage = {
  slug: "production-print-gifts",
  film: {
    kind: "print-live",
    atelier: ai("pt-atelier"),
    blur: "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAAAwBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBOgMZFVWfrgRiKWreJBmIAA/NghdZTdttfE4RdefYKKDLuqn1ygslRibjsU7yXlSpRQwn+7Fyoyxq0KE5LrTDcGyUkwRMXUrdIXwKlMySenDH6mJjtkFk70uHCwi4nQzz9U5NgYncntT77RfxqUaID1gBntjdGX8elyOi83zd0bCIjyECxsNB0EoIsjUjG3VT8CQAA=",
    pieces: {
      shirt: ai("pt-shirt"),
      squeegee: ai("pt-squeegee"),
      cap: ai("pt-cap-brown"),
      medal: ai("pt-medal"),
      cards: ai("pt-cards"),
      bag: ai("pt-bag"),
      box: ai("pt-box"),
      mug: ai("pt-mug"),
    },
  },
  stories: [
    {
      anchor: "printing",
      stage: {
        ...scene(
          "printing",
          "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAACQBACdASoYAA0APtFUo0uoJKMhsAgBABoJZQATwBQei8+37QDLQmwlT82JfwAA/rQqD4E9f/iNTqgdFUWyDpH8HqvAVU+uNxidaGgYt5xh8s60dgoEnU0nqIzfCLYNaIbziWSDLHNauci0V0jl922sVnqv1Ifz98XfRnkcLlS3NwRpcuDYHOj+i4FTYvpS2lf1NDmYPo+0niDU7pioCFXtP8AAAA==",
        ),
      },
    },
    {
      anchor: "packaging",
      stage: {
        ...scene(
          "packaging",
          "data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAADwAwCdASoYAA0APtFUo0uoJKMhsAgBABoJagCdAYuQl1On0IDexz+AAP7rhhJznNIr0KjXw5lhemz0t0Lj+yWQWSmLI/XLyPQx9AiLERbp/miPfG0uPAPKXCxspreWwnl3IhI6LuJBZ6c/cFr85ZN5F/HjBtvjyAMkFG1lJTmp6e5b3VNPIfA5GZ+dLp6IUJ0+wMd0U33dlUqEcdF3I4BuuXAaT/xZ17zo6mwA",
        ),
        // TODO: replace placeholder (the design picture) with a photo of the piece itself, when the client sends one.
        work: work("print/set-box"),
      },
    },
    {
      anchor: "gifts",
      stage: {
        ...scene(
          "gifts",
          "data:image/webp;base64,UklGRtgAAABXRUJQVlA4IMwAAADQBACdASoYAA0APtFUo0uoJKMhsAgBABoJZACdIDZgqxSs/pBKktAXjYdbcLymAAD441VCnJSNeggKVHQm4Zu+M/12lyz16jI+kn2stmpjKu9sYSi8g3H/WtLkhuT4sy/c22YxQmZ4Nf5wQWoiEX8LF8g1NNFQksSBo9g+iXqt2xGD63i+ia1q+N4LF502gSxjnFD/yhQzgIDO0tqV9288ZiqHreXsjRe9eiTPkKuS11W33Kgk9ZmXgTlM9TyljGnEWrfSFuWuSYEEAAA=",
        ),
        // TODO: replace placeholder (the design picture) with a photo of the piece itself, when the client sends one.
        work: work("print/gift-set"),
      },
    },
    {
      anchor: "merchandise",
      stage: {
        ...scene(
          "merch",
          "data:image/webp;base64,UklGRuAAAABXRUJQVlA4INQAAAAwBQCdASoYAA0APtFUo0uoJKMhsAgBABoJbACdMoKOPFEA5USHXx8RBzXiIlfeNYKaAAD+4nrj+AUmLC4kqPTh+dYLVMha0aCIbMf0gITWzAuwfRtXlOBFDVvG1ht4peVYf6fH8DYBzNltYMlWHpVqx6TWkgm1YGD2wOR7ZYfIKQYBH53OU2o/Yq+DQLD2T/v37hfU1uppfvgsHz6CsrZvH2W6ff3BQSzVjJEXOgfm1TfXTpEu9KDALJsKmEhCC5EvkARGrf5tdaTlbvDpi3hdJvAAAA==",
        ),
        // TODO: replace placeholder (the design picture) with a photo of the piece itself, when the client sends one.
        work: work("print/cap-horses"),
      },
    },
    {
      anchor: "fabrication",
      stage: {
        ...scene(
          "stand",
          "data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAABQBACdASoYAA0APtFUo0uoJKMhsAgBABoJbACdDBOyI4F5V/vB5nnRsEWoAP7N9V1eqznsCVkrQI9AOVzthCVE67SylU0i11SWiNdLWRv20mQwmKi/7uQKtsDIidQfO04gohkS3djVfa23WlrXj0gc7Krh+LfZTTcg9eDZLxcPb9jrzdQu8epp/PmsHf1dt72fFh8vEPblWB/kq764n3UHvh10+ldo/lnb2BukZU8B+soFpss/vMqkyhB3h3G14dSn5j/8eT6nr83hkz3AAA==",
        ),
        work: work("smith-gulf/smith-gulf-1"),
      },
    },
    {
      anchor: "print-ordering",
      stage: {
        ...scene(
          "order",
          "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAAAwBACdASoYAA0APtFUo0uoJKMhsAgBABoJQBOgMXDRIAspe23S7Vy/nAAA/sHTnrgmT17F1ywJIESqpeRH2RUcvT0Y+kPjjJx0tUt7ZGFsDddn3lVa9XlTY8T2At+13zIGmlWdfmAOPORSkhQbqlRbgYWdJNOPiUO9Mt+eUuQpSXsQ2Rco5sNhtUPFce53kPu/OOMAoM06iitNbx1tbO2nIunoWTbIiq+y9bVuARrKmJrPK27fWSSY1zQjc8AA",
        ),
      },
    },
  ],
  // Far behind the hero and "the way", blurred and faint.
  ground: [
    { src: ai("pt-bag"), start: "44%", top: "86%", width: "7%", depth: 4, wideOnly: true },
    { src: ai("pt-medal"), start: "3%", top: "80%", width: "5%", depth: 6 },
  ],
};
