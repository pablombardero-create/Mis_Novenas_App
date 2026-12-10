//Funciones
function Rezar_misterios(titulos, textos) {
    return textos.map((texto, indice) => ({
        tipo: "texto",
        titulo: titulos[indice],
        texto
    }));
}

function crearRecorridoRosario(misterios) {
    return [
        CREDO,
        ...misterios.flatMap(misterio => [misterio, ...Decena_Rosario]),
        SALVE,
        LetaniasRosario,
        OracionFinalRosario,
        Clausura
    ];
}

//Oraciones
// El padrenuestro, el avemaría y el gloria se cargan desde novenas.js.
  const JACULATORIA = `María, Madre de Gracia, Madre de amor y misericordia,
  defiendenos del enemigo y ampáranos ahora y en la hora de nuestra muerte 
  Amén`
  const JACULATORIA_FATIMA = `Oh Jesús mío, perdona nuestros pecados,
  libranos del fuego del infierno, 
  lleva al cielo a todas las almas,
  especialmente a las más necesitadas de tu misericordia.
  Amén`;
  const CREDO = `Creo en Dios, Padre todopoderoso,
    Creador del cielo y de la tierra. 
    Creo en Jesucristo, su único Hijo, nuestro Señor, 
    que fue concebido por obra y gracia del Espíritu Santo;
    nació de Santa María Virgen,
    padeció bajo el poder de Poncio Pilato,
    fue crucificado, muerto y sepultado,
    descendió a los infiernos,
    al tercer día resucitó de entre los muertos,
    subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso,
    desde allí ha de venir a juzgar a vivos y muertos.
    Creo en el Espíritu Santo,
    la santa Iglesia católica,
    la comunión de los santos,
    el perdón de los pecados,
    la resurrección de la carne
    y la vida eterna.
    Amén`;
  const SALVE = `Dios te salve, Reina y Madre de Misericordia, 
    vida, dulzura y esperanza nuestra; Dios te salve. 
    A ti llamamos los desterrados hijos de Eva;
    a ti suspiramos, gimiendo y llorando en este valle de lágrimas.
    Ea, pues, Señora abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos.
    Y después de este destierro, muéstranos a Jesús, 
    fruto bendito de tu vientre. 
    Oh clementísima, oh piadosa, oh dulce siempre Virgen María. 
    Ruega por nosotros, Santa Madre de Dios, 
    para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.
    Amén.`;

const LetaniasRosario = `Señor, ten piedad
Cristo, ten piedad
Señor, ten piedad.
Cristo, óyenos.
Cristo, escúchanos.

Dios Padre celestial - <strong>ten piedad de nosotros</strong>
Dios Hijo, Redentor del mundo, 
Dios Espíritu Santo, 
Trinidad Santa, un solo Dios,

Santa María - <strong>ruega por nosotros</strong>
Santa Madre de Dios,
Santa Virgen de las Vírgenes,
Madre de Cristo, 
Madre de la Iglesia, 
Madre de la misericordia, 
Madre de la Divina Gracia, 
Madre de la Esperanza, 
Madre purísima, 
Madre castísima, 
Madre siempre virgen,
Madre sin macha,
Madrid inmaculada, 
Madre amable, 
Madre admirable, 
Madre del Buen Consejo, 
Madre del Creador, 
Madre del Salvador, 
Virgen prudentísima, 
Virgen digna de veneración, 
Virgen digna de alabanza, 
Virgen poderosa, 
Virgen acogedora, 
Virgen fiel, 
Ideal de Santidad, 
Trono de la sabiduría, 
Causa de nuestra alegría, 
Obra maestra de la Gracia,
Modelo de entrega a Dios,
Rosa mística, 
Fuerte como la Torre de David, 
Hermosa como Torre de marfil, 
Valiosa como Casa de oro, 
Arca de la Nueva Alianza, 
Puerta del Cielo, 
Estrella de la mañana, 
Salud de los enfermos, 
Refugio de los pecadores, 
Consoladora de los afligidos, 
Auxilio de los cristianos, 
Reina de los Ángeles, 
Reina de los Patriarcas, 
Reina de los Profetas, 
Reina de los Apóstoles, 
Reina de los Mártires, 
Reina de los Confesores de la fe, 
Reina de las Vírgenes, 
Reina de todos los Santos, 
Reina concebida sin pecado original, 
Reina llevada a los Cielos, 
Reina del Santísimo Rosario, 
Reina de la familia, 
Reina de la paz.

Cordero de Dios, 
que quitas el pecado del mundo, 
<strong>perdónanos, Señor</strong>.

Cordero de Dios, 
que quitas el pecado del mundo, 
<strong>escúchanos, Señor</strong>.

Cordero de Dios, 
que quitas el pecado del mundo, 
<strong>ten misericordia de nosotros</strong>.

Ruega por nosotros, Santa Madre de Dios. 
<strong>Para que seamos dignos de las promesas de Cristo</strong>`;

