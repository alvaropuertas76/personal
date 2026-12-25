import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Calendar from './pages/Calendar';
import ProfessionalLife from './pages/ProfessionalLife';
import Projects from './pages/Projects';
import RaceDetail from './pages/RaceDetail';
import NextChallenges from './pages/NextChallenges';
import DreamRace from './pages/DreamRace';
import Backpack from './pages/Backpack';
import MountToCoast from './pages/MountToCoast';
import Press from './pages/Press';
import Live from './pages/Live';
import NextGoal from './pages/NextGoal';
import SupporterZone from './pages/SupporterZone';
import SocialMedia from './pages/SocialMedia';
import NotFound from './pages/NotFound';
import PrivateLogin from './pages/PrivateLogin';
import PrivateCalendar from './pages/PrivateCalendar';
import './styles/global.css';
import { LanguageProvider } from './translations/LanguageContext.jsx';


// Category Pages
import Marathons from './pages/categories/Marathons';
import Ultramarathons from './pages/categories/Ultramarathons';
import StagedUltramarathons from './pages/categories/StagedUltramarathons';
import Triathlons from './pages/categories/Triathlons';
import Statistics from './pages/categories/Statistics';
import RaceMap from './pages/RaceMap';
import Gear from './pages/Gear';
import Quests from './pages/Quests';
import Records from './pages/Records';

function App() {  
  return (
    <LanguageProvider>
      <Router basename="/personal/">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="professional" element={<ProfessionalLife />} />            <Route path="marathons" element={<Marathons />} />
            <Route path="ultramarathons" element={<Ultramarathons />} />
            <Route path="staged-ultramarathons" element={<StagedUltramarathons />} />
            <Route path="triathlons" element={<Triathlons />} />
            <Route path="gear" element={<Gear />} />
            <Route path="majors-and-deserts" element={<Quests />} />
            <Route path="records" element={<Records />} />
            <Route path="projects" element={<Projects />} />
            <Route path="race-map" element={<RaceMap />} />
            <Route path="future-projects" element={<Navigate to="/next-challenges" replace />} />            
            <Route path="statistics" element={<Statistics />} />
            <Route path="race/:id" element={<RaceDetail />} />
            <Route path="next-challenges" element={<NextChallenges />} />
            <Route path="next-goal" element={<NextGoal />} />
            <Route path="backpack" element={<Backpack />} />
            <Route path="mount-to-coast" element={<MountToCoast />} />
            <Route path="press" element={<Press />} />
            <Route path="live" element={<Live />} />
            <Route path="dream-race/:id" element={<DreamRace />} />
            <Route path="supporter-zone" element={<SupporterZone />} />            <Route path="social-media" element={<SocialMedia />} />
            <Route path="private" element={<PrivateLogin />} />
            <Route path="private/calendar" element={<PrivateCalendar />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;