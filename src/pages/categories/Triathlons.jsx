import RaceList from '../../components/RaceList';
import { useLanguage } from '../../translations/LanguageContext.jsx';

function Triathlons() {
  const { language } = useLanguage();
  const es = language === 'es';
  return (
    <RaceList
      category="triathlon"
      title={es ? 'Triatlones y duatlones' : 'Triathlons and duathlons'}
      intro={
        es
          ? 'Del sprint al Ironman.'
          : 'From sprint to Ironman.'
      }
    />
  );
}

export default Triathlons;
