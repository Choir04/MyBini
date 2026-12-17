/**
 * ============================================================================
 * OUR LITTLE UNIVERSE — Centralized Configuration & Content Data
 * ============================================================================
 * Edit this file to personalize names, anniversary date, quotes,
 * romantic letter, music, timeline stories, photo gallery, and future dreams.
 */

const CONFIG = {
    // Identitas Pasangan
    partnerOne: "Choirul Yani",
    partnerTwo: "Yusfah Binti Alviah",

    // Tanggal jadian (Format ISO: YYYY-MM-DDTHH:mm:ss)
    anniversaryDate: "2026-08-29T00:00:00",
    anniversaryLabel: "Since August 29, 2026",

    // Identitas Website
    siteTitle: "Our Little Universe",
    tagline: "A little universe, created by two hearts.",

    // Hero Section
    heroEyebrow: "Our Private Digital Journal",
    heroQuote: "Among billions of people, I'm glad the universe brought me to you.",
    heroImage: "assets/images/couple.jpg",
    heroImageAlt: "Couple holding hands on a sunlit linen blanket at golden hour",

    // Opening Experience (Amplop Pembuka)
    intro: {
        showOncePerSession: true,
        eyebrow: "For Two Hearts Only",
        heading: "A Little Something For You",
        subtext: "A quiet place holding our favorite memories, letters, and every second we share.",
        buttonText: "Open My Heart",
        skipText: "Skip Intro"
    },

    // Konfigurasi Pemutar Musik
    music: {
        title: "Our Favorite Song",
        artist: "A Quiet Melody For Two",
        file: "assets/music/our-song.mp3"
    },

    // Konfigurasi Surat Romantis
    letter: {
        sealText: "C & Y",
        dateLabel: "Written from the quietest corner of my heart",
        greeting: "Dear My Love,",
        content: [
            "Thank you for walking into my life and turning ordinary days into moments I never want to forget. With you, even the simplest afternoons feel like a chapter worth keeping forever.",
            "Through every laugh, every quiet conversation, and every little adventure we have shared, you have shown me what it truly means to feel at home with someone.",
            "No matter how many seasons pass, I want to keep collecting small, gentle memories beside you—growing together, learning together, and building our own little universe one day at a time."
        ],
        closing: "Always & Forever,",
        signature: "With All My Love"
    }
};

/**
 * ============================================================================
 * TIMELINE DATA — Our Story
 * ============================================================================
 * Add, remove, or edit story chapters below.
 * Optional `image` can be left empty ("") if a chapter has no photo.
 */
const TIMELINE_DATA = [
    {
        chapter: "Chapter 01",
        date: "June 14, 2026",
        title: "The First Hello",
        description: "A simple conversation over warm coffee that neither of us expected would stay in our minds long after the afternoon ended.",
        image: "assets/images/memory1.jpg",
        imageAlt: "Two ceramic coffee cups beside an open journal"
    },
    {
        chapter: "Chapter 02",
        date: "July 19, 2026",
        title: "Our First Date",
        description: "Hours felt like minutes as we talked beneath golden sunset light, discovering how effortlessly our worlds aligned.",
        image: "assets/images/memory2.jpg",
        imageAlt: "Hands intertwined on a linen picnic blanket at sunset"
    },
    {
        chapter: "Chapter 03",
        date: "August 29, 2026",
        title: "The Day We Became Us",
        description: "Under a quiet evening sky, we chose to begin this journey together—promising patience, warmth, and honesty.",
        image: "assets/images/couple.jpg",
        imageAlt: "Couple holding hands on a sunlit linen blanket at golden hour"
    },
    {
        chapter: "Chapter 04",
        date: "September 20, 2026",
        title: "Our First Adventure",
        description: "Early morning roads, misty mountain air, a shared playlist, and getting wonderfully lost just to watch the dawn break.",
        image: "assets/images/memory3.jpg",
        imageAlt: "Scenic winding mountain road at soft dawn"
    },
    {
        chapter: "Chapter 05",
        date: "November 08, 2026",
        title: "Little Things That Matter",
        description: "Slow Sunday mornings, candlelight dinners at home, handwritten notes, and the quiet comfort of simply being in the same room.",
        image: "assets/images/memory4.jpg",
        imageAlt: "Warm candlelight beside two glasses and dried flowers"
    },
    {
        chapter: "Chapter 06",
        date: "Today & Always",
        title: "To Be Continued",
        description: "Every page ahead remains unwritten, and there is no one else I would rather hold the pen with.",
        image: "assets/images/memory5.jpg",
        imageAlt: "Sunlit living room corner with sheer curtains and vinyl player"
    }
];

