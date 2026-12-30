import { useEffect, useMemo, useState } from 'react';
import BookingConfirmModal from './components/BookingConfirmModal';
import CommunityHub from './components/CommunityHub';
import DestinationAtmosphere from './components/DestinationAtmosphere';
import DestinationMarquee from './components/DestinationMarquee';
import Footer from './components/Footer';
import HeritageCharacterStage from './components/HeritageCharacterStage';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import StudentAuthModal from './components/StudentAuthModal';
import TripDetailPage from './components/TripDetailPage';
import TripsCatalog from './components/TripsCatalog';
import TrustAndCommunitySections from './components/TrustAndCommunitySections';
import { TRIPS } from './data/tripsData';
import { supabase } from './lib/supabase';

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

function mapSupabaseUser(user) {
  if (!user) return null;
  const meta = user.user_metadata || {};
  const fallbackName = user.email ? user.email.split('@')[0] : 'Explorer';
  return {
    id: user.id,
    name: meta.full_name || meta.name || fallbackName,
    email: user.email || '',
    phone: meta.phone || '',
    verified: Boolean(user.email_confirmed_at || meta.email_verified),
  };
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromLocation);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [studentUser, setStudentUser] = useState(null);
  const [enquiryTripId, setEnquiryTripId] = useState(null);
  const [communityTripId, setCommunityTripId] = useState(null);
  const [guidePromptRequest, setGuidePromptRequest] = useState(null);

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

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (mounted) {
        const nextUser = session?.user || null;
        setAuthUser(nextUser);
        setStudentUser(mapSupabaseUser(nextUser));
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user || null;
      setAuthUser(nextUser);
      setStudentUser(mapSupabaseUser(nextUser));
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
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

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthUser(null);
    setStudentUser(null);
  };

  const handleOpenCommunity = (targetTripId) => {
    setCommunityTripId(targetTripId || activeTrip?.id || TRIPS[0].id);
  };

  const handleAskGuide = (prompt) => {
    setGuidePromptRequest({ id: Date.now(), prompt });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#140E24] text-[#FFFBF2]">
      <Navbar
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenCommunity={() => handleOpenCommunity()}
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
              onAskGuide={handleAskGuide}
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

            <TrustAndCommunitySections />
          </>
        )}
      </main>

      <Footer
        onSelectTrip={handleSelectTrip}
        onNavigateSection={handleNavigateSection}
        onOpenCommunity={() => handleOpenCommunity()}
      />

      {/* Interactive 9-Destination Travel Guide Character */}
      <HeritageCharacterStage
        tripId={activeTrip?.id || null}
        onOpenEnquiry={(id) => setEnquiryTripId(id || TRIPS[0].id)}
        onOpenCommunity={(targetId) => handleOpenCommunity(targetId)}
        guidePromptRequest={guidePromptRequest}
      />

      {/* Privacy-First Community Hub Modal */}
      <CommunityHub
        isOpen={Boolean(communityTripId)}
        onClose={() => setCommunityTripId(null)}
        initialTripId={communityTripId || activeTrip?.id || TRIPS[0].id}
        user={authUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onSelectTrip={handleSelectTrip}
      />

      {/* Global WhatsApp & Email Enquiry Modal */}
      <BookingConfirmModal
        isOpen={Boolean(enquiryTripId)}
        onClose={() => setEnquiryTripId(null)}
        user={authUser}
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
        studentUser={studentUser}
        onLogout={handleLogout}
      />
    </div>
  );
}