const OracionFinalRosario = `Oremos: Señor y Dios Nuestro:
Te rogamos nos concedas como a servidores tuyos
gozar siempre de salud de alma y cuerpo
y por la intercesión de la gloriosa
de la Bienaventurada siempre Virgen María,
libranos de las tristezas de este mundo 
y otórganos las alegrías eternas.
Por Jesucristo Nuestro Señor.
Amén`;

const Clausura = "Ave María Purísima, sin pecado concebida"

const Decena_Rosario = [
    PADRE_NUESTRO,
    ...Array(10).fill(AVE_MARIA),
    GLORIA,
    JACULATORIA,
    JACULATORIA_FATIMA
];


// Misterios Gozosos
const TitulosMisteriosGozosos = [
    "Primer Misterio: La Encarnación del Hijo de Dios",
    "Segundo Misterio: La Visitación de María Santísima a su prima Santa Isabel",
    "Tercer Misterio: El Nacimiento de Jesús en Belén",
    "Cuarto Misterio: La presentación de Jesús en el Templo y la purificación de Nuestra Señora",
    "Quinto Misterio: El niño Jesús perdido y hallado en el Templo",
];
const ContenidoMisteriosGozosos = [
    `«Al sexto mes el ángel Gabriel fue enviado por Dios a una ciudad de Galilea, llamada Nazaret, a una virgen desposada con un hombre llamado José, de la estirpe de David; el nombre de la virgen era María» 
    (Lc 1,26-27).`,
    `«En aquellos días María se puso en camino y fue aprisa a la región montañosa, a una ciudad de Judá; entró en casa de Zacarías y saludó a Isabel. 
    Y sucedió que, en cuanto Isabel oyó el saludo de María, saltó de gozo el niño en su seno, e Isabel quedó llena de Espíritu Santo; y exclamando a voz en grito, dijo: "Bendita tú entre las mujeres y bendito el fruto de tu seno"» 
    (Lc 1, 39-42)`,
    `«Sucedió que por aquellos días salió un edicto de César Augusto ordenando que se empadronase todo el mundo. Este primer empadronamiento tuvo lugar siendo Cirino gobernador de Siria. Iban todos a empadronarse, cada uno a su ciudad. 
    Subió también José desde Galilea, de la ciudad de Nazaret, a Judea, a la ciudad de David, que se llama Belén, por ser él de la casa y familia de David, para empadronarse con María, su esposa, que estaba encinta. 
    Y sucedió que, mientras ellos estaban allí, se le cumplieron los días del alumbramiento, y dio a luz a su hijo primogénito, le envolvió en pañales y le acostó en un pesebre, porque no tenían sitio en el alojamiento» 
    (Lc 2,1-7).`,
    `«Cuando se cumplieron los ocho días para circuncidarle, se le dio el nombre de Jesús, como lo había llamado el ángel antes de ser concebido en el seno. Cuando se cumplieron los días de la purificación de ellos, según la Ley de Moisés, llevaron a Jesús a Jerusalén para presentarle al Señor, como está escrito en la Ley del Señor: Todo varón primogénito será consagrado al Señor y para ofrecer en sacrificio un par de tórtolas o dos pichones, conforme a lo que se dice en la Ley del Señor» 
    (Lc 2, 21-24).`,
    `«Sus padres iban todos los años a Jerusalén a la fiesta de la Pascua. Cuando tuvo doce años, subieron ellos como de costumbre a la fiesta y, al volverse, pasados los días, el niño Jesús se quedó en Jerusalén, sin saberlo sus padres... Y sucedió que al cabo de tres días, le encontraron en el Templo sentado en medio de los maestros, escuchándoles y preguntándoles; todos los que le oían, estaban estupefactos por su inteligencia y sus respuestas» 
    (Lc 2, 41-47)`,
];
const RezarGozosos = Rezar_misterios(TitulosMisteriosGozosos, ContenidoMisteriosGozosos);
const RezarMisteriosGozosos = crearRecorridoRosario(RezarGozosos);

