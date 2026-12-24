import RaceList from '../../components/RaceList';
import { useLanguage } from '../../translations/LanguageContext.jsx';

function Ultramarathons() {
  const { language } = useLanguage();
  const es = language === 'es';
  return (
    <RaceList
      category="ultra"
      title={es ? 'Ultramaratones' : 'Ultramarathons'}
      intro={
        es
          ? 'Carreras de más de 42 km en una sola etapa: asfalto, montaña, nieve y pruebas por tiempo.'
          : 'Single-stage races beyond 42 km: road, mountain, snow and timed events.'
      }
    />
  );
}

export default Ultramarathons;
