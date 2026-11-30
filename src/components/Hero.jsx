import { useEffect, useState } from "react";
import { Gamepad2, Play, Star, Users } from "lucide-react";

import FeaturedGames from "./FeaturedGames";
import VideoPreview from "./VideoPreview";

const games = [
  {
    name: "Outbreak Arena",
    genre: "Survival",
    src: "/videos/hero-1.webp",
    alt: "Fighter in a red headband taking on a zombie horde",
  },
  {
    name: "Gem Rush",
    genre: "Puzzle",
    src: "/videos/hero-2.webp",
    alt: "Match-3 gem puzzle board",
  },
  {
    name: "Hexa Merge",
    genre: "Puzzle",
    src: "/videos/hero-5.webp",
    alt: "Hexa number merge puzzle",
  },
  {
    name: "Striker Pro",
    genre: "Sports",
    src: "/videos/hero-4.png",
    alt: "Soccer striker lining up a shot",
  },
  {
    name: "Night Chase",
    genre: "Horror",
    src: "/videos/hero-3.png",
    alt: "Horror chase through a wooden house",
  },
];

const stats = [
  {
    value: "20+",
    label: "Games",
    icon: <Gamepad2 className="size-5 sm:size-6 md:size-8" strokeWidth={1.75} />,
  },
  {
    value: "5M+",
    label: "Players",
    icon: <Users className="size-5 sm:size-6 md:size-8" strokeWidth={1.75} />,
  },
  {
    value: "4.7+",
    label: "Average Rating",
    icon: <Star className="size-5 sm:size-6 md:size-8" strokeWidth={1.75} />,
  },
];

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionIndex, setTransitionIndex] = useState(null);

  const current = games[activeIndex];
  const nextIndex = (activeIndex + 1) % games.length;

  const showNext = () => {
    if (transitionIndex !== null) return;
    setTransitionIndex(nextIndex);
  };

  useEffect(() => {
    if (transitionIndex === null) return undefined;
    const pending = transitionIndex;
    const id = window.setTimeout(() => {
      setActiveIndex(pending);
      setTransitionIndex(null);
    }, 850);
    return () => window.clearTimeout(id);
  }, [transitionIndex]);

  return (
    <>
      <section
        id="hero"
        className="relative mt-16 flex w-full overflow-hidden bg-[#243443] md:min-h-[42dvh]"
      >
        <div className="flex w-full flex-col md:min-h-[42dvh] md:flex-row md:items-stretch">
          <div className="hero-copy site-gutter relative z-20 flex w-full shrink-0 flex-col justify-center py-4 md:w-[42%] md:max-w-[36rem] md:py-6 md:pr-8">
            <p className="font-general text-[10px] uppercase tracking-[0.22em] text-white sm:text-[11px] md:text-xs md:tracking-[0.28em]">
              Game development studio
            </p>

            <h1 className="special-font mt-1.5 whitespace-nowrap font-zentry text-[1.2rem] uppercase leading-[.9] text-white sm:text-[1.7rem] md:mt-2 md:text-[2rem] lg:text-[2.45rem] xl:text-[3rem]">
              We cre<b>a</b>te w<b>o</b>rlds.
            </h1>
            <p className="hero-orange special-font mt-1 whitespace-nowrap font-zentry text-[1.2rem] uppercase leading-[.9] sm:text-[1.7rem] md:mt-1.5 md:text-[2rem] lg:text-[2.45rem] xl:text-[3rem]">
              You play the legend.
            </p>

            <p className="mt-2 max-w-sm font-robert-regular text-xs text-white/80 sm:mt-3 sm:text-sm md:text-base">
              We design, build and ship high-quality games for mobile and beyond.
            </p>

            <div className="mt-3 flex flex-col items-start gap-2 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => scrollTo("featured-games")}
                className="hero-btn-orange inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 font-general text-[10px] text-white transition hover:brightness-110 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs md:px-5 md:py-3 md:text-sm"
              >
                <Gamepad2 className="size-3.5 sm:size-4 md:size-5" strokeWidth={2} />
                Explore Our Games
              </button>
              <button
                type="button"
                onClick={() => scrollTo("studio")}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-[#121a22]/80 px-3 py-2 font-general text-[10px] text-white transition hover:border-white/50 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs md:px-5 md:py-3 md:text-sm"
              >
                <Play className="size-3 fill-current sm:size-3.5 md:size-4" strokeWidth={0} />
                Our Studio
              </button>
            </div>

            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 sm:mt-5 sm:gap-x-8 sm:gap-y-3">
              {stats.map((stat) => (
                <li key={stat.label} className="flex items-center gap-2 text-white sm:gap-3">
                  <span className="text-mist">{stat.icon}</span>
                  <span>
                    <span className="block font-robert-medium text-sm leading-none text-white sm:text-lg md:text-xl">{stat.value}</span>
                    <span className="mt-0.5 block font-robert-regular text-[10px] text-mist/70 sm:mt-1 sm:text-xs">{stat.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-52 w-full flex-1 md:min-h-0">
            <img
              src={current.src}
              alt={current.alt}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-center"
            />

            {transitionIndex !== null && (
              <img
                src={games[transitionIndex].src}
                alt=""
                className="hero-slide-in absolute inset-0 z-20 size-full object-cover object-center"
              />
            )}

            <div className="hero-image-fade pointer-events-none absolute inset-0 z-10" />

            <div
              className="group absolute-center z-30 size-64 cursor-pointer overflow-hidden rounded-lg"
              onClick={showNext}
            >
              <VideoPreview>
                <div className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in group-hover:scale-100 group-hover:opacity-100">
                  <img
                    src={games[nextIndex].src}
                    alt="Preview of the next game"
                    className="size-64 origin-center object-cover object-center"
                  />
                </div>
              </VideoPreview>
            </div>

            <button
              type="button"
              aria-label="Show the next game"
              onClick={showNext}
              disabled={transitionIndex !== null}
              className="absolute inset-0 z-20 cursor-pointer disabled:cursor-default"
            />
          </div>
        </div>
      </section>

      <FeaturedGames
        games={games}
        activeIndex={activeIndex}
        onSelect={(index) => {
          if (transitionIndex !== null || index === activeIndex) return;
          setTransitionIndex(index);
        }}
      />
    </>
  );
};

export default Hero;
