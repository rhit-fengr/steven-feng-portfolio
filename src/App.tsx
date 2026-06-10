import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import { profile } from './data/profile';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  email: `mailto:${profile.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    addressCountry: 'US',
  },
  jobTitle: 'Software Engineer',
  sameAs: [profile.linkedIn].filter(Boolean),
  knowsAbout: ['Software Engineering', 'AI Evaluation', 'QA Automation', 'Backend Systems', 'Operational Monitoring'],
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
    </div>
  );
}
