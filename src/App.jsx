import { useEffect, useMemo, useState } from 'react';
import BookingConfirmModal from './components/BookingConfirmModal';
import CommunityHub from './components/CommunityHub';
import DestinationAtmosphere from './components/DestinationAtmosphere';
import DestinationMarquee from './components/DestinationMarquee';
import Footer from './components/Footer';
import HeritageCharacterStage from './components/HeritageCharacterStage';
import HeroSection from './components/HeroSection';
import HowItWorksStrip from './components/HowItWorksStrip';
import Navbar from './components/Navbar';
import StudentAuthModal, {
  TRAVELER_STORAGE_KEY,
} from './components/StudentAuthModal';
import TripDetailPage from './components/TripDetailPage';
import TripsCatalog from './components/TripsCatalog';
import TrustAndCommunitySections from './components/TrustAndCommunitySections';
import { TRIPS } from './data/tripsData';

const INITIAL_FILTERS = {
  destinationId: 'all',
  selectedDate: '',
  travellers: 1,
};

function getRouteFromLocation() {
  const path = window.location.pathname;
  if (path.startsWith('/trip/')) {
    const id = path.replace('/trip/', '').replace(/\/+$/, '').trim();
    if (TRIPS.some((t) => t.id === id)) {
      return { view: 'trip', tripId: id };
    }
  }
  const hash = window.location.hash;
  if (hash.startsWith('#trip/')) {
    const id = hash.replace('#trip/', '').trim();
    if (TRIPS.some((t) => t.id === id)) {
      return { view: 'trip', tripId: id };
    }
  }
  return { view: 'home', tripId: null };
}

function getStoredTraveler() {
  try {
    const raw = localStorage.getItem(TRAVELER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromLocation);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [studentUser, setStudentUser] = useState(getStoredTraveler);
  const [enquiryTripId, setEnquiryTripId] = useState(null);
  const [communityTripId, setCommunityTripId] = useState(null);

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

  const enquiryTrip = useMemo(
    () => (enquiryTripId ? TRIPS.find((t) => t.id === enquiryTripId) || TRIPS[0] : null),
    [enquiryTripId]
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

  const handleLogout = () => {
    try {
      localStorage.removeItem(TRAVELER_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
    setStudentUser(null);
  };

  const handleOpenCommunity = (targetTripId) => {
    setCommunityTripId(targetTripId || activeTrip?.id || TRIPS[0].id);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#140E24] text-[#FFFBF2]">
      <Navbar
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        studentUser={studentUser}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activeTrip ? (
          <>
            <DestinationAtmosphere tripId={activeTrip.id} />
            <TripDetailPage
              trip={activeTrip}
              initialTravellers={filters.travellers}
              onBackHome={handleGoHome}
              onSelectTrip={handleSelectTrip}
              onOpenEnquiry={(id) => setEnquiryTripId(id || activeTrip.id)}
              onOpenCommunity={handleOpenCommunity}
            />
          </>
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
              onOpenCommunity={handleOpenCommunity}
            />
          </>
        )}
      </main>

      <Footer
        onSelectTrip={handleSelectTrip}
        onNavigateSection={handleNavigateSection}
      />

      {/* Interactive 9-Destination Travel Guide Character */}
      <HeritageCharacterStage
        tripId={activeTrip?.id || null}
        onOpenEnquiry={(id) => setEnquiryTripId(id || TRIPS[0].id)}
      />

      {/* Privacy-First Community Hub Modal */}
      <CommunityHub
        isOpen={Boolean(communityTripId)}
        onClose={() => setCommunityTripId(null)}
        initialTripId={communityTripId || activeTrip?.id || TRIPS[0].id}
        studentUser={studentUser}
      />

      {/* Global WhatsApp Enquiry Modal */}
      <BookingConfirmModal
        isOpen={Boolean(enquiryTripId)}
        onClose={() => setEnquiryTripId(null)}
        studentUser={studentUser}
        bookingSummary={
          enquiryTrip
            ? { tripId: enquiryTrip.id, tripTitle: enquiryTrip.title }
            : null
        }
      />

      {/* Sign In / Join Modal */}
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