// Misterios Dolorosos
const TitulosMisteriosDolorosos = [
    "Primer Misterio: La oración de Jesús en el huerto",
    "Segundo Misterio: Los azotes atado a la columna",
    "Tercer Misterio: La coronación de espinas",
    "Cuarto Misterio: Jesús con la Cruz a cuestas",
    "Quinto Misterio: La muerte de nuestro Señor Jesucristo en la Cruz",
];
const ContenidoMisteriosDolorosos = [
    `«Entonces Jesús fue con ellos a un huerto, llamado Getsemaní, y dijo a sus discípulos: 
    "Sentaos aquí mientras voy a orar". 
    Y tomando consigo a Pedro y a los dos hijos de Zebedeo, comenzó a sentir tristeza y angustia. Entonces les dijo: 
    "Mi alma está triste hasta el punto de morir; quedaos aquí y velad conmigo". 
    Y adelantándose un poco, cayó rostro en tierra, y suplicaba así: 
    "Padre mío, si es posible, que pase de mí esta copa, pero no sea como yo quiero, sino como quieras tú"» 
    (Mt 26, 36-39)`,
    `«Pilato puso en libertad a Barrabás; y a Jesús, después de haberlo hecho azotar, lo entregó para que fuera crucificado» 
    (Mt 27, 26)`,
    `«Entonces los soldados del procurador llevaron consigo a Jesús al pretorio y reunieron alrededor de él a toda la cohorte. Lo desnudaron y le echaron encima un manto de púrpura y, trenzando una corona de espinas, se la pusieron sobre la cabeza, y en su mano derecha una caña, y doblando la rodilla delante de él, le hacían burla diciendo: "Salve, Rey de los judíos"» 
    (Mt 27, 27-29)`,
    `«Entonces los soldados del procurador llevaron consigo a Jesús al pretorio y reunieron alrededor de él a toda la cohorte. Lo desnudaron y le echaron encima un manto de púrpura y, trenzando una corona de espinas, se la pusieron sobre la cabeza, y en su mano derecha una caña, y doblando la rodilla delante de él, le hacían burla diciendo: "Salve, Rey de los judíos"» 
    (Mt 27, 27-29)`,
    `«Llegados al lugar llamado "La Calavera", le crucificaron allí a él y a los dos malhechores, uno a la derecha y otro a la izquierda. Jesús decía: "Padre, perdónales, porque no saben lo que hacen"... Era ya eso de mediodía cuando, al eclipsarse el sol, hubo oscuridad sobre toda la tierra hasta la media tarde. El velo del Santuario se rasgó por medio y Jesús, dando un fuerte grito dijo: "Padre, en tus manos pongo mi espíritu" y, dicho esto, expiró» 
    (Lc  23, 33-46)`,
];
const RezarDolorosos = Rezar_misterios(TitulosMisteriosDolorosos, ContenidoMisteriosDolorosos);
const RezarMisteriosDolorosos = crearRecorridoRosario(RezarDolorosos);

