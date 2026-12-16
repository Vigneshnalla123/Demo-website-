import heroDiningImg from '../assets/images/hero_maison_dining_1794329751587.jpg';
import aboutInteriorImg from '../assets/images/about_maison_interior_1794329752754.jpg';
import chefPlatingImg from '../assets/images/chef_plating_kitchen_1794329753934.jpg';
import truffleKulchaImg from '../assets/images/dish_truffle_kulcha_1794329753120.jpg';
import saffronSeaBassImg from '../assets/images/dish_saffron_sea_bass_1794329754000.jpg';
import lambRoganJusImg from '../assets/images/dish_lamb_rogan_jus_1794329754518.jpg';
import chocolateChaiTartImg from '../assets/images/dish_chocolate_chai_tart_1794329755472.jpg';
import heirloomBurrataImg from '../assets/images/dish_burrata_heirloom_1794329755441.jpg';
import truffleDimsumImg from '../assets/images/dish_dimsum_truffle_1794329756268.jpg';
import saffronRisottoImg from '../assets/images/dish_saffron_risotto_1794329755996.jpg';
import wokNoodlesImg from '../assets/images/dish_wok_noodles_1794329757557.jpg';
import malabarBiryaniImg from '../assets/images/dish_malabar_biryani_1794329757524.jpg';
import botanicalCocktailImg from '../assets/images/drink_botanical_cocktail_1794329758127.jpg';
import tamarindSpritzImg from '../assets/images/drink_tamarind_spritz_1794329758352.jpg';

import { RestaurantConfig } from '../types/restaurant';

/**
 * Centralized Restaurant Configuration
 * ---------------------------------------------------------------------------
 * Update this single object to rebrand and customize the entire website
 * for any restaurant client (name, logo monogram, palette, typography, hero,
 * story, menu items, pricing, photographs, offers, reservation limits, and
 * contact / WhatsApp details).
 */
