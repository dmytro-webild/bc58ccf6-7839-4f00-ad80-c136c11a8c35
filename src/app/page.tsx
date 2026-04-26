"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Book Now",
          id: "contact",
        },
      ]}
      brandName="Mikida's Garden Kitchen"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Mikida's Garden Kitchen"
      description="Experience the heartbeat of Kigali through authentic African flavors. From tender Nyama Choma to vibrant local greens, we bring the warmth and culture of East Africa to your table in a lush, relaxing garden oasis."
      buttons={[
        {
          text: "Order Now on WhatsApp",
          href: "https://wa.me/250793897921?text=Hello%20I%20want%20to%20order%20or%20book",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/adult-woman-sits-chair-with-candles-wine-glasses-outdoor-part-restaurant_146671-14424.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-smiling-beautiful-woman-retro-vintage-50s-cafe-drinking-milk-shake-cocktail-pink-tshirt-silver-jacket-wearing-pink-sunglasses-having-fun-cheerful-mood_285396-10714.jpg",
          alt: "Diner 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-drag-queen-with-drink_23-2149556855.jpg",
          alt: "Diner 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-image-happy-smiling-woman-enjoy-her-morning-french-breakfast-open-cafe-terrace-tasty-organic-food-holding-french-croissant-her-hand_291049-526.jpg",
          alt: "Diner 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vertical-photo-beautiful-lady-sitting-restaurant-smiling-camera_114579-92383.jpg",
          alt: "Diner 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blonde-woman-eating-chinese-food-night-out_23-2149143971.jpg",
          alt: "Diner 5",
        },
      ]}
      avatarText="Join 10,000+ happy guests"
      marqueeItems={[
        {
          type: "text",
          text: "Authentic Nyama Choma",
        },
        {
          type: "text",
          text: "Lush Garden Atmosphere",
        },
        {
          type: "text",
          text: "Farm-to-Table Freshness",
        },
        {
          type: "text",
          text: "Authentic East African Flavors",
        },
        {
          type: "text",
          text: "Perfect for Intimate Dining",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="A Garden Oasis of Authentic Tastes"
      buttons={[
        {
          text: "Learn More",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Traditional Flavors",
          subtitle: "Nyama Choma",
          category: "Cuisine",
          value: "Authentic",
        },
        {
          id: "f2",
          title: "Garden Ambience",
          subtitle: "Relaxing Vibes",
          category: "Culture",
          value: "Serene",
        },
        {
          id: "f3",
          title: "Farm to Table",
          subtitle: "Local Ingredients",
          category: "Quality",
          value: "Fresh",
        },
      ]}
      title="Our Culinary Pillars"
      description="We blend traditional methods with modern culinary flair to serve unforgettable African cuisine."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Signature",
          name: "Nyama Choma",
          price: "8,000 RWF",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/boiled-lamb-legs-with-vegetables_140725-3320.jpg",
        },
        {
          id: "p2",
          brand: "Traditional",
          name: "Ugali & Greens",
          price: "4,000 RWF",
          rating: 4,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-vegetable-salad-with-corns-broccoli-served-with-sauce-table_140725-12071.jpg",
        },
        {
          id: "p3",
          brand: "Sides",
          name: "Fried Plantains",
          price: "3,000 RWF",
          rating: 4,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fried-banana_23-2151006055.jpg",
        },
        {
          id: "p4",
          brand: "Grill",
          name: "Grilled Chicken",
          price: "6,000 RWF",
          rating: 5,
          reviewCount: "110",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-tray-with-turkey_23-2148664003.jpg",
        },
        {
          id: "p5",
          brand: "Seafood",
          name: "Grilled Fish",
          price: "9,000 RWF",
          rating: 5,
          reviewCount: "75",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-salmon-meat-fillet-steak-with-vegetable_1203-9914.jpg",
        },
        {
          id: "p6",
          brand: "Seasonal",
          name: "Garden Special",
          price: "7,000 RWF",
          rating: 4,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/grilles-chicken-steak-with-teriyaki-sauce_1339-5191.jpg",
        },
      ]}
      title="Explore Our Menu"
      description="Savor the best of East Africa."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "Amazing nyama choma and great vibes!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-eating-restaurant_23-2148006700.jpg",
        },
        {
          id: "t2",
          name: "Mike K.",
          handle: "@mikek",
          testimonial: "Friendly staff and beautiful place.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/adults-enjoying-mexican-food_23-2149663852.jpg",
        },
        {
          id: "t3",
          name: "Amina D.",
          handle: "@aminad",
          testimonial: "One of the best restaurants in Kigali.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/people-meeting-family-reunion_23-2149153754.jpg",
        },
        {
          id: "t4",
          name: "John B.",
          handle: "@johnb",
          testimonial: "Perfect garden atmosphere.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-man-woman-restaurant_23-2147736687.jpg",
        },
        {
          id: "t5",
          name: "Elena R.",
          handle: "@elenar",
          testimonial: "Authentic flavors done right.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-smiling-waitress-apron-with-tray-happily-showing-thumb-up-camera-white-background-like-it-expression_574295-2701.jpg",
        },
      ]}
      showRating={true}
      title="What Our Guests Say"
      description="Hear from our happy diners."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Our Reach"
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "10k+",
          description: "Happy Guests",
        },
        {
          id: "m2",
          value: "50+",
          description: "Menu Items",
        },
        {
          id: "m3",
          value: "5",
          description: "Years of Flavor",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Reservations"
      title="Book Your Table"
      description="41 KG 9 Ave, Kigali | Call: 0793 897 921 | Open: 9AM – 11PM"
      mediaAnimation="slide-up"
      buttonText="Book Now on WhatsApp"
      imageSrc="http://img.b2bpic.net/free-photo/young-woman-reading-book-sitting-near-table-restaurant_23-2147936115.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Mikida's Garden Kitchen"
      copyrightText="© 2026 Mikida's Garden Kitchen. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