// Misterios Luminosos
const TitulosMisteriosLuminosos = [
    "Primer Misterio: El bautismo del Señor",
    "Segundo Misterio: La autorrevelación de Jesús en las bodas de Caná",
    "Tercer Misterio: El anuncio del Reino de Dios invitaando a la conversión",
    "Cuarto Misterio: La Transfiguración del Señor",
    "Quinto Misterio: La institución de la Eucaristía en la Última Cena",
];
const ContenidoMisteriosLuminosos = [
    `«Bautizado Jesús, salió luego del agua; y en esto se abrieron los cielos y vio al Espíritu de Dios que bajaba en forma de paloma y venía sobre él. Y una voz que salía de los cielos decía: "Este es mi Hijo amado, en quien me complazco"» 
    (Mt 3,16-17)`,
    `«Tres días después se celebraba una boda en Caná de Galilea y estaba allí la madre de Jesús. Fue invitado también a la boda Jesús con sus discípulos. Y, como faltara vino, porque se había acabado el vino de la boda, le dice a Jesús su madre: "No tienen vino". Jesús le responde: "¿Qué tengo yo contigo, mujer? Todavía no ha llegado mi hora". Dice su madre a los sirvientes: "Haced lo que él os diga"» 
    (Jn 2, 1-5)`,
    `«El tiempo se ha cumplido y el Reino de Dios está cerca; convertíos y creed en el Evangelio» 
    (Mc 1, 15)`,
    `«Seis días después, Jesús tomó consigo a Pedro, a Santiago y a su hermano Juan, y los llevó aparte, a un monte alto. Y se transfiguró delante de ellos: su rostro se puso brillante como el sol y sus vestidos se volvieron blancos como la luz» 
    (Mt 17, 1-2)`,
    `«Mientras estaban comiendo, tomó Jesús pan y lo bendijo, lo partió y, dándoselo a sus discípulos, dijo: "Tomad, comed, éste es mi cuerpo"» 
    (Mt 26, 26)`,
];
const RezarLuminosos = Rezar_misterios(TitulosMisteriosLuminosos, ContenidoMisteriosLuminosos);
const RezarMisteriosLuminosos = crearRecorridoRosario(RezarLuminosos);

// Misterios Gloriosos
const TitulosMisteriosGloriosos = [
    "Primer Misterio: La Resurrección del Señor",
    "Segundo Misterio: La Ascensión de Jesús a los Cielos",
    "Tercer Misterio: La venida del Espíritu Santo la Virgen María y sobre los Apóstoles  en oración",
    "Cuarto Misterio: La Asunción de Nuestra Señora a los Cielos",
    "Quinto Misterio: La Coronación de María Santísima como Reina de Cielo y Tierra",
];
const ContenidoMisteriosGloriosos = [
    `«El primer día de la semana, muy de mañana, fueron al sepulcro llevando los aromas que habían preparado. Pero encontraron que la piedra había sido retirada del sepulcro, y entraron, pero no hallaron el cuerpo del Señor Jesús. No sabían qué pensar de esto, cuando se presentaron ante ellas dos hombres con vestidos resplandecientes. Ellas, despavoridas, miraban al suelo, y ellos les dijeron: "¿Por qué buscáis entre los muertos al que está vivo? No está aquí, ha resucitado"» 
    (Lc 24, 1-6)`,
    `«El Señor Jesús, después de hablarles, ascendió al cielo y se sentó a la derecha de Dios» 
    (Mc 16, 19)`,
    `«Al llegar el día de Pentecostés, estaban todos reunidos en un mismo lugar. De repente vino del cielo un ruido como el de una ráfaga de viento impetuoso, que llenó toda la casa en la que se encontraban. Se les aparecieron unas lenguas como de fuego que se repartieron y se posaron sobre cada uno de ellos; quedaron todos llenos del Espíritu Santo y se pusieron a hablar en otras lenguas, según el Espíritu les concedía expresarse» 
    (Hch 2, 1-4)`,
    `«Todas las generaciones me llamarán bienaventurada porque el Señor ha hecho obras grandes en mí» 
    (Lc 1, 48-49)`,
    `«Una gran señal apareció en el cielo: una mujer, vestida de sol, con la luna bajo sus pies, y una corona de doce estrellas sobre su cabeza» 
    (Ap 12, 1)`,
];
const RezarGloriosos = Rezar_misterios(TitulosMisteriosGloriosos, ContenidoMisteriosGloriosos);
const RezarMisteriosGloriosos = crearRecorridoRosario(RezarGloriosos);

// Definición de bloques de misterios del Rosario
const Rosario = [
{
id: "Gozosos",
nombre: "Misterios Gozosos",
imagen: "Gozosos.jpg",
dias: [1, 6],
recorrido: RezarMisteriosGozosos
},
{
id: "Dolorosos",
nombre: "Misterios Dolorosos",
imagen: "Dolorosos.jpg",
dias: [2, 5],
recorrido: RezarMisteriosDolorosos
},
{
id: "Gloriosos",
nombre: "Misterios Gloriosos",
imagen: "Gloriosos.jpg",
dias: [0, 3],
recorrido: RezarMisteriosGloriosos
},
{
id: "Luminosos",
nombre: "Misterios Luminosos",
imagen: "Luminosos.jpg",
dias: [4],
recorrido: RezarMisteriosLuminosos
},
];
