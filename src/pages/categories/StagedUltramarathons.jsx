import RaceList from '../../components/RaceList';
import { useLanguage } from '../../translations/LanguageContext.jsx';

function StagedUltramarathons() {
  const { language } = useLanguage();
  const es = language === 'es';
  return (
    <RaceList
      category="staged"
      title={es ? 'Ultramaratones por etapas' : 'Staged ultramarathons'}
      intro={
        es
          ? 'Varios días de carrera, en muchos casos en autosuficiencia.'
          : 'Multi-day races, many of them self-supported.'
      }
    />
  );
}

export default StagedUltramarathons;
