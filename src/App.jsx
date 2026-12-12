import { useEffect, useMemo, useState } from 'react';
import DestinationAtmosphere from './components/DestinationAtmosphere';
import DestinationMarquee from './components/DestinationMarquee';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import HowItWorksStrip from './components/HowItWorksStrip';
import Navbar from './components/Navbar';
import StudentAuthModal from './components/StudentAuthModal';
import StudentReviewsView from './components/StudentReviewsView';
import TripDetailPage from './components/TripDetailPage';
import TripsCatalog from './components/TripsCatalog';
import TrustAndCommunitySections from './components/TrustAndCommunitySections';
import { INITIAL_VERIFIED_STORIES, TRIPS } from './data/tripsData';

const INITIAL_FILTERS = {
  destinationId: 'all',
  selectedDate: '',
  travellers: 1,
};

function getRouteFromLocation() {
  const path = window.location.pathname;
  if (path === '/reviews') {
    return { view: 'reviews', tripId: null };
  }
  if (path.startsWith('/trip/')) {
    const id = path.replace('/trip/', '').replace(/\/+$/, '').trim();
    if (TRIPS.some((t) => t.id === id)) {
      return { view: 'trip', tripId: id };
    }
  }
  const hash = window.location.hash;
  if (hash === '#reviews') {
    return { view: 'reviews', tripId: null };
  }
  if (hash.startsWith('#trip/')) {
    const id = hash.replace('#trip/', '').trim();
    if (TRIPS.some((t) => t.id === id)) {
      return { view: 'trip', tripId: id };
    }
  }
  return { view: 'home', tripId: null };
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromLocation);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [studentUser, setStudentUser] = useState(null);
  const [stories, setStories] = useState(INITIAL_VERIFIED_STORIES);

  useEffect(() => {
    const syncFromUrl = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const activeTrip = useMemo(
    () => (route.view === 'trip' ? TRIPS.find((t) => t.id === route.tripId) || null : null),
    [route]
  );

  const filteredTrips = useMemo(() => {
    const selectedMonth = filters.selectedDate
      ? new Date(`${filters.selectedDate}T00:00:00`).getMonth() + 1
      : null;

    return TRIPS.filter((trip) => {
      const matchesCategory =
        activeCategory === 'all' || trip.category === activeCategory;

      const matchesDestination =
        filters.destinationId === 'all' || trip.id === filters.destinationId;

      const matchesDate =
        !selectedMonth || trip.availableMonths.includes(selectedMonth);

      const matchesTravellers = trip.maxTravellers >= filters.travellers;

      return (
        matchesCategory &&
        matchesDestination &&
        matchesDate &&
        matchesTravellers
      );
    });
  }, [activeCategory, filters]);

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setActiveCategory('all');
  };

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateSection = (sectionId) => {
    if (route.view !== 'home') {
      setRoute({ view: 'home', tripId: null });
      window.history.pushState({}, '', `/#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => scrollToSection(sectionId), 60);
      });
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleGoHome = () => {
    if (route.view !== 'home') {
      setRoute({ view: 'home', tripId: null });
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTrip = (tripId) => {
    setRoute({ view: 'trip', tripId });
    window.history.pushState({}, '', `/trip/${tripId}`);
  };

  const handleOpenReviewsPage = () => {
    setRoute({ view: 'reviews', tripId: null });
    window.history.pushState({}, '', '/reviews');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddStory = (newStory) => {
    setStories((prev) => [newStory, ...prev]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#140E24] text-[#FFFBF2]">
      <Navbar
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        studentUser={studentUser}
        onLogout={() => setStudentUser(null)}
      />

      <main className="flex-1">
        {activeTrip ? (
          <>
            <DestinationAtmosphere tripId={activeTrip.id} />
            <TripDetailPage
              trip={activeTrip}
              initialTravellers={filters.travellers}
              studentUser={studentUser}
              onBackHome={handleGoHome}
              onSelectTrip={handleSelectTrip}
            />
          </>
        ) : route.view === 'reviews' ? (
          <StudentReviewsView
            stories={stories}
            onAddStory={handleAddStory}
            onSelectTrip={handleSelectTrip}
            studentUser={studentUser}
            isStandalonePage
            onBackHome={handleGoHome}
          />
        ) : (
          <>
            <HeroSection
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onSearchSubmit={() => scrollToSection('explore-journeys')}
              matchingCount={filteredTrips.length}
            />

            <DestinationMarquee onSelectTrip={handleSelectTrip} />

            <TripsCatalog
              trips={filteredTrips}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              travellers={filters.travellers}
              onSelectTrip={handleSelectTrip}
              onResetFilters={handleResetFilters}
            />

            <HowItWorksStrip onOpenAuthModal={() => setIsAuthModalOpen(true)} />

            <TrustAndCommunitySections
              onSelectTrip={handleSelectTrip}
              onOpenAuthModal={() => setIsAuthModalOpen(true)}
              stories={stories}
              onAddStory={handleAddStory}
              studentUser={studentUser}
              onOpenReviewsPage={handleOpenReviewsPage}
            />
          </>
        )}
      </main>

      <Footer
        onSelectTrip={handleSelectTrip}
        onNavigateSection={handleNavigateSection}
        onOpenReviewsPage={handleOpenReviewsPage}
      />

      <StudentAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthenticate={(user) => {
          setStudentUser(user);
          setIsAuthModalOpen(false);
        }}
      />
    </div>
  );
}
