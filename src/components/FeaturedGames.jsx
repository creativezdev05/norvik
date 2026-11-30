const FeaturedGames = ({ games, activeIndex, onSelect }) => {
  return (
    <section id="featured-games" className="relative scroll-mt-20 bg-[#1a2430] py-6 md:py-8">
      <div className="site-gutter">
        <h2 className="special-font mb-5 font-zentry text-3xl uppercase leading-[.9] text-white sm:text-4xl md:text-5xl">
          Feat<b>u</b>red games
        </h2>

        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {games.map((game, index) => {
            const selected = index === activeIndex;

            return (
              <button
                key={game.name}
                type="button"
                onClick={() => onSelect(index)}
                aria-pressed={selected}
                className={`group relative w-full overflow-hidden rounded-xl text-left transition duration-300 ${
                  selected ? "featured-game-selected z-10" : "ring-1 ring-inset ring-white/10 hover:ring-white/25"
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-navy-deep">
                  <img
                    src={game.src}
                    alt={game.name}
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="font-general text-[10px] uppercase tracking-[0.18em] text-white/60">
                      {game.genre}
                    </p>
                    <p className="mt-1 font-robert-medium text-sm text-white sm:text-base">
                      {game.name}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedGames;
