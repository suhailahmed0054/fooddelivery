import Footer from '../components/Footer';
import ImageGallery from '../components/ImageGallery';
import Navbar from '../components/Navbar';
import PropertyExperience from '../components/PropertyExperience';
import { getFeaturedProperties } from '../lib/api';

export default async function HomePage() {
  const featuredProperties = await getFeaturedProperties();

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-canvas text-ink">
        <PropertyExperience properties={featuredProperties} />
        <ImageGallery />
      </main>
      <Footer />
    </>
  );
}
