// Carreras soñadas. Cada texto va en español (es) e inglés (en).
// "next" es la próxima edición: deja de mostrarse sola cuando pasa la fecha.
// Las fotos son de Wikimedia Commons, recortadas; autor y licencia son obligatorios.
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;
const photo = (name, es, en, author, license, file, position) => ({
  url: `./assets/images/dream-races/${name}.jpg`,
  es,
  en,
  author,
  license,
  source: commons(file),
  position,
});
const PD = { es: 'dominio público', en: 'public domain' };

export const DREAM_RACES = [
  {
    id: 'iditarod-trail-invitational',
    title: 'Iditarod Trail Invitational',
    place: { es: 'Alaska, Estados Unidos', en: 'Alaska, United States' },
    distance: { es: '563 km', en: '563 km' },
    coordinates: { lat: 61.4614, lng: -149.7232 },
    website: 'https://itialaska.com/',
    next: { date: '2027-02-28', es: '28 de febrero de 2027', en: '28 February 2027' },
    summary: {
      es: 'La ruta del Iditarod, pero sin perros: a pie, en bici o con esquís por el invierno de Alaska. Mi sueño es la de 563 km.',
      en: 'The Iditarod route, but without dogs: on foot, by bike or on skis through the Alaskan winter. My dream is the 563 km race.',
    },
    facts: [
      [{ es: 'Controles', en: 'Checkpoints' }, { es: '6', en: '6' }],
      [{ es: 'Temperatura', en: 'Temperature' }, { es: 'Hasta −45 °C', en: 'Down to −45 °C' }],
      [{ es: 'Desde', en: 'Since' }, { es: '2002', en: '2002' }],
    ],
    history: {
      es: [
        'Desde los años ochenta se compite por esta ruta sin más motor que las propias piernas, primero con las pruebas Iditabike e Iditasport. Bill Merchant se separó de aquella organización y creó la Iditarod Trail Invitational, que se celebra con ese nombre desde 2002.',
        'Sale una semana antes que la famosa carrera de trineos de perros y comparte con ella el camino histórico: del lago Knik a McGrath, cruzando la cordillera de Alaska. Ahí acaban los 563 km; la larga sigue hasta Nome, a orillas del mar de Bering.',
      ],
      en: [
        'People have been racing along this route under their own power since the eighties, first in events called Iditabike and Iditasport. Bill Merchant broke away from that organization and created the Iditarod Trail Invitational, held under that name since 2002.',
        'It starts a week before the famous sled dog race and shares its historic trail: from Knik Lake to McGrath, over the Alaska Range. That is where the 563 km race ends; the long one carries on to Nome, on the shore of the Bering Sea.',
      ],
    },
    features: {
      es: ['Del lago Knik a McGrath, con seis controles donde hay comida y algún sitio para dormir. También hay distancias de 241 y 1.609 km.', 'Cada uno lleva su material de supervivencia y elige su camino entre controles.', 'Para entrar hay que haber terminado dos pruebas clasificatorias, como la Arrowhead 135, o acreditar mucha experiencia invernal.'],
      en: ['From Knik Lake to McGrath, with six checkpoints offering food and a little room to sleep. There are also 241 and 1,609 km distances.', 'Everyone carries their own survival gear and chooses their own line between checkpoints.', 'Entry requires two finishes in qualifying events, such as the Arrowhead 135, or extensive winter experience.'],
    },
    photos: [
      photo('iditarod-1', 'Anochecer junto a la ruta histórica del Iditarod', 'Dusk along the Iditarod National Historic Trail', 'Bureau of Land Management', PD, 'Iditarod National Historic Trail, Alaska (36599186731).jpg'),
      photo('iditarod-2', 'La huella de la ruta, junto a una de sus señales de madera', 'The trail, next to one of its wooden markers', 'Bureau of Land Management', PD, 'Iditarod National Historic Trail, Alaska (36738416615).jpg'),
      photo('iditarod-3', 'Bicis de rueda gorda sobre la nieve de la ruta', 'Fat bikes on the snow of the trail', 'Bureau of Land Management', PD, 'Iditarod National Historic Trail, Alaska (36568558672).jpg'),
    ],
  },
  {
    id: '6633-arctic-ultra',
    title: '6633 Arctic Ultra',
    place: { es: 'Yukón y Territorios del Noroeste, Canadá', en: 'Yukon and Northwest Territories, Canada' },
    distance: { es: '193 km', en: '193 km' },
    coordinates: { lat: 66.3717, lng: -136.7206 },
    website: 'https://www.66adventure.com/races/6633-arctic-ultra/',
    next: { date: '2028-02-24', es: '24 de febrero de 2028', en: '24 February 2028' },
    summary: {
      es: 'Sin parar, tirando de un trineo y cruzando a pie el Círculo Polar Ártico.',
      en: 'Non-stop, pulling a sled and crossing the Arctic Circle on foot.',
    },
    facts: [
      [{ es: 'Tiempo límite', en: 'Time limit' }, { es: '71 horas', en: '71 hours' }],
      [{ es: 'Temperatura', en: 'Temperature' }, { es: 'Hasta −50 °C', en: 'Down to −50 °C' }],
      [{ es: 'Desde', en: 'Since' }, { es: '2007', en: '2007' }],
    ],
    history: {
      es: [
        'El nombre es una latitud: 66° 33′, la del Círculo Polar Ártico, que los corredores cruzan a pie. La primera edición fue en 2007, sobre la carretera Dempster, y la creó Martin Like.',
        'Hay también una distancia de 617 km que sigue hasta el océano Ártico y que terminan muy pocos: en 2023 salieron veinte y llegaron seis. Ahora la prueba se celebra cada tres años.',
      ],
      en: [
        'The name is a latitude: 66° 33′, the Arctic Circle, which runners cross on foot. The first edition was held in 2007 on the Dempster Highway, and the race was created by Martin Like.',
        'There is also a 617 km distance that carries on to the Arctic Ocean, and very few finish it: in 2023 twenty started and six made it. The event is now held every three years.',
      ],
    },
    features: {
      es: ['De Eagle Plains, en el Yukón, a Fort McPherson, en los Territorios del Noroeste.', 'Autosuficiencia: comida, hornillo, saco y refugio van en el trineo de cada uno.', 'Controles cada 50 a 110 km, con agua caliente y un sitio donde resguardarse.', '40 plazas para 2028, entre las dos distancias.'],
      en: ['From Eagle Plains, in the Yukon, to Fort McPherson, in the Northwest Territories.', 'Self-sufficient: food, stove, sleeping bag and shelter travel on your own sled.', 'Checkpoints every 50 to 110 km, with hot water and somewhere to shelter.', '40 places for 2028 across both distances.'],
    },
    photos: [
      photo('6633-1', 'Los montes Tombstone, en el Yukón, de camino a la salida', 'The Tombstone Mountains in the Yukon, on the way to the start', 'Dlogic', 'CC BY 3.0', 'Tombstone mountain range winter.jpg'),
      photo('6633-2', 'El hielo de una carretera invernal en los Territorios del Noroeste', 'The ice of a winter road in the Northwest Territories', 'Ian Mackenzie', 'CC BY 2.0', 'Ice road in the Northwest Territories -a.jpg'),
      photo('6633-3', 'La antigua carretera de hielo a Tuktoyaktuk, la meta de la distancia larga', 'The old ice road to Tuktoyaktuk, where the long race finishes', 'Samuell', 'CC BY 4.0', 'Tuk ice road closed.jpg'),
    ],
  },
  {
    id: 'arrowhead-135',
    title: 'Arrowhead 135',
    place: { es: 'Minnesota, Estados Unidos', en: 'Minnesota, United States' },
    distance: { es: '217 km', en: '217 km' },
    coordinates: { lat: 48.601, lng: -93.411 },
    website: 'https://arrowheadultra.com/',
    next: { date: '2027-01-25', es: '25 a 27 de enero de 2027', en: '25–27 January 2027' },
    summary: {
      es: 'Bosque, nieve y noches larguísimas en la época más fría del año y uno de los lugares más fríos del país.',
      en: 'Forest, snow and very long nights at the coldest time of year in one of the coldest places in the country.',
    },
    facts: [
      [{ es: 'Tiempo límite', en: 'Time limit' }, { es: '60 horas', en: '60 hours' }],
      [{ es: 'Temperatura', en: 'Temperature' }, { es: 'Hasta −43 °C', en: 'Down to −43 °C' }],
      [{ es: 'Desde', en: 'Since' }, { es: '2005', en: '2005' }],
    ],
    history: {
      es: [
        'Empezó en 2005 con diez personas y hoy es una de las grandes clásicas de invierno. La organizan voluntarios, y el número de plazas es limitado para que cada uno viva la ruta casi en soledad.',
        'Un año normal termina menos de la mitad. En 2007 solo lo consiguió el 20 %.',
      ],
      en: [
        'It began in 2005 with ten people and is now one of the great winter classics. It is run by volunteers, and places are limited so that everyone experiences the trail almost alone.',
        'In a normal year fewer than half finish. In 2007 only 20% did.',
      ],
    },
    features: {
      es: ['De International Falls a Tower, por la ruta estatal Arrowhead, una pista de motos de nieve.', 'Se puede hacer a pie, en bici, con esquís o en patinete de nieve.', 'A pie se tira de un trineo con saco, hornillo y comida.', 'Para entrar piden haber hecho una carrera de al menos 100 millas o una preparación equivalente.', 'Cuenta como clasificatoria para la Iditarod Trail Invitational.'],
      en: ['From International Falls to Tower along the Arrowhead State Trail, a snowmobile route.', 'It can be done on foot, by bike, on skis or by kick sled.', 'On foot, you pull a sled with sleeping bag, stove and food.', 'Entry requires a race of at least 100 miles or equivalent preparation.', 'It counts as a qualifier for the Iditarod Trail Invitational.'],
    },
    photos: [
      photo('arrowhead-1', 'Huellas de motos de nieve en el bosque Superior, al norte de Minnesota', 'Snowmobile tracks in Superior National Forest, northern Minnesota', 'Tony Webster', 'CC BY 2.0', 'Snowmobiling in the Superior National Forest, Minnesota (39074134380).jpg'),
      photo('arrowhead-2', 'Una pista nevada en el mismo bosque', 'A snowy track in the same forest', 'USDA Forest Service', PD, '171031-FS-Superior-SAR-sunandsnow (37382807994).jpg'),
      photo('arrowhead-3', 'Preparando un sendero de invierno en el norte de Minnesota', 'Grooming a winter trail in northern Minnesota', 'USDA Forest Service', PD, 'Superior National Forest, MN (20180227-FS-LSC-0278).jpg'),
    ],
  },
  {
    id: 'spartathlon',
    title: 'Spartathlon',
    place: { es: 'De Atenas a Esparta, Grecia', en: 'Athens to Sparta, Greece' },
    distance: { es: '246 km', en: '246 km' },
    coordinates: { lat: 37.9715, lng: 23.7257 },
    website: 'https://www.spartathlon.gr/en/',
    summary: {
      es: 'Tras los pasos de Filípides: de la Acrópolis a la estatua de Leónidas en día y medio.',
      en: 'In the footsteps of Pheidippides: from the Acropolis to the statue of Leonidas in a day and a half.',
    },
    facts: [
      [{ es: 'Tiempo límite', en: 'Time limit' }, { es: '36 horas', en: '36 hours' }],
      [{ es: 'Cuándo', en: 'When' }, { es: 'Finales de septiembre', en: 'Late September' }],
      [{ es: 'Desde', en: 'Since' }, { es: '1983', en: '1983' }],
    ],
    history: {
      es: [
        'Heródoto cuenta que Filípides corrió de Atenas a Esparta para pedir ayuda contra los persas y que llegó al día siguiente. En 1982 John Foden, oficial de la fuerza aérea británica, quiso saber si era posible: salió con cuatro compañeros, y tres de los cinco, él incluido, llegaron a Esparta.',
        'Un año después se corrió la primera Spartathlon, con 45 participantes de doce países. La ganó Yiannis Kouros. Desde entonces, quien llega toca los pies de Leónidas y recibe una corona de olivo.',
      ],
      en: [
        'Herodotus tells how Pheidippides ran from Athens to Sparta to ask for help against the Persians and arrived the next day. In 1982 John Foden, a British air force officer, wanted to know whether it was possible: he set off with four companions, and three of the five, himself included, reached Sparta.',
        'The first Spartathlon was run a year later, with 45 participants from twelve countries. Yiannis Kouros won it. Since then, those who arrive touch the feet of Leonidas and receive an olive wreath.',
      ],
    },
    features: {
      es: ['75 controles con hora de cierre: si llegas tarde, estás fuera.', 'El paso de Sangas, a 1.200 m, se sube de noche y con la mayor parte del camino ya en las piernas.', 'Hay que acreditar marca; por ejemplo, 100 km en menos de 10 horas en categoría masculina.', 'Unas 400 plazas, casi todas por sorteo entre quienes tienen la marca.'],
      en: ['75 checkpoints with closing times: arrive late and you are out.', 'The Sangas pass, at 1,200 m, is climbed at night with most of the route already in your legs.', 'A qualifying time is required; for example, 100 km in under 10 hours for men.', 'Around 400 places, most of them drawn by lottery among those who qualify.'],
    },
    photos: [
      photo('spartathlon-1', 'La Acrópolis al amanecer, la hora de la salida', 'The Acropolis at daybreak, when the race starts', 'Andrew Parlette', 'CC BY 4.0', 'Athens Acropolis at Daybreak.jpg'),
      photo('spartathlon-2', 'El canal de Corinto, hacia el kilómetro 80', 'The Corinth Canal, around kilometre 80', 'Elgaard', 'CC BY-SA 4.0', 'Korinth Canal 2019.jpg'),
      photo('spartathlon-3', 'Guerrero espartano conocido como Leónidas, siglo V a. C.', 'Spartan warrior known as Leonidas, 5th century BC', 'Pimpinellus', 'CC BY-SA 4.0', 'Leonidas Statue.jpg', 'center 25%'),
    ],
  },
  {
    id: 'badwater-135',
    title: 'Badwater 135',
    place: { es: 'Valle de la Muerte, Estados Unidos', en: 'Death Valley, United States' },
    distance: { es: '217 km', en: '217 km' },
    coordinates: { lat: 36.2297, lng: -116.7672 },
    website: 'https://www.badwater.com/event/badwater-135/',
    next: { date: '2027-07-19', es: '19 a 21 de julio de 2027', en: '19–21 July 2027' },
    raced: 'badwater-cape-fear-2023',
    summary: {
      es: 'En pleno julio, del punto más bajo de Norteamérica a las puertas del monte Whitney.',
      en: 'In the middle of July, from the lowest point in North America to the gateway of Mount Whitney.',
    },
    facts: [
      [{ es: 'Tiempo límite', en: 'Time limit' }, { es: '45 horas', en: '45 hours' }],
      [{ es: 'Desnivel positivo', en: 'Elevation gain' }, { es: '4.450 m', en: '4,450 m' }],
      [{ es: 'Desde', en: 'Since' }, { es: '1987', en: '1987' }],
    ],
    history: {
      es: [
        'Al Arnold lo intentó dos veces antes de conseguirlo en 1977: fue el primero en ir corriendo de Badwater a la cima del monte Whitney, y tardó 84 horas.',
        'Diez años después, cinco corredores tomaron la salida de la primera carrera oficial. Hoy la meta está en Whitney Portal, donde acaba la carretera y empieza el sendero a la cumbre.',
      ],
      en: [
        'Al Arnold tried twice before succeeding in 1977: he was the first to run from Badwater to the summit of Mount Whitney, and it took him 84 hours.',
        'Ten years later, five runners lined up for the first official race. Today the finish is at Whitney Portal, where the road ends and the trail to the summit begins.',
      ],
    },
    features: {
      es: ['Sale a 85 m bajo el nivel del mar y acaba a unos 2.530 m de altitud.', 'Todo por carretera, con un vehículo y de dos a cuatro personas de apoyo propias.', 'Solo por invitación: unos cien corredores al año.', 'Para solicitar plaza en 2027 sin haberla corrido antes piden al menos cuatro carreras de 100 millas o más.'],
      en: ['It starts 85 m below sea level and ends at about 2,530 m.', 'All on road, with your own vehicle and a crew of two to four.', 'By invitation only: around a hundred runners a year.', 'To apply for 2027 without having run it before, at least four races of 100 miles or more are required.'],
    },
    photos: [
      photo('badwater-1', 'Badwater Basin, la salida', 'Badwater Basin, the start', 'Dasturias', 'CC BY-SA 4.0', 'Badwater Basin in Death Valley.jpg'),
      photo('badwater-2', 'La carretera 190, al cruzar el nivel del mar', 'Highway 190, crossing sea level', 'Tuxyso', 'CC BY-SA 3.0', 'Elevation Sea Level Sign Death Valley 2013.jpg'),
      photo('badwater-3', 'La carretera a Whitney Portal, la subida final', 'The road to Whitney Portal, the final climb', 'daveynin', 'CC BY 2.0', 'Whitney Portal Road line can be seen front from us - Flickr - daveynin.jpg'),
    ],
  },
];
