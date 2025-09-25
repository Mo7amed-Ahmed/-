import Navbar from './components/Navbar';
import Header from './components/Header';
import Qualities from './components/Qualities';
import SmartRooms from './components/SmartRooms';
import HomeSection from './components/HomeSection';
import Gallery from './components/Gallery';
import Partners from './components/Partners';
import ContactForm from './components/ContactForm';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  return (
    <div className="max-w-[2000px] mx-auto text-neutral-900 dark:text-neutral-200 bg-white dark:bg-neutral-800 transition-colors duration-300">
      <DarkModeToggle />
      <Navbar />
      <Header />
      <Qualities />
      <SmartRooms />
      <HomeSection />
      <Gallery />
      <Partners />
      <ContactForm />
    </div>
  );
}

export default App;
