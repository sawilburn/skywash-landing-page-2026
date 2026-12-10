import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { useLocation } from 'react-router-dom';
import { StructuredData } from './components/StructuredData';
import { HomePage } from './pages/HomePage';
import { CommercialPage } from './pages/CommercialPage';
import { ResidentialPage } from './pages/ResidentialPage';
import { CommercialWindowCleaningPage } from './pages/CommercialWindowCleaningPage';
import { HotelCleaningPage } from './pages/HotelCleaningPage';
import { DataCenterCleaningPage } from './pages/DataCenterCleaningPage';
import { ChurchCleaningPage } from './pages/ChurchCleaningPage';
import { SchoolsUniversityCleaningPage } from './pages/SchoolsUniversityCleaningPage';
import { MedicalCleaningPage } from './pages/MedicalCleaningPage';
import { LargeRetailCleaningPage } from './pages/LargeRetailCleaningPage';
import { ConvenienceStoreCleaningPage } from './pages/ConvenienceStoreCleaningPage';
import { MultiUnitResidentialPage } from './pages/MultiUnitResidentialPage';
import { HouseWashingPage } from './pages/HouseWashingPage';
import { RoofWashingPage } from './pages/RoofWashingPage';
import { SolarWashingPage } from './pages/SolarWashingPage';
import { RealtorPage } from './pages/RealtorPage';
import { AshburnPage } from './pages/AshburnPage';
import { GreatFallsPage } from './pages/GreatFallsPage';
import { RestonPage } from './pages/RestonPage';
import { LeesburgPage } from './pages/LeesburgPage';
import { MiddleburgPage } from './pages/MiddleburgPage';
import { PurcellvillePage } from './pages/PurcellvillePage';
import { ViennaPage } from './pages/ViennaPage';
import { McLeanPage } from './pages/McLeanPage';
import { OaktonPage } from './pages/OaktonPage';
import { SafetyPage } from './pages/SafetyPage';
import { BlogsPage } from './pages/BlogsPage';
import { ImageUploadPage } from './pages/ImageUploadPage';
import { ValidationPage } from './pages/ValidationPage';
import { TermsPage } from './pages/TermsPage';
import CareersPage from './pages/CareersPage';
import { OurProcessPage } from './pages/OurProcessPage';
import { RoofingPartnersPage } from './pages/RoofingPartnersPage';
import { PestWildlifePartnersPage } from './pages/PestWildlifePartnersPage';
import { ResidentialWindowCleaningPage } from './pages/ResidentialWindowCleaningPage';
import { ResidentialSpring2026Page } from './pages/ResidentialSpring2026Page';
import { ArlingtonSTEMProgramPage } from './pages/ArlingtonSTEMProgramPage';
import { SitemapPage } from './pages/SitemapPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { HOAServicesPage } from './pages/HOAServicesPage';
import { RoofCareGloeocapsaPage } from './pages/RoofCareGloeocapsaPage';
import { WindowCleaningLearningPage } from './pages/WindowCleaningLearningPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { HoneyBookRedirectPage } from './pages/HoneyBookRedirectPage';
import { AugustRoofSpecialPage } from './pages/AugustRoofSpecialPage';
import { ArtilleryFungusPage } from './pages/ArtilleryFungusPage';
import { EtchedGlassPage } from './pages/EtchedGlassPage';
import { LearningCenterIndexPage } from './pages/LearningCenterIndexPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { WindowSelfServicePage } from './pages/WindowSelfServicePage';
import { SolarSelfServicePage } from './pages/SolarSelfServicePage';
import { HolidayWindowCleaningCampaignPage } from './pages/HolidayWindowCleaningCampaignPage';
import { HolidaySolarCleaningCampaignPage } from './pages/HolidaySolarCleaningCampaignPage';
import { useSEO } from './hooks/useSEO';

const BARE_LAYOUT_ROUTES = ['/campaigns/holiday-window-cleaning'];