export const DEFAULT_RESTAURANT_CONFIG: RestaurantConfig = {
  brand: {
    name: 'Maison Restaurant',
    shortWordmark: 'Maison',
    monogram: 'M',
    established: 'Est. Demo Concept',
    demoBannerText:
      'Maison Restaurant · Fictional hospitality showcase demonstrating customizable menus, reservations, and WhatsApp enquiries.',
    footerIntro:
      'An editorial dining concept bringing together European culinary craft and the warmth of contemporary Indian hospitality.',
    copyrightText: 'Maison Restaurant · Fictional Hospitality Demo',
  },
  theme: {
    colors: {
      charcoal: '#171717',
      ivory: '#F6F1E8',
      gold: '#C5A46D',
      goldAccessible: '#806230',
      beige: '#E5D9C8',
      white: '#FFFFFF',
    },
    typography: {
      serifFont: '"Cormorant Garamond", Georgia, serif',
      sansFont: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    },
  },
  navigation: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Menu', href: '#menu' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Contact', href: '#contact' },
    ],
    primaryCtaLabel: 'Reserve Table',
    primaryCtaHref: '#reservations',
  },
  hero: {
    headline: 'An Experience Beyond Dining.',
    subtitle:
      'Discover exceptional flavours, thoughtfully prepared ingredients and unforgettable dining experiences.',
    locationLabel: 'Kala Ghoda, Mumbai · Demo Showcase',
    openingHoursSummary: 'Tue – Sun · 12:00 PM – 11:30 PM',
    primaryCtaLabel: 'Explore Our Menu',
    primaryCtaHref: '#menu',
    secondaryCtaLabel: 'Reserve Your Table',
    secondaryCtaHref: '#reservations',
    image: heroDiningImg,
    imageAlt:
      'Candlelit fine-dining table at Maison Restaurant with seared signature course, linen runner, and crystal glassware',
  },
  about: {
    eyebrow: 'Our Story & Philosophy',
    heading: 'Where Passion Meets the Art of Cooking.',
    paragraphs: [
      'Maison Restaurant is conceived as an intimate sanctuary for unhurried dining—where classical European technique converses effortlessly with regional Indian provenance. Every detail, from limestone walls and brushed brass lighting to hand-thrown stoneware, sets a quiet stage for conversation.',
      'Our kitchen begins each morning with small-farm produce, single-estate spices, and coastal catch delivered straight from local purveyors. Stocks simmer over low heat for eighteen hours, breads are blistered fresh in clay and stone ovens, and sauces are finished at the pass.',
      'Hospitality at Maison balances refined precision with genuine warmth: attentive pacing, knowledgeable pairing guidance, and a dining room tailored equally for celebratory evenings and quiet weekday lunches.',
    ],
    pillars: [
      {
        index: '01',
        title: 'Seasonal Provenance',
        detail:
          'Heirloom vegetables, Kashmiri saffron, Malabar pepper, and line-caught seafood sourced daily.',
      },
      {
        index: '02',
        title: 'Measured Craft',
        detail:
          'Slow reductions, fermented aromatics, and wood-fired roasting executed with European discipline.',
      },
      {
        index: '03',
        title: 'Gracious Service',
        detail:
          'Thoughtful table pacing and tailored dietary care across lunch, tasting dinner, and private tables.',
      },
    ],
    image: aboutInteriorImg,
    imageAlt:
      'Sunlight streaming through arched windows inside Maison Restaurant dining room with dark walnut wood and crisp ivory table linen',
    caption: 'The Main Dining Salon · Arched limestone colonnade & natural daylight',
  },
  signatureDishes: {
    eyebrow: 'Curated Signatures',
    heading: 'Four Plates That Define Our Kitchen.',
    intro:
      'Illustrative signature dishes from our sample menu, crafted to showcase balanced spice, texture, and seasonal presentation.',
  },
  menu: {
    eyebrow: 'Digital Menu & Ordering',
    heading: 'Seasonal Kitchen Catalogue.',
    intro:
      'Filter by culinary chapter, dietary preference, or search ingredients. Add plates directly to your order enquiry bag.',
    demoNotice:
      'Sample Demo Menu — All dishes, culinary descriptions, and INR prices below are illustrative demonstration content.',
    currencySymbol: '₹',
    categories: [
      'All',
      'Starters',
      'Main Course',
      'Indian Specialities',
      'Chinese',
      'Italian',
      'Desserts',
      'Beverages',
    ],
    items: [
      {
        id: 'sig-truffle-kulcha',
        name: 'Wild Mushroom & Black Truffle Kulcha',
        category: 'Indian Specialities',
        description:
          'Tandoor-blistered sourdough kulcha stuffed with roasted chanterelles, aged cheddar, shaved black truffle, and whipped garlic labneh.',
        priceInr: 920,
        dietary: 'veg',
        isSignature: true,
        isBestseller: true,
        isChefSpecial: true,
        courseNote: 'Signature Starter',
        image: truffleKulchaImg,
        imageAlt: 'Blistered wild mushroom and black truffle kulcha served with whipped garlic labneh',
      },
      {
        id: 'sig-saffron-seabass',
        name: 'Saffron-Poached Chilean Sea Bass',
        category: 'Main Course',
        description:
          'Crispy-skinned sea bass fillet over Malabar coconut and Kashmiri saffron velouté, charred asparagus, and toasted curry leaf oil.',
        priceInr: 2250,
        dietary: 'non-veg',
        isSignature: true,
        isChefSpecial: true,
        courseNote: 'Signature Main',
        image: saffronSeaBassImg,
        imageAlt: 'Crispy-skinned sea bass fillet in golden saffron coconut velouté with charred asparagus',
      },
      {
        id: 'sig-lamb-rogan',
        name: 'Slow-Braised Kashmiri Lamb Rack',
        category: 'Main Course',
        description:
          'Herb-crusted lamb chops glazed in spiced pomegranate jus, velvety parsnip purée, and charred baby shallots.',
        priceInr: 2450,
        dietary: 'non-veg',
        isSignature: true,
        isBestseller: true,
        courseNote: 'Signature Main',
        image: lambRoganJusImg,
        imageAlt: 'Herb-crusted braised lamb rack chops with pomegranate jus and parsnip purée',
      },
      {
        id: 'sig-chai-tart',
        name: 'Valrhona Dark Chocolate & Masala Chai Tart',
        category: 'Desserts',
        description:
          'Single-origin 70% dark chocolate ganache infused with green cardamom and Assam tea on cocoa sablé with pistachio praline.',
        priceInr: 680,
        dietary: 'veg',
        isSignature: true,
        isBestseller: true,
        courseNote: 'Signature Dessert',
        image: chocolateChaiTartImg,
        imageAlt: 'Dark chocolate and cardamom chai ganache tart garnished with edible gold leaf and pistachios',
      },
      {
        id: 'starter-burrata',
        name: 'Heirloom Tomato & Pugliese Burrata',
        category: 'Starters',
        description:
          'Creamy burrata paired with vine-blistered heirloom tomatoes, cold-pressed basil oil, aged Modena balsamic pearls, and sourdough crisp.',
        priceInr: 890,
        dietary: 'veg',
        isBestseller: true,
        courseNote: 'Cold Starter',
        image: heirloomBurrataImg,
        imageAlt: 'Fresh Pugliese burrata with blistered heirloom tomatoes and grilled sourdough',
      },
      {
        id: 'starter-crystal-dimsum',
        name: 'Black Truffle & Edamame Crystal Dumplings',
        category: 'Starters',
        description:
          'Delicate hand-pleated translucent dumplings filled with shiitake, edamame, and water chestnut, served with house chili crisp.',
        priceInr: 780,
        dietary: 'veg',
        isChefSpecial: true,
        courseNote: 'Steamed Dim Sum',
        image: truffleDimsumImg,
        imageAlt: 'Translucent crystal dumplings in bamboo steamer with chili dipping oil',
      },
      {
        id: 'indian-royal-biryani',
        name: 'Pardah Saffron & Subz Dum Biryani',
        category: 'Indian Specialities',
        description:
          'Aged basmati rice steamed under flaky pastry crust with wild morels, jackfruit, caramelized onions, rosewater, and burani raita.',
        priceInr: 1350,
        dietary: 'veg',
        isBestseller: true,
        courseNote: 'Handi Dum',
        image: malabarBiryaniImg,
        imageAlt: 'Traditional brass handi biryani sealed with golden pastry crust and topped with rose petals',
      },
      {
        id: 'indian-awadhi-lamb-biryani',
        name: 'Awadhi Smoked Lamb Dum Handi',
        category: 'Indian Specialities',
        description:
          'Slow-cooked tender shoulder of lamb layered with saffron basmati, roasted cashews, kewra water, and mint-pomegranate raita.',
        priceInr: 1680,
        dietary: 'non-veg',
        isChefSpecial: true,
        courseNote: 'Handi Dum',
        image: malabarBiryaniImg,
        imageAlt: 'Aromatic slow-cooked Awadhi saffron biryani in brass handi pot',
      },
      {
        id: 'chinese-xo-noodles',
        name: 'Hand-Pulled Chili Sesame Dan Dan Noodles',
        category: 'Chinese',
        description:
          'Springy artisan wheat noodles tossed in smoky Sichuan sesame tare, crispy lotus root chips, charred bok choy, and scallions.',
        priceInr: 960,
        dietary: 'veg',
        isBestseller: true,
        courseNote: 'Wok & Noodle',
        image: wokNoodlesImg,
        imageAlt: 'Hand-pulled dan dan noodles topped with crispy lotus chips and charred bok choy',
      },
      {
        id: 'chinese-truffle-har-gow',
        name: 'Bamboo-Steamed Shiitake & Ginger Parcels',
        category: 'Chinese',
        description:
          'Six house-folded dim sum parcels glazed with toasted sesame oil and accompanied by fermented black vinegar ginger dip.',
        priceInr: 820,
        dietary: 'veg',
        courseNote: 'Dim Sum Selection',
        image: truffleDimsumImg,
        imageAlt: 'Bamboo steamer of handcrafted Asian crystal dumplings',
      },
      {
        id: 'italian-saffron-risotto',
        name: 'Milanese Saffron & Chanterelle Risotto',
        category: 'Italian',
        description:
          'Acquerello carnaroli rice slowly finished with Kashmiri saffron broth, 24-month Parmigiano-Reggiano, butter-seared wild mushrooms, and crispy sage.',
        priceInr: 1480,
        dietary: 'veg',
        isChefSpecial: true,
        courseNote: 'Primi Piatti',
        image: saffronRisottoImg,
        imageAlt: 'Creamy saffron risotto topped with roasted chanterelles and fried sage leaves',
      },
      {
        id: 'italian-burrata-tartine',
        name: 'Charred Sourdough & Burrata Caprese',
        category: 'Italian',
        description:
          'Wood-grilled country bread rubbed with confit garlic, crowned with fresh Apulian burrata and roasted sweet cherry tomatoes.',
        priceInr: 890,
        dietary: 'veg',
        courseNote: 'Antipasti',
        image: heirloomBurrataImg,
        imageAlt: 'Creamy burrata and roasted tomatoes with grilled country sourdough',
      },
      {
        id: 'dessert-pistachio-mille',
        name: 'Spiced Cacao & Roasted Hazelnut Tartlet',
        category: 'Desserts',
        description:
          'Warm dark cocoa pastry shell layered with silky salted caramel, toasted Iranian pistachios, and crushed cardamom.',
        priceInr: 640,
        dietary: 'veg',
        courseNote: 'Patisserie',
        image: chocolateChaiTartImg,
        imageAlt: 'Rich dark chocolate tartlet topped with crushed green pistachios',
      },
      {
        id: 'bev-saffron-negroni',
        name: 'Smoked Saffron & Rosewater Old Fashioned',
        category: 'Beverages',
        description:
          'House zero-proof botanical spirit or aged reserve spirit infused with saffron threads, Damascus rose petals, and charred blood orange.',
        priceInr: 720,
        dietary: 'veg',
        isBestseller: true,
        courseNote: 'Signature Pour',
        image: botanicalCocktailImg,
        imageAlt: 'Cut crystal rocks glass with smoked saffron botanical drink and dried blood orange',
      },
      {
        id: 'bev-tamarind-spritz',
        name: 'Roasted Tamarind & Yuzu Botanical Spritz',
        category: 'Beverages',
        description:
          'Bright Japanese yuzu, house-roasted tamarind shrub, rosemary sprig, and crisp mineral tonic served chilled in fluted crystal.',
        priceInr: 490,
        dietary: 'veg',
        isChefSpecial: true,
        courseNote: 'Zero-Proof Craft',
        image: tamarindSpritzImg,
        imageAlt: 'Fluted coupe glass of sparkling yuzu and roasted tamarind botanical spritz with rosemary',
      },
    ],
  },
  offers: {
    eyebrow: 'Curated Experiences',
    heading: 'Seasonal Tables & Dining Privileges.',
    intro:
      'Sample promotional dining showcases illustrating how seasonal menus, tasting evenings, and group celebrations can be highlighted.',
    demoNotice:
      'Illustrative Demo Offers — Sample packages presented for website demonstration purposes only.',
    items: [
      {
        id: 'offer-chef-table',
        kicker: "Chef's Special",
        title: 'Seven-Course Tasting Journey',
        subtitle: 'An intimate evening curated at the open kitchen pass',
        description:
          'Experience seven seasonal small plates pairing European technique with Indian heirloom spices, introduced personally by our culinary team.',
        availability: 'Tue – Thu · Dinner Service (7:00 PM)',
        priceLabel: '₹3,800 per guest (Demo Rate)',
        image: chefPlatingImg,
        imageAlt: 'Head chef plating a delicate fine-dining tasting course at the marble pass',
        inquiryNote: "Interested in Chef's Seven-Course Tasting Journey (demo offer).",
      },
      {
        id: 'offer-weekend-salon',
        kicker: 'Weekend Dining',
        title: 'Sunday Heritage Luncheon',
        subtitle: 'Three relaxed afternoon courses with botanical pairings',
        description:
          'Gather beneath natural daylight for sourdough kulchas, handi dum dishes, Milanese risotto, and handcrafted zero-proof spritzes.',
        availability: 'Sat & Sun · 12:00 PM – 3:30 PM',
        priceLabel: '₹2,150 per guest (Demo Rate)',
        image: aboutInteriorImg,
        imageAlt: 'Sunlit restaurant dining salon prepared for weekend afternoon service',
        inquiryNote: 'Interested in the Weekend Heritage Luncheon (demo offer).',
      },
      {
        id: 'offer-family-feast',
        kicker: 'Family Dining Package',
        title: 'The Grand Sharing Table',
        subtitle: 'Designed for groups of four to six guests',
        description:
          'A celebratory table spread featuring shared starters, copper-pot saffron dum biryani, slow-braised lamb rack, and warm cacao tarts.',
        availability: 'Daily · Lunch & Dinner',
        priceLabel: '₹7,600 for 4 guests (Demo Rate)',
        image: malabarBiryaniImg,
        imageAlt: 'Traditional brass handi biryani and sharing dishes for family table dining',
        inquiryNote: 'Interested in The Grand Sharing Table for 4–6 guests (demo offer).',
      },
      {
        id: 'offer-seasonal-harvest',
        kicker: 'Seasonal Harvest',
        title: 'Autumn Truffle & Saffron Edit',
        subtitle: 'Limited-season plates featuring fresh autumn fungi',
        description:
          'Celebrate peak chanterelles, black Perigord truffle shavings, and single-harvest Pampore saffron across four dedicated menu creations.',
        availability: 'Limited Season · Evening Service',
        priceLabel: 'À la carte from ₹890 (Demo Rate)',
        image: saffronRisottoImg,
        imageAlt: 'Saffron and wild chanterelle mushroom risotto garnished with crispy sage',
        inquiryNote: 'Interested in the Autumn Truffle & Saffron Seasonal Edit (demo offer).',
      },
    ],
  },
  gallery: {
    eyebrow: 'Visual Archive',
    heading: 'Inside the Dining Room & Kitchen.',
    intro:
      'Click any frame to open the editorial lightbox. Navigate with arrow keys or touch controls.',
    items: [
      {
        id: 'gal-dining-dusk',
        title: 'Twilight Table Service',
        category: 'Dining Room',
        caption: 'Candlelit evening atmosphere overlooking the main dining floor.',
        image: heroDiningImg,
        imageAlt: 'Candlelit dining table with signature dish and crystal stemware at dusk',
        spanClass: 'lg:col-span-7 lg:row-span-2',
      },
      {
        id: 'gal-chef-pass',
        title: 'Precision at the Marble Pass',
        category: 'Kitchen',
        caption: 'Final garnishes placed with brass tweezers moments before service.',
        image: chefPlatingImg,
        imageAlt: 'Head chef plating a course at the sunlit marble kitchen pass',
        spanClass: 'lg:col-span-5',
      },
      {
        id: 'gal-salon-interior',
        title: 'The Arched Limestone Salon',
        category: 'Interiors',
        caption: 'Warm walnut woodwork, minimalist brass pendants, and linen tables.',
        image: aboutInteriorImg,
        imageAlt: 'Architectural view of Maison Restaurant dining room with arched windows',
        spanClass: 'lg:col-span-5',
      },
      {
        id: 'gal-seabass',
        title: 'Malabar Saffron Velouté',
        category: 'Food',
        caption: 'Crispy-skinned sea bass resting on velvety golden saffron emulsion.',
        image: saffronSeaBassImg,
        imageAlt: 'Pan-seared sea bass over golden saffron velouté with charred asparagus',
        spanClass: 'lg:col-span-4',
      },
      {
        id: 'gal-cocktail',
        title: 'The Saffron & Rosewater Bar',
        category: 'Drinks & Desserts',
        caption: 'Smoked botanical infusions served over hand-carved crystal ice.',
        image: botanicalCocktailImg,
        imageAlt: 'Smoked saffron and rosewater cocktail in cut crystal glass on walnut bar',
        spanClass: 'lg:col-span-4',
      },
      {
        id: 'gal-chai-tart',
        title: 'Valrhona & Cardamom Patisserie',
        category: 'Drinks & Desserts',
        caption: 'Dark chocolate masala chai tart finished with edible gold leaf.',
        image: chocolateChaiTartImg,
        imageAlt: 'Dark chocolate and masala chai ganache tart with pistachio crumble',
        spanClass: 'lg:col-span-4',
      },
      {
        id: 'gal-biryani',
        title: 'Hand-Hammered Brass Dum Handi',
        category: 'Food',
        caption: 'Aromatic basmati rice sealed beneath golden flaky pastry.',
        image: malabarBiryaniImg,
        imageAlt: 'Brass handi saffron biryani topped with caramelized onions and rose petals',
        spanClass: 'lg:col-span-6',
      },
      {
        id: 'gal-dimsum',
        title: 'Steamed Truffle Crystal Dumplings',
        category: 'Food',
        caption: 'Delicate wild mushroom parcels accompanied by aged chili crisp.',
        image: truffleDimsumImg,
        imageAlt: 'Crystal dumplings inside bamboo steamer with chili dipping oil',
        spanClass: 'lg:col-span-6',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Guest Perspectives',
    heading: 'Words from the Table.',
    demoNotice:
      'Sample Testimonials (Illustrative Demo Content) — The reviews and ratings below are fictional examples created strictly to demonstrate layout and typography.',
    items: [
      {
        id: 'test-1',
        guestName: 'Ananya Deshmukh',
        visitContext: 'Sample Review · Evening Tasting',
        rating: 5,
        quote:
          'From the truffle kulcha to the saffron sea bass, every plate felt measured and deeply comforting. The quiet candlelit room made our anniversary unforgettable.',
      },
      {
        id: 'test-2',
        guestName: 'Rohan & Claire Mehta',
        visitContext: 'Sample Review · Weekend Lunch',
        rating: 5,
        quote:
          'Rarely does a dining room balance European restraint and Indian warmth so naturally. The tamarind yuzu spritz and masala chai tart are essential.',
      },
      {
        id: 'test-3',
        guestName: 'Vikramaditya Kapoor',
        visitContext: 'Sample Review · Private Celebration',
        rating: 5,
        quote:
          'Attentive without ever feeling intrusive. Pacing between courses was effortless, and the Pardah Saffron Dum Biryani arrived piping hot at the table.',
      },
    ],
  },
  reservation: {
    eyebrow: 'Table Reservations',
    heading: 'Reserve Your Evening at Maison.',
    intro:
      'Select your preferred date, seating window, and party size. Submitting prepares a structured reservation request ready to send via WhatsApp to our concierge desk.',
    maxPartySize: 12,
    advanceBookingDays: 60,
    timeSlots: [
      '12:30 PM (Lunch)',
      '1:30 PM (Lunch)',
      '2:30 PM (Late Lunch)',
      '7:00 PM (First Seating)',
      '8:00 PM (Prime Evening)',
      '9:15 PM (Late Evening)',
      '10:00 PM (Nightcap Seating)',
    ],
    confirmationNotice:
      'Reservation requests are enquiries only and are not confirmed until our hospitality desk verifies availability and replies directly.',
    seatingPolicy: [
      'Tables are held for 15 minutes past the requested seating time.',
      'For parties exceeding 12 guests or private salon buyouts, please contact our team directly.',
      'Dietary allergies and celebrations noted below are shared with the kitchen ahead of arrival.',
    ],
  },
  ordering: {
    heading: 'Your Order Enquiry',
    taxRatePercent: 5,
    taxLabel: 'Estimated GST (5%)',
    enquiryNotice:
      'Order Notice: Submitting creates a WhatsApp order enquiry only. Orders are not accepted or confirmed until verified by the restaurant.',
  },
  contact: {
    eyebrow: 'Location & Hospitality Desk',
    heading: 'Visit Maison Restaurant.',
    intro:
      'Situated amidst heritage limestone facades and quiet tree-lined lanes. Reach us directly for private dining, dietary inquiries, or directions.',
    addressLines: ['18 Rope Walk Lane, Kala Ghoda', 'Fort, Mumbai 400001'],
    cityCountry: 'Maharashtra, India (Demo Address)',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kala+Ghoda+Fort+Mumbai+400001',
    phoneDisplay: '+91 22 4000 8400',
    phoneRaw: '+912240008400',
    whatsappNumber: '919820008400',
    email: 'concierge@maison-demo.example',
    openingHours: [
      { days: 'Tuesday – Friday', hours: '12:00 PM – 3:30 PM · 7:00 PM – 11:30 PM' },
      { days: 'Saturday – Sunday', hours: '12:00 PM – 4:00 PM · 6:30 PM – 11:45 PM' },
      { days: 'Monday', hours: 'Closed for Kitchen Prep' },
    ],
    social: {
      instagramUrl: 'https://instagram.com',
      instagramHandle: '@maison.dining.demo',
      facebookUrl: 'https://facebook.com',
      facebookHandle: 'Maison Dining Showcase',
    },
    formNotice:
      'Demo Contact Form: No automated backend server is connected. Submitting validates your message and prepares an instant Email or WhatsApp draft you can send directly.',
  },
};
