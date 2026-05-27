"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Calendar, Flame, Sparkles, Trophy, Utensils, Wine } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmall"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Chef",
          id: "#chef",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Reservations",
          id: "#contact",
        },
      ]}
      button={{
        text: "Book a Table",
        href: "#contact",
      }}
      logoSrc="http://img.b2bpic.net/free-photo/preparing-sake-japanese-beverage_23-2150158652.jpg"
      logoAlt="Foodie Palace Logo"
      brandName="Foodie Palace"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Experience Culinary Excellence at Foodie Palace"
      description="Indulge in an exquisite journey where gastronomic artistry meets unparalleled luxury. Savor meticulously crafted dishes in an ambiance of pure sophistication."
      tag="Gourmet Dining"
      tagIcon={Sparkles}
      tagAnimation="slide-up"
      buttons={[
        {
          text: "View Our Menu",
          href: "#menu",
        },
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/salad-with-red-caviar-salmon-avocado_140725-6797.jpg",
          imageAlt: "Gourmet dish with elegant presentation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bisquits-with-sliced-fruits-chocolate-syrup_141793-29.jpg",
          imageAlt: "Luxury dining table setting with fine food",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/five-champagne-glasses-with-shadows_23-2147729191.jpg",
          imageAlt: "Wine being poured in a luxury restaurant",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-pastry-chef-slicing-lemon-bundt-cake-with-white-glaze_181624-50903.jpg",
          imageAlt: "Decadent dessert with gold leaf",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-having-lunch-with-salmon-with-brown-noodles-berry-salad-soup-cocktail_141793-2289.jpg",
          imageAlt: "Elegant restaurant interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rustic-kitchen-counter-displays-fresh-food-collection-generated-by-ai_188544-16583.jpg",
          imageAlt: "Chef preparing a gourmet meal",
        },
      ]}
      mediaAnimation="opacity"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Our Legacy of Fine Dining"
      metrics={[
        {
          icon: Trophy,
          label: "Years of Excellence",
          value: "25+",
        },
        {
          icon: Flame,
          label: "Master Chefs",
          value: "3",
        },
        {
          icon: Utensils,
          label: "Signature Dishes",
          value: "40+",
        },
        {
          icon: Wine,
          label: "Premium Wines",
          value: "150+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "m1",
          name: "Pan-Seared Foie Gras",
          price: "$45",
          imageSrc: "http://img.b2bpic.net/free-photo/perfectly-grilled-medium-rare-steak-slate_84443-82643.jpg",
          imageAlt: "Pan-Seared Foie Gras with Fig Jam",
        },
        {
          id: "m2",
          name: "Lobster Thermidor",
          price: "$85",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-macro-brown-white-seafood_1203-6211.jpg",
          imageAlt: "Creamy Lobster Thermidor",
        },
        {
          id: "m3",
          name: "Wagyu Beef Medallions",
          price: "$120",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-truffle-pasta-high-angle_23-2149525138.jpg",
          imageAlt: "Perfectly Cooked Wagyu Beef Medallions",
        },
        {
          id: "m4",
          name: "Black Truffle Risotto",
          price: "$60",
          imageSrc: "http://img.b2bpic.net/free-photo/piece-delicious-cake-with-walnut-plate-high-quality-photo_114579-36637.jpg",
          imageAlt: "Rich Black Truffle Risotto",
        },
        {
          id: "m5",
          name: "Deconstructed Tiramisu",
          price: "$30",
          imageSrc: "http://img.b2bpic.net/free-photo/eel-sushi-roll-maki-with-cheese_1203-7813.jpg",
          imageAlt: "Artistic Deconstructed Tiramisu",
        },
        {
          id: "m6",
          name: "Imperial Caviar Blinis",
          price: "$95",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-milkshake-towel-blue-background-high-quality-photo_114579-35543.jpg",
          imageAlt: "Imperial Caviar with Blinis",
        },
      ]}
      title="A Taste of Perfection"
      description="Explore our curated menu, featuring a symphony of flavors from around the globe, prepared with the freshest seasonal ingredients and innovative techniques."
    />
  </div>

  <div id="chef" data-section="chef">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      members={[
        {
          id: "c1",
          name: "Chef Julian Vance",
          role: "Executive Chef",
          description: "A master of French nouvelle cuisine, Chef Vance's creations are a blend of classic techniques and contemporary artistry.",
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-young-male-chef-wearing-uniform-looking-up-making-fish-face-isolated-brown-background_141793-133537.jpg",
          imageAlt: "Portrait of Executive Chef Julian Vance",
        },
        {
          id: "c2",
          name: "Chef Elena Rodriguez",
          role: "Head Pastry Chef",
          description: "Elena's desserts are a sweet symphony of flavors and textures, often hailed as edible masterpieces.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-chef-kitchen_23-2149646280.jpg",
          imageAlt: "Portrait of Head Pastry Chef Elena Rodriguez",
        },
        {
          id: "c3",
          name: "Chef Marcus Chen",
          role: "Sous Chef",
          description: "Chef Chen's innovative approach to Asian fusion adds a unique dimension to our menu.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-standing-kitchen-home_171337-4125.jpg",
          imageAlt: "Portrait of Sous Chef Marcus Chen",
        },
      ]}
      title="Meet Our Visionary Chefs"
      description="Our culinary team, led by world-renowned experts, brings passion and innovation to every dish, transforming dining into an art form."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Isabella Rossi",
          handle: "@GourmetCritic",
          testimonial: "Foodie Palace is an absolute triumph! Every dish was a work of art, and the service was simply impeccable. A truly five-star experience that I'll cherish.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-having-dinner-restaurant_23-2148018831.jpg",
          imageAlt: "Isabella Rossi",
        },
        {
          id: "t2",
          name: "Dr. Ethan Stone",
          handle: "@LuxuryLover",
          testimonial: "From the moment we stepped in, we were enveloped in elegance. The Wagyu beef was divine, and the wine pairing recommendations were spot on. Highly recommend for any special occasion.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-young-woman-taking-selfie-with-fresh-yellow-pepper-food-blogger-taking-selfie-with_1258-203778.jpg",
          imageAlt: "Dr. Ethan Stone",
        },
        {
          id: "t3",
          name: "Sophia Chang",
          handle: "@FoodieAdventures",
          testimonial: "The desserts at Foodie Palace are otherworldly! Chef Elena is a genius. I've never tasted anything quite so exquisite. An unforgettable culinary adventure.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-pretty-woman-dress-cafe-with-glass-wine_624325-768.jpg",
          imageAlt: "Sophia Chang",
        },
        {
          id: "t4",
          name: "Mr. & Mrs. Davis",
          handle: "@ConnoisseurCouple",
          testimonial: "Celebrating our anniversary at Foodie Palace was the best decision. The ambiance, the attentive staff, and the magnificent cuisine made it a night to remember.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/professional-male-chef-showing-sign-delicious_23-2147863668.jpg",
          imageAlt: "Mr. & Mrs. Davis",
        },
        {
          id: "t5",
          name: "Chef Antoine Dubois",
          handle: "@MasterChef",
          testimonial: "As a fellow chef, I can attest to the sheer brilliance of Foodie Palace. The innovation, technique, and flavors are truly world-class.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-groom-feeding-his-bride-with-croissant-cafe_176420-2272.jpg",
          imageAlt: "Chef Antoine Dubois",
        },
      ]}
      showRating={true}
      title="What Our Esteemed Guests Say"
      description="Hear from those who have experienced the magic of Foodie Palace. Their words capture the essence of our commitment to excellence."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Michelin Guide",
        "Gault & Millau",
        "James Beard Foundation",
        "Relais & Châteaux",
        "Zagat Survey",
        "The World's 50 Best Restaurants",
        "Wine Spectator",
      ]}
      title="Accolades & Recognition"
      description="Proudly recognized by leading culinary guides and critics worldwide for our dedication to unparalleled dining experiences."
      speed={30}
      showCard={true}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What is the dress code at Foodie Palace?",
          content: "Our dress code is smart casual. We kindly request no shorts, sportswear, or open-toed shoes for gentlemen to maintain our elegant ambiance.",
        },
        {
          id: "q2",
          title: "Do you accommodate dietary restrictions?",
          content: "Yes, we strive to accommodate all dietary restrictions and allergies. Please inform us at least 48 hours in advance when making your reservation, and our chefs will prepare a suitable menu.",
        },
        {
          id: "q3",
          title: "Is there a private dining option available?",
          content: "Foodie Palace offers exquisite private dining rooms perfect for intimate celebrations, corporate events, or special gatherings. Please contact our events team for personalized arrangements.",
        },
        {
          id: "q4",
          title: "What is your cancellation policy for reservations?",
          content: "For reservations, we require a minimum of 24 hours' notice for any cancellations or changes. Late cancellations may incur a fee. Please refer to your booking confirmation for specific details.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Find answers to common questions regarding reservations, dress code, private dining, and more, to ensure a seamless experience."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Reservations"
      title="Book Your Culinary Journey"
      description="Plan your unforgettable dining experience at Foodie Palace. Fill out the form below to secure your table, or contact us directly for special requests and private events."
      tagIcon={Calendar}
      tagAnimation="slide-up"
      inputPlaceholder="Your Email Address"
      buttonText="Request a Table"
      termsText="By clicking 'Request a Table', you agree to our reservation policy and terms."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoSrc="http://img.b2bpic.net/free-photo/preparing-sake-japanese-beverage_23-2150158652.jpg"
      logoAlt="Foodie Palace Logo"
      logoText="Foodie Palace"
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#menu",
            },
            {
              label: "The Chefs",
              href: "#chef",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Gift Cards",
              href: "#",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/foodiepalace",
            },
            {
              label: "Facebook",
              href: "https://facebook.com/foodiepalace",
            },
            {
              label: "Twitter",
              href: "https://twitter.com/foodiepalace",
            },
            {
              label: "TikTok",
              href: "https://tiktok.com/foodiepalace",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Foodie Palace. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
