import React, { memo, useEffect, useState } from "react";
import {
  ArrowRight,
  Car,
  ChevronLeft,
  ChevronRight,
  Facebook,
  FlameKindling,
  Heart,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Mountain,
  PawPrint,
  Phone,
  Salad,
  Star,
  Sun,
  Trees,
  Waves,
  Wifi,
  X
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";

const images = {
  heroPoster: "/media/optimized/hero-poster-1440.webp",
  about: "/media/optimized/forest-lounge-1280.webp",
  cove: "/media/optimized/riverside-escape-1280.webp",
  cabin: "/media/optimized/forest-cabin-1280.webp",
  suite: "/media/optimized/premium-bedroom-1280.webp"
};

const videos = {
  heroDesktop: "/media/optimized/hero-sunrise-1080-lite.mp4",
  heroMobile: "/media/optimized/hero-sunrise-mobile-lite.mp4"
};

const asset = (slug, width, height) => ({
  src: `/media/optimized/${slug}-1280.webp`,
  srcSet: `/media/optimized/${slug}-720.webp 720w, /media/optimized/${slug}-1280.webp 1280w`,
  width,
  height
});

const imageAssets = {
  forestLounge: asset("forest-lounge", 1280, 854),
  poolDeck: asset("pool-deck", 1280, 1706),
  riversideEscape: asset("riverside-escape", 1280, 1706),
  forestCabin: asset("forest-cabin", 1280, 854),
  premiumBedroom: asset("premium-bedroom", 1280, 854),
  natureTrails: asset("nature-trails", 1280, 1920),
  campfireNights: asset("campfire-nights", 1280, 1920),
  mountainEvening: asset("mountain-evening", 1280, 856),
  localFood: asset("local-food", 1280, 1920),
  sunriseSpots: asset("sunrise-spots", 1280, 856),
  trekking: asset("trekking", 1280, 854),
  waterfalls: asset("waterfalls", 1280, 1920)
};

const gallery = [
  ["Forest arrival lounge", imageAssets.forestLounge],
  ["Sunlit pool deck", imageAssets.poolDeck],
  ["Riverside escape", imageAssets.riversideEscape],
  ["Cozy forest cabin", imageAssets.forestCabin],
  ["Premium bedroom", imageAssets.premiumBedroom],
  ["Bonfire night", imageAssets.campfireNights],
  ["Sunrise viewpoints", imageAssets.sunriseSpots],
  ["Hidden waterfalls", imageAssets.waterfalls]
];

const rooms = [
  {
    title: "Forest Canopy Cottage",
    image: imageAssets.forestCabin,
    description: "A private wood-lined cottage wrapped in old trees and morning birdsong.",
    features: ["King bed", "Private deck", "Outdoor shower"],
    price: "Rs. 8,500"
  },
  {
    title: "Valley View Suite",
    image: imageAssets.premiumBedroom,
    description: "A serene suite with cinematic valley views and a deep soaking bath.",
    features: ["Panoramic view", "Bathtub", "Breakfast included"],
    price: "Rs. 12,000"
  },
  {
    title: "Riverside Hideaway",
    image: imageAssets.riversideEscape,
    description: "A quiet retreat near flowing water, ideal for slow weekends and long conversations.",
    features: ["River walk", "Fireplace", "Pet friendly"],
    price: "Rs. 10,500"
  }
];

const amenities = [
  [Mountain, "Mountain View"],
  [Wifi, "Free WiFi"],
  [FlameKindling, "Bonfire"],
  [Trees, "Nature Walks"],
  [Car, "Parking"],
  [Salad, "Restaurant"],
  [PawPrint, "Pet Friendly"],
  [Waves, "Swimming Area"],
  [Sun, "Sunrise View"]
];

const experiences = [
  ["Trekking", "Guided ridge walks through shaded forest paths.", imageAssets.trekking],
  ["Campfire Nights", "Slow evenings with warm drinks, stories, and stars.", imageAssets.campfireNights],
  ["Waterfalls", "Seasonal waterfall visits a short scenic drive away.", imageAssets.waterfalls],
  ["Local Food", "Regional meals made with fresh nearby produce.", imageAssets.localFood]
];

const testimonials = [
  ["Aarav Mehta", "The stay felt deeply peaceful without losing the comfort of a boutique resort.", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"],
  ["Nisha Rao", "Every corner felt intentional. The views, food, bonfire, and staff were wonderful.", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"],
  ["Kabir Sen", "A polished luxury escape with the softness of nature all around it.", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80"]
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 }
};

const OptimizedImage = memo(function OptimizedImage({ image, alt, className = "", loading = "lazy", sizes = "100vw", ...props }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      {...props}
    />
  );
});

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, text, light = false }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.32em] ${light ? "text-sage" : "text-clay"}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-4xl font-semibold leading-[1.1] md:text-6xl ${light ? "text-linen" : "text-forest"}`}>
        {title}
      </h2>
      {text && <p className={`mx-auto mt-6 max-w-2xl text-lg leading-relaxed ${light ? "text-cream/75" : "text-forest/68"}`}>{text}</p>}
    </Reveal>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = ["About", "Stays", "Gallery", "Amenities", "Location", "Contact"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-4 lg:px-8 lg:py-4">
      <nav
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 shadow-soft transition duration-500 sm:h-16 sm:px-4 lg:h-[4.4rem] lg:px-6 ${
          scrolled
            ? "border-white/18 bg-[rgba(243,238,228,0.86)] text-forest backdrop-blur-md"
            : "border-white/16 bg-[rgba(16,27,21,0.26)] text-linen backdrop-blur-lg"
        }`}
      >
        <a href="#home" className="flex min-h-11 items-center gap-3 text-left">
          <span className={`grid size-8 place-items-center rounded-full border text-[10px] transition duration-500 sm:size-9 ${scrolled ? "border-forest/15 bg-forest/6 text-forest" : "border-white/18 bg-white/10 text-linen"}`}>
            W
          </span>
          <span className="flex flex-col">
            <span className="font-display text-base font-semibold leading-none tracking-[0.02em] sm:text-lg">Wander Nature Stay</span>
            <span className={`hidden text-[10px] uppercase tracking-[0.26em] lg:block ${scrolled ? "text-forest/45" : "text-cream/62"}`}>Luxury eco retreat</span>
          </span>
        </a>
        <div className={`hidden items-center gap-8 text-[13px] font-medium lg:flex ${scrolled ? "text-forest/72" : "text-linen/82"}`}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`group relative py-3 transition ${scrolled ? "hover:text-forest" : "hover:text-white"}`}
            >
              {link}
              <span className={`absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${scrolled ? "bg-forest/60" : "bg-linen/75"}`} />
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 lg:inline-flex lg:items-center lg:justify-center ${
            scrolled ? "bg-forest text-linen hover:bg-moss" : "bg-linen/92 text-forest hover:bg-white"
          }`}
        >
          Reserve
        </a>
        <button
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className={`grid size-10 shrink-0 place-items-center rounded-full transition duration-300 lg:hidden ${
            scrolled ? "bg-forest/8" : "bg-white/12"
          }`}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="relative block h-4 w-5">
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className={`absolute left-0 top-0 h-[1.5px] w-5 rounded-full ${scrolled ? "bg-forest" : "bg-linen"}`}
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className={`absolute left-0 top-[7px] h-[1.5px] w-5 rounded-full ${scrolled ? "bg-forest" : "bg-linen"}`}
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className={`absolute left-0 top-[14px] h-[1.5px] w-5 rounded-full ${scrolled ? "bg-forest" : "bg-linen"}`}
            />
          </span>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex min-h-dvh flex-col overflow-hidden bg-[#14211a] p-5 text-linen lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(168,181,155,0.18),transparent_26%),radial-gradient(circle_at_82%_20%,rgba(183,121,85,0.16),transparent_24%),linear-gradient(180deg,rgba(8,13,10,0.28),rgba(20,33,26,0.96))]" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-display text-xl font-semibold">Wander Nature Stay</span>
              <button aria-label="Close navigation menu" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/8 backdrop-blur-md" onClick={() => setOpen(false)}>
                <X />
              </button>
            </div>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } }
              }}
              className="relative z-10 grid flex-1 place-content-center gap-7 text-center font-display text-4xl font-semibold"
            >
              {links.map((link) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                  className="flex min-h-12 items-center justify-center"
                  onClick={() => setOpen(false)}
                >
                  {link}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 96]);
  const [parallax, setParallax] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setParallax(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <section id="home" className="relative min-h-dvh overflow-hidden bg-forest text-linen">
      <div
        className={`absolute inset-0 bg-cover bg-center warm-grade transition-opacity duration-500 ${
          videoReady ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url(${images.heroPoster})` }}
        aria-hidden="true"
      />
      <motion.video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        poster={images.heroPoster}
        onLoadedData={() => setVideoReady(true)}
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 h-full w-full object-cover warm-grade transition-opacity duration-500 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
        style={parallax ? { y, scale: 1.06 } : { scale: 1.01 }}
      >
        <source src={videos.heroMobile} type="video/mp4" media="(max-width: 767px)" />
        <source src={videos.heroDesktop} type="video/mp4" />
      </motion.video>
      <div className="absolute inset-0 cinematic-overlay z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,10,0.45)_0%,rgba(10,18,15,0.35)_18%,rgba(12,20,17,0.65)_52%,rgba(16,28,22,0.95)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(212,170,111,0.18),transparent_32%),radial-gradient(circle_at_16%_18%,rgba(168,181,155,0.14),transparent_22%)]" />
      <div className="relative z-10 flex min-h-dvh items-center px-4 pb-24 pt-28 sm:px-5 sm:pt-32 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-7xl"
        >
          <p className="mb-4 max-w-full text-[11px] font-semibold uppercase leading-5 tracking-[0.28em] text-[#d8c69f] sm:mb-5 sm:tracking-[0.36em]">Boutique eco-retreat</p>
          <h1 className="max-w-5xl text-balance font-display text-[clamp(2.85rem,13vw,5.95rem)] font-semibold leading-[0.95] text-white md:text-[clamp(4.5rem,10vw,7rem)] lg:text-[7.8rem]">
            Wander Nature Stay
          </h1>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,7vw,2.65rem)] leading-tight text-[#f1e6d3] sm:mt-5 lg:text-[3rem]">
            Escape Into Nature
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#f7efe2]/84 sm:text-base md:text-lg md:leading-8">
            Experience peaceful stays surrounded by nature, comfort, and unforgettable views.
          </p>
          <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:gap-4 lg:mt-10">
            <a href="#contact" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#f4e9d7] px-6 py-3.5 text-sm font-semibold text-forest shadow-[0_12px_28px_rgba(10,15,12,0.14)] transition duration-200 hover:-translate-y-0.5 hover:bg-white sm:px-7 sm:py-4 sm:text-base">
              Book Your Stay <ArrowRight className="transition group-hover:translate-x-1" size={18} />
            </a>
            <a href="#stays" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/28 bg-white/8 px-6 py-3.5 text-sm font-semibold text-linen shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-white/14 sm:px-7 sm:py-4 sm:text-base lg:backdrop-blur-sm">
              Explore Property
            </a>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.24em] text-cream/70 sm:bottom-8 sm:text-xs">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2.4, repeat: Infinity }} className="mx-auto mb-2 h-8 w-px bg-cream/55 sm:mb-3 sm:h-11" />
        Scroll
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-linen px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <div className="relative group overflow-hidden rounded-[2rem] shadow-soft">
            <OptimizedImage image={imageAssets.forestLounge} alt="Warm boutique resort suite opening to nature" sizes="(min-width: 1024px) 48vw, 100vw" className="h-[500px] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.025] warm-grade md:h-[620px]" />
            <div className="absolute inset-0 bg-forest/12 mix-blend-multiply transition duration-500 group-hover:bg-transparent" />
            <div className="absolute -bottom-8 right-8 rounded-[1.5rem] bg-forest p-8 text-linen shadow-soft z-10">
              <p className="font-display text-5xl">4.9</p>
              <p className="text-sm font-semibold uppercase tracking-widest text-cream/60">Guest rating</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.4em] text-clay/80">Our Story</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.15] text-forest md:text-6xl">
            Built for slower mornings and deeper breaths.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-forest/75">
            Wander Nature Stay blends refined comfort with the quiet rhythm of the outdoors. Wake to filtered mountain light, eat fresh local meals, and return to warm rooms designed for rest.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-forest/75">
            Every detail is curated to feel calm and grounded, from the natural textures to intimate bonfire evenings under open skies.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["2.8k+", "Guests Hosted"],
              ["18+", "Scenic Views"],
              ["35+", "Nature Experiences"]
            ].map(([num, label]) => (
              <div key={label} className="rounded-3xl bg-cream p-5 text-center shadow-soft sm:text-left">
                <p className="font-display text-3xl font-semibold text-forest md:text-4xl">{num}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase leading-5 tracking-wide text-forest/55">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stays() {
  return (
    <section id="stays" className="scroll-mt-24 bg-forest px-5 py-24 md:py-32">
      <SectionHeading
        light
        eyebrow="Stay Experience"
        title="Private sanctuaries with a front-row seat to nature."
        text="Choose between forest cottages, valley suites, and riverside hideaways designed for unhurried luxury."
      />
      <div className="mx-auto mt-16 grid max-w-7xl gap-7 lg:grid-cols-3">
        {rooms.map((room, index) => (
          <Reveal key={room.title} delay={index * 0.08}>
            <article className="group overflow-hidden rounded-[1.5rem] bg-white/8 p-3 text-linen shadow-soft ring-1 ring-white/10">
              <div className="relative h-80 overflow-hidden rounded-[1.45rem]">
                <OptimizedImage image={room.image} alt={room.title} sizes="(min-width: 1024px) 31vw, 100vw" className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.035] warm-grade" />
                <div className="absolute inset-0 bg-forest/18 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-forest/50 p-4 backdrop-blur-sm z-10">
                  <p className="font-display text-3xl">{room.price}</p>
                  <p className="text-sm text-cream/75">per night</p>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-3xl font-semibold">{room.title}</h3>
                <p className="mt-3 min-h-16 leading-7 text-cream/72">{room.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {room.features.map((feature) => (
                    <span key={feature} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-cream/80">
                      {feature}
                    </span>
                  ))}
                </div>
                <a href="#contact" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-linen px-5 py-3 font-semibold text-forest transition hover:bg-sage">
                  Book Now <ArrowRight size={17} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const visibleGallery = gallery.slice(0, visibleCount);

  return (
    <section id="gallery" className="scroll-mt-24 bg-linen px-5 py-24 md:py-32">
      <SectionHeading
        eyebrow="Gallery"
        title="Moments that feel quiet, cinematic, and completely yours."
        text="A glimpse of forest mornings, warm interiors, water, stone, and open-air evenings."
      />
      <div className="masonry mx-auto mt-16 max-w-7xl">
        {visibleGallery.map(([alt, image], index) => (
          <Reveal key={`${image.src}-${index}`} delay={(index % 3) * 0.04} className="masonry-item">
            <button
                aria-label={`Preview ${alt}`}
                onClick={() => setActive({ alt, image })}
                className="group relative block w-full overflow-hidden rounded-[1.25rem] bg-forest text-left shadow-soft contain-paint"
              >
                <OptimizedImage
                  image={image}
                  alt={alt}
                  loading="lazy"
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                  className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] warm-grade ${
                    index % 3 === 0 ? "h-96" : index % 3 === 1 ? "h-72" : "h-[30rem]"
                  }`}
                />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/78 via-forest/18 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-display text-xl text-linen">{alt}</p>
                <div className="mt-2 h-px w-8 bg-sage/60" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      {visibleCount < gallery.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount(gallery.length)}
            className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-linen transition duration-200 hover:bg-moss"
          >
            View More Moments
          </button>
        </div>
      )}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] grid place-items-center bg-forest/90 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <button aria-label="Close image preview" className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/12 text-white">
              <X />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={active.image.src}
              srcSet={active.image.srcSet}
              sizes="90vw"
              width={active.image.width}
              height={active.image.height}
              alt={active.alt}
              decoding="async"
              className="max-h-[86vh] w-full max-w-5xl rounded-[1.5rem] object-contain shadow-soft"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Amenities() {
  return (
    <section id="amenities" className="relative scroll-mt-24 overflow-hidden bg-cream px-5 py-24 md:py-32">
      <SectionHeading eyebrow="Amenities" title="Everything essential, nothing excessive." text="Modern comforts sit lightly beside the landscape, supporting rest without interrupting the view." />
      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-9">
        {amenities.map(([Icon, label], index) => (
          <Reveal key={label} delay={(index % 5) * 0.04}>
            <div className="group grid min-h-36 place-items-center rounded-2xl bg-linen p-4 text-center shadow-soft transition duration-200 hover:-translate-y-1 hover:bg-forest hover:text-linen">
              <Icon className="mb-4 text-clay transition group-hover:text-sage" />
              <p className="text-sm font-semibold">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experiences() {
  return (
    <section className="bg-linen px-5 py-24 md:py-32">
      <SectionHeading eyebrow="Nearby Experiences" title="A landscape made for gentle adventure." text="Step out for trails, waterfalls, local meals, and luminous sunrise points within easy reach." />
      <div className="mx-auto mt-14 flex max-w-7xl snap-x gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {experiences.map(([title, text, image], index) => (
          <Reveal key={title} delay={(index % 3) * 0.05} className="min-w-[82vw] snap-start sm:min-w-[23rem] lg:min-w-0">
            <article className="group overflow-hidden rounded-[1.5rem] bg-cream shadow-soft contain-paint">
              <div className="relative h-72 overflow-hidden">
                <OptimizedImage image={image} alt={title} sizes="(min-width: 1024px) 31vw, 82vw" className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.035] warm-grade" />
                <div className="absolute inset-0 bg-forest/18 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
              </div>
              <div className="p-8">
                <h3 className="font-display text-3xl font-semibold text-forest">{title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-forest/65">{text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 4500);
    return () => window.clearInterval(id);
  }, []);

  const active = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-forest px-5 py-24 text-linen md:py-32">
      <OptimizedImage image={imageAssets.forestCabin} alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-12 mix-blend-luminosity" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-forest via-transparent to-forest opacity-60" />
      <SectionHeading light eyebrow="Guest Words" title="Warm stories from people who came here to pause." />
      <Reveal className="mx-auto mt-14 max-w-4xl">
        <div className="glass rounded-[2rem] p-7 md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={active[0]} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.45 }}>
              <div className="mb-6 flex gap-1 text-clay">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={19} fill="currentColor" />
                ))}
              </div>
              <p className="font-display text-3xl leading-snug md:text-5xl">“{active[1]}”</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={active[2]} alt={active[0]} loading="lazy" className="size-14 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{active[0]}</p>
                  <p className="text-sm text-cream/62">Verified guest</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex gap-3">
            <button aria-label="Previous testimonial" className="grid size-11 place-items-center rounded-full bg-white/10" onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)}>
              <ChevronLeft size={19} />
            </button>
            <button aria-label="Next testimonial" className="grid size-11 place-items-center rounded-full bg-white/10" onClick={() => setIndex((index + 1) % testimonials.length)}>
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="scroll-mt-24 bg-linen px-5 py-24 md:py-32">
      <SectionHeading eyebrow="Location" title="Close to nature, easy to reach." text="Set near forest trails and scenic viewpoints, with simple road access and warm arrival support." />
      <div className="mx-auto mt-14 grid max-w-7xl gap-7 lg:grid-cols-[1.25fr_0.75fr]">
        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] shadow-soft">
            <iframe
              title="Wander Nature Stay map"
              src="https://www.google.com/maps?q=Coorg%20Karnataka&output=embed"
              className="h-[460px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-4">
            {[
              ["Forest Trail Gate", "8 min"],
              ["Sunrise View Point", "14 min"],
              ["Waterfall Road", "22 min"],
              ["Town Market", "18 min"]
            ].map(([place, time]) => (
              <div key={place} className="flex items-center justify-between rounded-3xl bg-cream p-5 shadow-soft">
                <span className="font-semibold text-forest">{place}</span>
                <span className="rounded-full bg-linen px-4 py-2 text-sm font-semibold text-clay">{time}</span>
              </div>
            ))}
            <div className="rounded-3xl bg-forest p-6 text-linen shadow-soft">
              <h3 className="font-display text-3xl">How to Reach</h3>
              <p className="mt-3 leading-7 text-cream/72">
                Our team shares a live pin after booking. Private cab pickup can be arranged from the nearest airport, railway station, or town center.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-forest px-5 py-24 text-linen md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(168,181,155,0.26),transparent_32%),radial-gradient(circle_at_80%_70%,rgba(183,121,85,0.22),transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-sage">Reserve Your Escape</p>
          <h2 className="font-display text-5xl font-semibold leading-tight md:text-7xl">Ready for a quieter kind of luxury?</h2>
          <p className="mt-6 max-w-xl leading-8 text-cream/75">
            Send an inquiry and our stay curator will help you choose the right room, dates, meals, and experiences.
          </p>
          <div className="mt-8 grid gap-4 text-cream/82">
            <a href="tel:+919876543210" className="flex min-h-11 items-center gap-3 transition hover:text-white"><Phone size={18} /> +91 98765 43210</a>
            <a href="mailto:hello@wandernaturestay.com" className="flex min-h-11 items-center gap-3 transition hover:text-white"><Mail size={18} /> hello@wandernaturestay.com</a>
            <span className="flex min-h-11 items-center gap-3"><MapPin size={18} /> Hillside Forest Road, Coorg</span>
          </div>
          <a
            href="https://wa.me/919876543210?text=Hi%20Wander%20Nature%20Stay%2C%20I%20would%20like%20to%20book%20a%20stay."
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 font-semibold text-forest transition hover:brightness-110"
          >
            WhatsApp Booking <ArrowRight size={18} />
          </a>
        </Reveal>
        <Reveal delay={0.12}>
          <form className="glass rounded-[2rem] p-5 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input aria-label="Your name" className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-cream/45 focus:border-sage" placeholder="Your name" />
              <input aria-label="Phone number" className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-cream/45 focus:border-sage" placeholder="Phone number" />
              <input aria-label="Check-in date" className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-cream/45 focus:border-sage" placeholder="Check-in date" />
              <input aria-label="Guests" className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-cream/45 focus:border-sage" placeholder="Guests" />
            </div>
            <textarea aria-label="Stay inquiry message" className="mt-4 min-h-36 w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-cream/45 focus:border-sage" placeholder="Tell us what kind of stay you are imagining" />
            <button type="button" className="mt-4 inline-flex w-full items-center justify-center gap-3 rounded-full bg-linen px-7 py-4 font-semibold text-forest transition hover:bg-sage">
              Send Inquiry <ArrowRight size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d1611] px-5 py-10 text-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-3xl">Wander Nature Stay</p>
          <p className="mt-2 text-sm text-cream/55">Designed by Zenvy Design Lab</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm text-cream/70 sm:gap-3">
          {["About", "Stays", "Gallery", "Amenities", "Contact"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="min-h-11 rounded-full px-3 py-3 hover:text-white">
              {link}
            </a>
          ))}
        </div>
        <div className="flex gap-3">
          {[
            [Instagram, "Instagram"],
            [Facebook, "Facebook"],
            [Heart, "Guest favorites"]
          ].map(([Icon, label]) => (
            <a key={label} href="#home" aria-label={label} className="grid size-11 place-items-center rounded-full bg-white/8 transition hover:bg-white/16">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-6 text-sm text-cream/45">
        © 2026 Wander Nature Stay. All rights reserved.
      </div>
    </footer>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 0.35, duration: 0.35 }}
      className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-forest text-linen"
    >
      <motion.div initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="text-center">
        <Leaf className="mx-auto mb-5 text-sage" size={34} />
        <p className="font-display text-4xl">Wander Nature Stay</p>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 720);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMove = (event) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    const media = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    if (media.matches) window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <>
      <motion.div className="fixed left-0 top-0 z-[80] h-1 w-full origin-left bg-clay" style={{ scaleX: scrollYProgress }} />
      <div className="hidden cursor-glow lg:block" />
      <div className="noise" />
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stays />
        <Gallery />
        <Amenities />
        <Experiences />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
