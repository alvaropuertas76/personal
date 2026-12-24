import RaceList from '../../components/RaceList';
import { useLanguage } from '../../translations/LanguageContext.jsx';

function Marathons() {
  const { language } = useLanguage();
  const es = language === 'es';
  return (
    <RaceList
      category="marathon"
      title={es ? 'Maratones' : 'Marathons'}
      intro={
        es
          ? 'Mis maratones desde 2009, con la fecha y el tiempo oficial de cada uno.'
          : 'Every marathon since 2009, with its date and finish time.'
      }
    />
  );
}

export default Marathons;