/**
 * ============================================================================
 * GALLERY DATA — Our Memories
 * ============================================================================
 * Categories supported:
 * - "first-moments" -> First Moments
 * - "adventures"    -> Adventures
 * - "special-days"  -> Special Days
 *
 * `layout` controls editorial masonry proportions:
 * - "tall" | "wide" | "square" | "portrait"
 */
const GALLERY_DATA = [
    {
        id: 1,
        src: "assets/images/memory1.jpg",
        alt: "Two cups of morning coffee and an open journal",
        caption: "Quiet coffee mornings where everything began",
        date: "June 2026",
        category: "first-moments",
        categoryLabel: "First Moments",
        layout: "portrait"
    },
    {
        id: 2,
        src: "assets/images/memory2.jpg",
        alt: "Couple holding hands on a picnic blanket at golden hour",
        caption: "Golden hour promises on a quiet hillside",
        date: "July 2026",
        category: "first-moments",
        categoryLabel: "First Moments",
        layout: "tall"
    },
    {
        id: 3,
        src: "assets/images/couple.jpg",
        alt: "Couple holding hands on a sunlit linen blanket at golden hour",
        caption: "The day our two hearts chose each other",
        date: "August 29, 2026",
        category: "special-days",
        categoryLabel: "Special Days",
        layout: "wide"
    },
    {
        id: 4,
        src: "assets/images/memory3.jpg",
        alt: "Winding mountain road overlooking misty morning hills",
        caption: "Chasing sunrise along the mountain ridge",
        date: "September 2026",
        category: "adventures",
        categoryLabel: "Adventures",
        layout: "square"
    },
    {
        id: 5,
        src: "assets/images/memory4.jpg",
        alt: "Candlelight dinner table with two glasses and dried flowers",
        caption: "Candlelight toast to every small milestone",
        date: "November 2026",
        category: "special-days",
        categoryLabel: "Special Days",
        layout: "portrait"
    },
    {
        id: 6,
        src: "assets/images/memory5.jpg",
        alt: "Sunlit quiet room with sheer curtains and vinyl player",
        caption: "Slow Sunday afternoons with our favorite record",
        date: "December 2026",
        category: "adventures",
        categoryLabel: "Adventures",
        layout: "wide"
    }
];

/**
 * ============================================================================
 * FUTURE DREAMS DATA — Our Future
 * ============================================================================
 */
const FUTURE_DREAMS = [
    {
        tag: "Places to Visit",
        title: "Autumn Morning in Kyoto",
        description: "Wandering quiet temple paths under amber leaves, sharing warm matcha in hidden wooden teahouses."
    },
    {
        tag: "Shared Rituals",
        title: "A Sunlit Home Corner",
        description: "Collecting vinyl records, cooking slow Sunday dinners together, and filling shelves with photographs from our travels."
    },
    {
        tag: "Adventures Together",
        title: "Stargazing by the Coast",
        description: "A late-night drive away from city lights, wrapped in blankets listening to the ocean beneath a quiet sky."
    },
    {
        tag: "Our Promise",
        title: "Growing Old Gently",
        description: "Still writing little love notes, celebrating ordinary days, and choosing each other in every season to come."
    }
];
