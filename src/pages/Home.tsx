import { Hero } from '../components/Hero';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Products } from '../components/Products';
import { Map } from '../components/Map';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';

export function Home() {
  return (
    <div className="pt-20">
      <Hero />
      <WhyChooseUs />
      <Products />
      <Map />
      <Testimonials />
      <Contact />
    </div>
  );
}
