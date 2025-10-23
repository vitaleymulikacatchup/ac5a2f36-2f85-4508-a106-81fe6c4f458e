"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Crown, Flame, Globe, MessageCircle, Shield, Sparkles, Star, Zap } from "lucide-react";

const assetMap: { id: string; url: string; alt?: string }[] = [
  {"id":"hero-bg","url":"https://images.pexels.com/photos/2300334/pexels-photo-2300334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Vibrant colored sneakers displayed on a wooden table in a London store."},
  {"id":"about-image","url":"https://images.pexels.com/photos/6068959/pexels-photo-6068959.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Woman shopping in store holding glittery sneakers. Fashionable retail moment."},
  {"id":"feature-1","url":"https://images.pexels.com/photos/1627639/pexels-photo-1627639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of assorted eyeglasses showcased in an orderly fashion for selection."},
  {"id":"feature-2","url":"https://images.pexels.com/photos/8382599/pexels-photo-8382599.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Detailed view of a hand taking fingerprints on a document with ink pad on desk."},
  {"id":"feature-3","url":"https://images.pexels.com/photos/7843948/pexels-photo-7843948.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Yellow delivery bag and package on concrete with courier. Ideal for delivery service concepts."},
  {"id":"product-1","url":"https://images.pexels.com/photos/16304369/pexels-photo-16304369.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of a vibrant blue and orange Air Jordan 1 sneaker held in an illuminated setting."},
  {"id":"product-2","url":"https://images.pexels.com/photos/1032110/pexels-photo-1032110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of Adidas Yeezy sneakers displaying unique design and style on a rustic table."},
  {"id":"product-3","url":"https://images.pexels.com/photos/4061385/pexels-photo-4061385.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Close-up of luxury Nike Air sneakers with Louis Vuitton design, showcasing style and fashion detail."},
  {"id":"product-4","url":"https://images.pexels.com/photos/9986256/pexels-photo-9986256.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A sleek Air Jordan sneaker showcased with vibrant lighting in Muscat, Oman."},
  {"id":"testimonial-1","url":"https://images.pexels.com/photos/1050543/pexels-photo-1050543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Stylish young man in denim and leather jacket sits thoughtfully outdoors."},
  {"id":"testimonial-2","url":"https://images.pexels.com/photos/34398105/pexels-photo-34398105.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Joyful woman in a forest, soft sunlight, sepia tone."},
  {"id":"testimonial-3","url":"https://images.pexels.com/photos/8841300/pexels-photo-8841300.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Family of four dining outdoors in a cheerful atmosphere with a table full of food and beverages."},
  {"id":"testimonial-4","url":"https://images.pexels.com/photos/6973098/pexels-photo-6973098.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"Senior adult using laptop while sorting a colorful stamp collection indoors."},
  {"id":"testimonial-5","url":"https://images.pexels.com/photos/1861907/pexels-photo-1861907.jpeg?auto=compress&cs=tinysrgb&h=650&w=940","alt":"A young woman with long brunette hair poses confidently outdoors in casual attire."}
];

export default function Home() {
  const getAsset = (id: string) => {
    const asset = assetMap.find(a => a.id === id);
    return {
      url: asset?.url ?? "/public/images/placeholder.webp",
      alt: asset?.alt ?? "Decorative image"
    };
  };

  const heroAsset = getAsset("hero-bg");
  const aboutAsset = getAsset("about-image");
  const feature1Asset = getAsset("feature-1");
  const feature2Asset = getAsset("feature-2");
  const feature3Asset = getAsset("feature-3");
  const product1Asset = getAsset("product-1");
  const product2Asset = getAsset("product-2");
  const product3Asset = getAsset("product-3");
  const product4Asset = getAsset("product-4");
  const testimonial1Asset = getAsset("testimonial-1");
  const testimonial2Asset = getAsset("testimonial-2");
  const testimonial3Asset = getAsset("testimonial-3");
  const testimonial4Asset = getAsset("testimonial-4");
  const testimonial5Asset = getAsset("testimonial-5");

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Hype"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Products", id: "products" },
            { name: "Features", id: "features" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Drop Your Style Game"
          description="Discover the most exclusive hypebeast sneakers and streetwear. From limited drops to rare finds - we've got the heat your collection needs."
          tag="Exclusive Drops"
          tagIcon={Zap}
          buttons={[
            { text: "Shop Now", href: "products" },
            { text: "View Collection", href: "features" }
          ]}
          imageSrc={heroAsset.url}
          imageAlt={heroAsset.alt}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Why Choose Hype"
          description="We're more than just a sneaker store - we're your gateway to the most coveted streetwear culture. Every pair tells a story, every drop makes history."
          tag="About Us"
          tagIcon={Crown}
          bulletPoints={[
            {
              title: "Authentic Guarantee",
              description: "Every sneaker is verified through our rigorous authentication process",
              icon: Shield
            },
            {
              title: "Exclusive Access",
              description: "First access to limited drops and rare collaborations",
              icon: Sparkles
            },
            {
              title: "Global Network",
              description: "Connected to the best suppliers and collectors worldwide",
              icon: Globe
            }
          ]}
          imageSrc={aboutAsset.url}
          imageAlt={aboutAsset.alt}
          imagePosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardOne
          title="What Makes Us Different"
          description="Experience the difference with our premium service and exclusive access to the most sought-after sneakers."
          tag="Features"
          tagIcon={Star}
          features={[
            {
              title: "Premium Curation",
              description: "Hand-selected collection of the most exclusive and authentic hypebeast sneakers",
              imageSrc: feature1Asset.url,
              imageAlt: feature1Asset.alt
            },
            {
              title: "Authentication Experts",
              description: "Every pair verified by certified sneaker authentication specialists",
              imageSrc: feature2Asset.url,
              imageAlt: feature2Asset.alt
            },
            {
              title: "Lightning Fast Delivery",
              description: "Get your grails delivered in 24-48 hours with secure packaging",
              imageSrc: feature3Asset.url,
              imageAlt: feature3Asset.alt
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Featured Heat"
          description="Shop the most coveted sneakers from top collaborations and limited releases."
          tag="Hot Drops"
          tagIcon={Flame}
          products={[
            {
              id: "1",
              name: "Air Jordan 1 Retro High OG",
              price: "$899",
              imageSrc: product1Asset.url,
              imageAlt: product1Asset.alt
            },
            {
              id: "2",
              name: "Yeezy Boost 350 V2 Zebra",
              price: "$1,299",
              imageSrc: product2Asset.url,
              imageAlt: product2Asset.alt
            },
            {
              id: "3",
              name: "Off-White x Nike Blazer",
              price: "$2,199",
              imageSrc: product3Asset.url,
              imageAlt: product3Asset.alt
            },
            {
              id: "4",
              name: "Travis Scott x Jordan 1 Low",
              price: "$1,899",
              imageSrc: product4Asset.url,
              imageAlt: product4Asset.alt
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Sneakerheads Say"
          description="Join thousands of satisfied customers who trust Hype for their grail purchases."
          tag="Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Marcus",
              handle: "@sneakergod",
              testimonial: "Finally found my grails at Hype! Authentication was flawless and shipping was crazy fast. This is my go-to now.",
              imageSrc: testimonial1Asset.url,
              imageAlt: testimonial1Asset.alt
            },
            {
              id: "2",
              name: "Sophia",
              handle: "@kickqueen",
              testimonial: "Best sneaker store hands down. Got access to drops I couldn't find anywhere else. Customer service is unmatched.",
              imageSrc: testimonial2Asset.url,
              imageAlt: testimonial2Asset.alt
            },
            {
              id: "3",
              name: "Devon",
              handle: "@heatcollector",
              testimonial: "Hype delivered on every promise. Quality, authenticity, and speed - everything a sneakerhead needs.",
              imageSrc: testimonial3Asset.url,
              imageAlt: testimonial3Asset.alt
            },
            {
              id: "4",
              name: "Zara",
              handle: "@streetstyle",
              testimonial: "Love the curation at Hype. They always have the freshest releases and the prices are surprisingly fair.",
              imageSrc: testimonial4Asset.url,
              imageAlt: testimonial4Asset.alt
            },
            {
              id: "5",
              name: "Tyler",
              handle: "@kickgame",
              testimonial: "Been shopping here for months now. Never had a single issue and every pair has been 100% authentic. Highly recommend!",
              imageSrc: testimonial5Asset.url,
              imageAlt: testimonial5Asset.alt
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get In Touch"
          description="Have questions about a specific pair or need help with authentication? We're here to help you find your next grail."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: false }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us what you're looking for...",
            rows: 5,
            required: true
          }}
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Shop",
              items: [
                { label: "New Releases", href: "products" },
                { label: "Jordan Collection", href: "products" },
                { label: "Yeezy Collection", href: "products" },
                { label: "Off-White Collabs", href: "products" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Authentication", href: "features" },
                { label: "Shipping Info", href: "features" },
                { label: "Returns", href: "contact" },
                { label: "Size Guide", href: "contact" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "Careers", href: "contact" }
              ]
            }
          ]}
          copyrightText="© 2025 Hype. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}