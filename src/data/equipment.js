// Material obligatorio de la Atacama Crossing 2027, con la numeración de la lista oficial.
// Los requisitos están resumidos con mis palabras; lo que vale es el documento de la organización.
// Lo que lleva Álvaro en cada punto está en mochila.json, en la rama "datos".
export const EQUIPMENT_SOURCE = 'https://www.racingtheplanet.com/chile/atacama-crossing/equipment';
export const MAX_KG = 10; // peso total que recomiendan no superar
export const MIN_KCAL = 14000;

const item = (number, es, en, needEs, needEn) => ({ number, es, en, need: { es: needEs, en: needEn } });

export const GROUPS = [
  {
    id: 'carga',
    es: 'Cargar y beber',
    en: 'Carrying and drinking',
    items: [
      item(1, 'Mochila', 'Backpack', 'Que quepa todo; recomiendan de 25 a 32 litros', 'Big enough for everything; 25 to 32 litres recommended'),
      item(2, 'Bolsa impermeable', 'Waterproof bag', 'Una sola, de 35 litros o más', 'A single one, 35 litres or more'),
      item(3, 'Botellas de agua', 'Water bottles', 'Capacidad total de 2,5 litros', '2.5 litres in total'),
    ],
  },
  {
    id: 'dormir',
    es: 'Dormir',
    en: 'Sleeping',
    items: [item(4, 'Saco de dormir', 'Sleeping bag', 'Confort a 0 °C, contando la sábana de saco', 'Comfort rating of 0 °C, liner included')],
  },
  {
    id: 'ropa',
    es: 'Ropa y calzado',
    en: 'Clothing and shoes',
    items: [
      item(5, 'Zapatillas', 'Running shoes', '1 par; aconsejan 1 o 2 tallas más', '1 pair; one or two sizes up is advised'),
      item(6, 'Calcetines', 'Socks', '3 pares; recomiendan 6 o 7', '3 pairs; 6 or 7 recommended'),
      item(7, 'Mallas o pantalones', 'Tights or shorts', '2, y uno de pierna larga', '2, one of them full length'),
      item(8, 'Camiseta', 'Running shirt', '1; recomiendan 2, una de manga larga', '1; two recommended, one with long sleeves'),
      item(9, 'Prenda de abrigo', 'Warm top', 'De manga larga, mejor forro o plumas', 'Long-sleeved, ideally fleece or down'),
      item(10, 'Chaqueta impermeable', 'Waterproof jacket', 'Impermeable del todo y cortavientos', 'Fully waterproof and windproof'),
      item(11, 'Poncho de lluvia', 'Rain poncho', 'Transparente, para que se vea el dorsal', 'See-through, so the bib shows'),
      item(12, 'Gorra con cubrenuca', 'Cap with neck cover', 'Vale una gorra con un buff', 'A cap plus a Buff will do'),
      item(13, 'Gorro de abrigo', 'Warm hat', 'Un buff no vale', 'A Buff does not count'),
      item(14, 'Guantes', 'Gloves', '1 par, de dedo entero', '1 pair, full finger'),
      item(15, 'Gafas de sol', 'Sunglasses', '1, con protección UV; recomiendan 2', '1 pair with UV protection; two recommended'),
    ],
  },
  {
    id: 'seguridad',
    es: 'Luces y seguridad',
    en: 'Lights and safety',
    items: [
      item(16, 'Frontal y luz de repuesto', 'Headlamp and backup light', '2 luces; recomiendan 150 lúmenes o más', '2 lights; 150 lumens or more recommended'),
      item(17, 'Luz roja intermitente', 'Red flashing light', 'Detrás de la mochila, encendida de noche', 'On the back of the pack, on after dark'),
      item(18, 'Navaja o multiusos', 'Knife or multi-tool', 'Valen unas tijeras', 'Scissors will do'),
      item(19, 'Silbato', 'Whistle', 'Aparte; el del cierre de la mochila no vale', 'A separate one; a pack-buckle whistle does not count'),
      item(20, 'Espejo de señales', 'Signal mirror', 'Para pedir ayuda con el sol', 'To signal for help using the sun'),
      item(21, 'Saco de supervivencia', 'Survival bivvy bag', 'Cerrado y reflectante; una manta no vale', 'Closed and reflective; a blanket does not count'),
      item(22, 'Brújula', 'Compass', 'La del reloj no vale', 'A watch compass does not count'),
    ],
  },
  {
    id: 'botiquin',
    es: 'Sol, botiquín e higiene',
    en: 'Sun, first aid and hygiene',
    items: [
      item(23, 'Crema solar', 'Sunscreen', '60 ml o más, de protección alta', '60 ml or more, high SPF'),
      item(24, 'Protector labial', 'Lip sunscreen', 'Con protección solar', 'With sun protection'),
      item(25, 'Medicación', 'Medication', 'Para 7 días, con 12 analgésicos suaves como mínimo', '7-day supply, with at least 12 mild painkillers'),
      item(26, 'Kit para ampollas', 'Blister kit', '10 toallitas de alcohol, 2 agujas, 1 rollo de esparadrapo de papel, 1 de venda elástica adhesiva y 5 apósitos', '10 alcohol wipes, 2 needles, 1 roll of paper tape, 1 of elastic tape and 5 blister pads'),
      item(27, 'Venda de compresión', 'Compression bandage', '7,5 cm × 4,5 m como mínimo', 'At least 7.5 cm × 4.5 m'),
      item(28, 'Imperdibles', 'Safety pins', '10 como mínimo', 'At least 10'),
      item(29, 'Gel de alcohol', 'Alcohol gel', '60 ml o más; las toallitas no lo sustituyen', '60 ml or more; wipes are no substitute'),
      item(30, 'Papel higiénico o toallitas', 'Toilet paper or wipes', 'Para 7 días', '7-day supply'),
    ],
  },
  {
    id: 'parches',
    es: 'Parches',
    en: 'Patches',
    items: [
      item(31, 'Bandera de España', 'Spanish flag', '3 juegos, en las dos mangas de cada prenda', '3 sets, on both sleeves of every top'),
      item(32, 'Parches de la carrera', 'Race patches', '3 juegos; los envía la organización', '3 sets, sent by the organisers'),
    ],
  },
  {
    id: 'comida',
    es: 'Comida',
    en: 'Food',
    items: [
      item(33, 'Electrolitos', 'Electrolytes', 'Polvo para 30 litros, unas 45 pastillas o una mezcla', 'Powder for 30 litres, about 45 tablets, or a mix'),
      item(34, 'Comida para 7 días', '7 days of food', '14.000 kcal como mínimo, 2.000 al día, y aparte la cena de la noche anterior a la salida', 'At least 14,000 kcal, 2,000 a day, plus dinner for the night before the start'),
      item(35, 'Cubierto', 'Eating utensil', '1; aconsejan llevar otro de repuesto', '1; a spare is advised'),
    ],
  },
];