function AppContent() {
  useSEO();
  const location = useLocation();
  const isBareLayout = BARE_LAYOUT_ROUTES.includes(location.pathname);

  return (
    <>
      <StructuredData />
      {!isBareLayout && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/commercial" element={<CommercialPage />} />
          <Route path="/commercial/window-cleaning" element={<CommercialWindowCleaningPage />} />
          <Route path="/commercial/hotel-cleaning" element={<HotelCleaningPage />} />
          <Route path="/commercial/data-center-cleaning" element={<DataCenterCleaningPage />} />
          <Route path="/commercial/church-cleaning" element={<ChurchCleaningPage />} />
          <Route path="/commercial/schools-university-washing" element={<SchoolsUniversityCleaningPage />} />
          <Route path="/commercial/medical-cleaning" element={<MedicalCleaningPage />} />
          <Route path="/commercial/large-retail" element={<LargeRetailCleaningPage />} />
          <Route path="/commercial/convenience" element={<ConvenienceStoreCleaningPage />} />
          <Route path="/commercial/multi-unit-residential" element={<MultiUnitResidentialPage />} />
          <Route path="/commercial/hoa-services" element={<HOAServicesPage />} />
          <Route path="/residential" element={<ResidentialPage />} />
          <Route path="/residential/house-washing" element={<HouseWashingPage />} />
          <Route path="/residential/roof-washing" element={<RoofWashingPage />} />
          <Route path="/residential/solar-washing" element={<SolarWashingPage />} />
          <Route path="/residential/professional-window-cleaning" element={<ResidentialWindowCleaningPage />} />
          <Route path="/residential/who-we-serve/realtor" element={<RealtorPage />} />
          <Route path="/specials/residential-spring-2026" element={<ResidentialSpring2026Page />} />
          <Route path="/specials/august-roof-special" element={<AugustRoofSpecialPage />} />
          <Route path="/campaigns/holiday-window-cleaning" element={<HolidayWindowCleaningCampaignPage />} />
          <Route path="/campaigns/holiday-solar-cleaning" element={<HolidaySolarCleaningCampaignPage />} />
          <Route path="/learning-center" element={<LearningCenterIndexPage />} />
          <Route path="/learning-center/artillery-fungus" element={<ArtilleryFungusPage />} />
          <Route path="/learning-center/etched-glass" element={<EtchedGlassPage />} />
          <Route path="/schools/arlington-stem-program" element={<ArlingtonSTEMProgramPage />} />
          <Route path="/partners/roofing-experts" element={<RoofingPartnersPage />} />
          <Route path="/partners/pest-and-wildlife-control" element={<PestWildlifePartnersPage />} />
          <Route path="/locations/ashburn" element={<AshburnPage />} />
          <Route path="/locations/greatfalls" element={<GreatFallsPage />} />
          <Route path="/locations/reston" element={<RestonPage />} />
          <Route path="/locations/leesburg" element={<LeesburgPage />} />
          <Route path="/locations/middleburg" element={<MiddleburgPage />} />
          <Route path="/locations/purcellville" element={<PurcellvillePage />} />
          <Route path="/locations/vienna" element={<ViennaPage />} />
          <Route path="/locations/mclean" element={<McLeanPage />} />
          <Route path="/locations/oakton" element={<OaktonPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/our-process" element={<OurProcessPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/learning-center/roof-care/gloeocapsa-magma" element={<RoofCareGloeocapsaPage />} />
          <Route path="/learning-center/window-cleaning" element={<WindowCleaningLearningPage />} />
          <Route path="/learning-center/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/window-self-service" element={<WindowSelfServicePage />} />
          <Route path="/solar-self-service" element={<SolarSelfServicePage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/honeybook-redirect" element={<HoneyBookRedirectPage />} />
          <Route path="/admin/upload-photos" element={<ImageUploadPage />} />
          <Route path="/admin/upload-image" element={<ImageUploadPage />} />
          <Route path="/validate" element={<ValidationPage />} />
        </Routes>
      {!isBareLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <AppContent />
      </div>
    </BrowserRouter>
  );
}

export default App;