export const REQUIRED = GROUPS.flatMap((group) => group.items);

export const OPTIONAL = [
  [36, 'Tienda individual', 'Single tent'], [37, 'Esterilla', 'Sleeping pad'], [38, 'Polainas', 'Gaiters'], [39, 'Buff', 'Buff'],
  [40, 'Bastones', 'Trekking poles'], [41, 'Cuenco o taza', 'Bowl or cup'], [42, 'Calzado para el campamento', 'Camp shoes'],
  [43, 'Sujetador deportivo', 'Sports bra'], [44, 'Bolsas con cierre', 'Zip-lock bags'], [45, 'Toalla', 'Towel'],
  [46, 'Cepillo y pasta de dientes', 'Toothbrush and toothpaste'], [47, 'Reloj con GPS', 'GPS watch'], [48, 'Cámara', 'Camera'],
  [49, 'Teléfono', 'Phone'], [50, 'Cargador', 'Charger'], [51, 'Sábana de saco', 'Sleeping bag liner'], [52, 'Bolsa de pecho o de cintura', 'Chest or hip pack'],
  [53, 'Medias de compresión', 'Compression socks'], [54, 'Repelente de insectos', 'Insect repellent'], [55, 'Gafas para la arena', 'Sand goggles'],
].map(([number, es, en]) => ({ number, es, en }));
