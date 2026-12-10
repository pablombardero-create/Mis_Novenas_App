//-------------
// Funciones
//-------------
// Inicio Bloque día oficial de comienzo de novena
function calcularPascua(año){
    // Algoritmo del cómputo eclesiástico (calendario gregoriano)
    const a = año % 19;
    const b = Math.floor(año / 100);
    const c = año % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31);
    const dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(año, mes - 1, dia);
}
function obtenerFechaFiestaParaAño(fechaOficial, año){
    if(fechaOficial.tipo === "fija"){
        return new Date(año, fechaOficial.mes - 1, fechaOficial.dia);
    }
    if(fechaOficial.tipo === "movible"){
        const fiesta = calcularPascua(año);
        fiesta.setDate(fiesta.getDate() + fechaOficial.offsetDesdePascua);
        return fiesta;
    }
    return null;
}
function calcularFechaOficialInicio(novena){
    const fechaOficial = novena?.fechaOficial;
    const duracion = contenidoNovenas[novena?.id]?.novena?.length;
    if(!fechaOficial || !duracion) return null;

    const hoy = new Date();
    hoy.setHours(0,0,0,0);
    const año = hoy.getFullYear();
    let inicio = obtenerFechaFiestaParaAño(fechaOficial, año);
    if(!inicio) return null;
    inicio.setDate(inicio.getDate() - duracion);
    if(inicio < hoy){
        inicio = obtenerFechaFiestaParaAño(fechaOficial, año + 1);
        inicio.setDate(inicio.getDate() - duracion);
    }
    return inicio;
}
// Fin Bloque día oficial de comienzo de novena

function crearDiasNovena(lectura, meditacion = null, oracionInicial = null, oracionFinal = null, titulos = null){
    return lectura.map((texto, index) => {
        const contenido = [];
        if (oracionInicial) {
            contenido.push({ tipo: "oracion", texto: oracionInicial });
        }
        const bloqueLectura = { tipo: "texto", texto: texto };
        if (titulos) {
            bloqueLectura.titulo = titulos[index];
        }
        contenido.push(bloqueLectura);
        if (meditacion) {
            contenido.push({ tipo: "texto", texto: meditacion[index] });
        }
        if (oracionFinal) {
            contenido.push({ tipo: "oracionFinal", texto: oracionFinal });
        }
        return { dia: index + 1, contenido };
    });
}

//-------------
// Oraciones Comunes
//-------------
  const GLORIA = `Gloria al Padre, al Hijo y al Espíritu Santo, 
  como era en el principio, ahora y siempre, 
  por los siglos de los siglos. 
  Amén.`;
  const AVE_MARIA = `Dios te salve, María, 
  llena eres de gracia, 
  el Señor es contigo. 
  Bendita tú eres entre todas las mujeres, 
  y bendito es el fruto de tu vientre, Jesús. 
  Santa María, Madre de Dios, 
  ruega por nosotros pecadores, 
  ahora y en la hora de nuestra muerte. 
  Amén.`;
  const PADRE_NUESTRO = `Padre Nuestro que estás en el Cielo, 
  santificado sea tu nombre; 
  venga a nosotros tu Reino; 
  hágase tu voluntad, así en la tierra como en el cielo, 
  danos hoy nuestro pan de cada día; 
  perdona nuestras ofensas, 
  como también nosotros perdonamos a los que nos ofenden; 
  no nos dejes caer en la tentación 
  y líbranos del mal. 
  Amén.`;
  const SEÑOR_MIO = `Señor mío Jesucristo,
  Dios y hombre verdadero,
  Creador, Padre, Redentor mío:
  por ser vos quien sois, bondad infinita,
  y porque os amo sobre todas las cosas,
  me pesa de todo corazón haberos ofendido,
  también me pesa porque podéis castigarme con las penas del infierno;
  por eso, ayudado de vuestra Divina Gracia,
  propongo firmemente nunca más pecar,
  confesarme y cumplir la penitencia que me fuere impuesta.
  Amén.`;
  const VEN_EN_MI_AUXILIO = `Dios mío, ven en mi auxilio.
            <strong>Señor, date prisa en socorrerme.</strong>`
      
//-------------------------------
//Novenas
//-------------------------------

// Novena del abandono
    // Oraciones específicas de la novena del abandono
        const AbandonoInicioCoronilla = "Señor, sea bendito tu nombre y hágase tu voluntad."
        const AbandonoFinalCoronilla = "Madre: soy tuyo, ahora y por siempre. A través de ti y contigo quiero pertenecer completamente a Jesús para siempre."
        const AbandonoJesus = "Oh Jesús, me abandono a Ti, ¡Ocúpate Tú de todo!";
        const AbandonoJesus2= "Oh Jesús, hágase tu voluntad y sea bendito tu santo nombre";
        const AbandonoMaria = "Madre María, me refugio en ti, ocúpate Tú";
        const AbandonoMaria2 = "Oh María, Madre mía, socórreme Tú.";
    // Coronilla del abandono
        const coronillaAbandono = [
            // INICIO
            AbandonoInicioCoronilla,
                // MISTERIO 1 (Jesús - 10 veces)
                ...Array(10).fill(AbandonoJesus),
                GLORIA,
                AbandonoJesus2,
                // MISTERIO 2 (María - 10 veces)
                ...Array(10).fill(AbandonoMaria),
                AVE_MARIA,
                AbandonoMaria2,
                // MISTERIO 3 (Jesús)
                ...Array(10).fill(AbandonoJesus),
                GLORIA,
                AbandonoJesus2,
                // MISTERIO 4 (María)
                ...Array(10).fill(AbandonoMaria),
                AVE_MARIA,
                AbandonoMaria2,
                // MISTERIO 5 (Jesús)
                ...Array(10).fill(AbandonoJesus),
                GLORIA,
                AbandonoJesus2,
            // FINAL
            PADRE_NUESTRO,
            AbandonoFinalCoronilla
        ];
    // Novena del Abandono
        const lecturaDiasAbandono = [
            "¿Por qué confundís vuestras mentes preocupándoos? Dejad que yo me ocupe de vuestros asuntos y todo estará tranquilo. Os digo de verdad que todo acto de verdadero, ciego y completo abandono a Mí, produce el efecto que deseáis y resuelve todas las situaciones difíciles",
            "Abandonarse a mí no significa agitarse, turbarse o perder la esperanza, ni significa ofrecerme una oración preocupada, pidiéndome que te siga y que transforme tu preocupación en oración. Preocuparse, estar agitado y querer pensar en las posibles consecuencias de todo es profundamente contrario a este acto de confianza. Una actitud así recuerda a la confusión que experimentan los niños cuando piden a su madre que les ayude en cualquier cosa, pero después intentan ocuparse ellos completamente solos, de modo que después la madre no consigue ayudarles como se debe. Abandonarse a mí significa cerrar los ojos del propio alma con serenidad, apartar los pensamientos ansiosos y dejarse en mis manos, en mi cuidado, de modo que tu obrar consista esencialmente en decir «ocúpate Tú»",
            "Consigo hacer tantas cosas cuando un alma, en necesidad espiritual y material me mira y me  dice “Ocúpate Tú” … después cierra los ojos y descansa. En el dolor, pedís que Yo actúe, pero que actúe según vuestro querer. Y haciendo así no os volvéis a Mí, sino que queréis que Yo me acomode a vuestras ideas. No sois enfermos que preguntan al médico qué hacer. No hagáis así sino rezad como os he enseñado en el Padre Nuestro “Sea santificado tu nombre” que para ti significa decir “Que Tú seas santificado en mi querer”. “Venga tu Reino” que significa que todo aquello que está en nosotros y en el mundo esté de acuerdo con tu voluntad, con tu reino. “Hágase tu voluntad así en la tierra como en el cielo”, que significa decir “Dios, en mi necesidad, haz lo que piensas que sea mejor para nosotros, sea para nuestra vida temporal o para la eterna”. Si me decís con sinceridad “Hágase tu voluntad”, esto equivale a decir “Encárgate tú”, Yo intervendré con toda mi omnipotencia y resolveré las situaciones más difíciles",
            "¿Veis que el mal crece en vez de debilitarse? No os preocupéis. Cierra los ojos y dime con fe:  “Hágase tu voluntad, ocúpate Tú”. Os digo que me ocuparé Yo, que intervendré como hace un médico y cumpliré cualquier milagro cuando haga falta. ¿Veis que el enfermo está empeorando? No os cabreéis, cerrad los ojos y decid “Ocúpate Tú”. Os digo que me ocuparé Yo y que no hay medicina más potente que mi intervención amorosa. Con mi amor, te prometo esto",
            "Y después os tendré que conducir por un camino distinto de aquel que veis, os prepararé, os llevaré en brazos. Lo haré de tal modo que os veréis a vosotros mismos como los niños que son adormecidos en los brazos de su madre, os encontraréis en la otra orilla del río. Aquello que os turba y que os hace sufrir tantísimo no es otra cosa que vuestra razón, vuestros pensamientos y vuestras preocupaciones, vuestro deseo de querer ocuparos a toda costa de aquello que os aflige",
            "No podéis dormir; queréis juzgarlo todo y verlo todo, y después os confiáis a las fuerzas humanas -o peor, a los hombres mismos, confiando en su ayuda-, esto es lo que obstaculiza mis palabras y mi voluntad. Oh, ¡Cuánto deseo de vosotros este acto de confianza, así podría ayudaros; y cuánto sufro cuando os veo tan agitados! Satanás quiere hacer exactamente eso: agitaros, alejaros de mi protección y arrojaros en las fauces de la iniciativa humana. Entonces, confía solo en Mí, descansa en Mí, abandónate en Mí en todo",
            "Yo realizo milagros en proporción a cuanto os abandonáis a Mí y no pensáis en vosotros mismos. Siembro tesoros de gracia cuando estáis en la pobreza más profunda. Ninguna persona sensata, ningún pensador, ha hecho jamás milagros, ni siquiera si son santos. Es quien se confía completamente a Dios quien realiza las obras divinas. Entonces, no te preocupes tú, porque tu mente es aguda y para ti es muy difícil ver el mal y después confiar en Mí y no pensar en ti mismo. Haced esto para todas vuestras necesidades, haced esto, todos vosotros, y veréis constantemente grandes milagros silenciosos. Me ocuparé de todo, te lo prometo",
            "Cerrad los ojos y dejaos llevar por la corriente de mi Gracia; cerrad los ojos y no penséis en el presente, alejad vuestro pensamiento del futuro como si lo estuvieseis apartando de la tentación. Descansad en Mí, creyendo en mi bondad, y os prometo con mi amor que si decís “Ocúpate tú”, me encargaré yo de todo; os consolaré, os libraré y os guiaré",
            "Rezad para que estéis siempre preparados a confiar y recibiréis gran paz y grandes recompensas, incluso cuando os conceda la gracia de la inmolación, del arrepentimiento y del amor. ¿Qué importancia tiene ahora el sufrimiento? ¿Tu situación te parece imposible? Cerrad los ojos y decid con toda vuestra alma: “Jesús, ocúpate tú”. No tengáis miedo, cuidaré todos vuestros asuntos y vosotros bendeciréis mi nombre haciendo un acto de humildad. Miles de oraciones no valen lo que un solo acto de abandono bien hecho, recordad bien esto. No hay ninguna novena que sea más eficaz que esta"
        ];
        const novenaAbandono = crearDiasNovena(lecturaDiasAbandono);
    // Letanías Abandono
        // NULL
    // Oración del Abandono
        const oracionAbandono = `
            Jesús a las almas: ¿Por qué os confundís agitándoos? Dejadme a mí el cuidado de vuestras cosas y todo
            se calmará. Os digo en verdad que cada acto de verdadero, ciego, completo abandono en mí, produce el 
            efecto que deseáis y resuelve las situaciones espinosas.
            Abandonarse a mí no significa romperse la cabeza, descomponerse y dispersarse, dirigiéndome después 
            una oración agitada para que yo os siga, y cambiar así la agitación en oración. Abandonarse significa 
            cerrar plácidamente los ojos del alma, apartar el pensamiento de la tribulación, y arrojarse en Mí para 
            que yo solo haga que os encontréis, como niños dormidos en los brazos maternos, en la otra orilla.
            Lo que os descompone y os hace un mal inmenso es vuestro razonamiento, vuestro pensamiento, vuestro 
            apremio y el querer a toda costa proveer vosotros a eso que os aflige. ¡Cuántas cosas obro yo cuando el 
            alma, tanto en sus necesidades espirituales como en las necesidades materiales, se dirige a mí, me mira, 
            y diciéndome: «Ocúpate tú», ¡cierra los ojos y descansa! 
            Tenéis pocas gracias cuando os agobiáis para producirlas, tenéis muchísimas cuando la oración es 
            abandono total en mí. Vosotros en el sufrimiento rezáis para que yo actúe, pero para que yo actúe como 
            vosotros creéis... No os dirigís a mí, sino que queréis que yo me adapte a vuestras ideas; no sois enfermos 
            que piden al médico la curación, sino, que se la sugieren. No hagáis así, sino rezad como os he enseñado 
            en el Pater: «Sea santificado tu nombre», es decir seas glorificado en esta necesidad mía; «Venga tu Reino», 
            es decir que todo concurra a tu Reino en nosotros y en el mundo; «Hágase tu Voluntad», o sea Ocúpate Tú.
            Si me decís de verdad: Hágase tu Voluntad, que es lo mismo que decir: «Ocúpate Tu», yo intervengo con 
            toda mi omnipotencia, y resuelvo las situaciones más cerradas. 
            He aquí, ¿tú ves que la desgracia acosa en lugar de decaer? No te agites, cierra los ojos y dime con 
            confianza: «Hágase tu Voluntad, ocúpate Tú». Te digo que yo me ocupo, que intervengo como médico, 
            y hago incluso un milagro cuando es necesario. ¿Tú ves que el enfermo empeora? No te descompongas, 
            sino cierra los ojos y di: «Ocúpate Tú». Te digo que yo me ocupo.
            Es contraria al abandono la preocupación, la agitación y el querer pensar en las consecuencias de un 
            hecho. Es como la confusión que causan los chicos, que pretenden que la madre piense en sus 
            necesidades, y quieren ocuparse ellos, interrumpiendo con sus ideas y sus caprichos infantiles su trabajo.
            Me ocupo solo cuando cerráis los ojos. Vosotros no dormís, queréis valorar todo, escrutar todo, confiando 
            solo en los hombres. Vosotros queréis pensar en todo, y os abandonáis así a las fuerzas humanas, o peor 
            a los hombres, confiando en su intervención. Es esto lo que interrumpe mis palabras y mis visiones de 
            las cosas. ¡Oh, cómo deseo yo de vosotros este abandono para beneficiaros, y cómo me aflijo viéndoos 
            agitados! Satanás tiende precisamente a esto: a agitaros para sustraeros a mi acción y arrojaros en presa 
            de las iniciativas humanas. Confiad por tanto solo en Mí, reposad en Mí, abandonaos en Mí en todo. 
            Yo hago milagros en proporción al pleno abandono en mí, y de que no penséis vosotros ¡Yo derramo 
            tesoros de gracias cuando vosotros estáis en la plena pobreza! Si tenéis vuestros resortes, aunque sean 
            pocos, o, si los buscáis, estáis en el campo natural, y seguís por tanto el recorrido natural de las cosas, que 
            está con frecuencia distorsionado por Satanás. Ningún pensador o ponderador ha hecho milagros, ni 
            siquiera entre los Santos. Obra divinamente quien se abandona en Dios.
            Cuando ves que las cosas se complican, di con los ojos del alma cerrados: «Jesús, ocúpate Tú». Y distráete, 
            porque tu mente es aguda... y para ti es difícil ver el mal. Confía en mí con frecuencia, distrayéndote de 
            ti mismo. Haz así para todas tus necesidades. Haced así todos, y veréis grandes, continuos y silenciosos 
            milagros. Os lo juro por mi amor. Yo me ocuparé os lo aseguro. Orad siempre con esta disposición de 
            abandono, y tendréis de ella grande paz y grande fruto, incluso cuando yo os hago la gracia de la 
            inmolación de reparación y de amor que impone el sufrimiento. ¿Te parece imposible? Cierra los ojos y 
            di con toda el alma: «Jesús, ocúpate Tú». No temas me ocupo yo. Y tú bendecirás mi nombre 
            humillándote. 
            Mil oraciones no valen tanto como un acto solo de confiado abandono: recuérdalo bien. No hay novena 
            más eficaz que ésta: «¡Oh Jesús me abandono en ti, ocúpate Tú!»
            `;

// Novena al Sagrado Corazón
    // Oraciones específicas del Sagrado Corazón
        const oracionletaníasSagradoCorazon = `Oh Dios todopoderoso y eterno, 
            mira el Corazón de tu amantísimo Hijo, 
            las alabanzas y satisfacciones que en nombre de los pecadores te ofrece 
            y concede el perdón a éstos que piden misericordia 
            en el nombre de tu mismo Hijo, Jesucristo, 
            el cual vive y reina contigo por los siglos de los siglos. 
            Amén`;
        const oracioninicionovenaSagradoCorazon = `¡Oh Corazón divinísimo de mi amado Jesús, 
            en quien la Santísima Trinidad depositó tesoros inmensos de celestiales gracias! 
            Concédeme un corazón semejante al tuyo: manso y humilde; 
            y la gracia que te pido en esta novena, 
            si es para mayor gloria de Dios, tu sagrada devoción y bien de mi alma. 
            Amén`;
        const oracionPadreEternonovenaSagradoCorazon = `¡Oh Padre Eterno! 
            Por medio del Corazón de Jesús, 
            mi Camino, mi Verdad y mi Vida, 
            llego a tu Majestad. 
            Por medio de este adorable Corazón, 
            te adoro por todos los hombres que no te adoran;
            te amo por todos los que no te aman; 
            te conozco por todos los que voluntariamente ciegos, no quieren conocerte. 
            Por este divinísimo Corazón deseo satisfacer a tu Majestad 
            todas las obligaciones que te tienen todos los hombres; 
            te ofrezco todas las almas redimidas con la preciosa Sangre de tu divino Hijo, 
            y te pido humildemente la conversión de todas por el mismo suavísimo Corazón. 
            No permitas que sea por más tiempo ignorado de ellas mi amado Jesús; 
            haz que vivan por Jesús, que murió por todas. 
            Presento también a tu Majestad, sobre este santísimo Corazón, 
            a tus siervos, mis amigos, y te pido los llenes de Tu Espíritu, 
            para que, siendo su protector el mismo deífico Corazón, 
            merezcan estar contigo eternamente. 
            Amén`;
        const oracionFinalnovenaSagradoCorazon = `¡Oh Corazón divinísimo de Jesús, 
            dignísimo de la adoración de los hombres y de los ángeles! 
            ¡Oh Corazón inefable y verdaderamente amable, 
            digno de ser adorado con infinitas alabanzas, 
            por ser fuente de todos los bienes, 
            por ser origen de todas las virtudes, 
            por ser el objeto en quien más se agrada toda la Santísima Trinidad entre todas las criaturas! 
            ¡Oh Corazón dulcísimo de Jesús! 
            Yo, profundísimamente te adoro con todo mi pobre corazón, 
            yo te alabo, yo te ofrezco las alabanzas todas 
            de los más amantes serafines y de toda Tu corte celestial 
            y todas las que te puede dar el Inmaculado Corazón de Tu Madre Santísima. 
            Amén.`;
        const InicioCoronillaSagradoCorazon = "Jesús, manso y humilde de Corazón, haz mi corazón semejante al Tuyo"
        const SCJ = "Sagrado Corazón de Jesús: En Ti confío";
        const InmaculadoCorazonMaria = "Inmaculado Corazón de María: Sé la Salvación del alma mía";
        const FinalCoronillaSagradoCorazon = `Bendito, alabado y adorado 
        sea el Sagrado Corazón de Jesús en el Santísimo Sacramento, 
        en todos los sagrarios del mundo, 
        en cada momento y hasta el fin de los tiempos. 
        Amén`;
    // Coronilla del Sagrado Corazón
        const coronillaSagradoCorazon = [
        // INICIO
            InicioCoronillaSagradoCorazon,
            // MISTERIO 1 
                ...Array(10).fill(SCJ),
                InmaculadoCorazonMaria,
            // MISTERIO 2 
                ...Array(10).fill(SCJ),
                InmaculadoCorazonMaria,
            // MISTERIO 3 
                ...Array(10).fill(SCJ),
                InmaculadoCorazonMaria,
            // MISTERIO 4 
                ...Array(10).fill(SCJ),
                InmaculadoCorazonMaria,
            // MISTERIO 5 
                ...Array(10).fill(SCJ),
                InmaculadoCorazonMaria,
        // FINAL
            FinalCoronillaSagradoCorazon,
            PADRE_NUESTRO,
            AVE_MARIA,
            GLORIA
    ];    
    // Novena al Sagrado Corazón
        const lecturaDiasSagradoCorazon = [
            `¡Oh Corazón sacratísimo, dulcísimo y manso de Jesús, que, con ferventísimos deseos y ardentísimo amor, deseas corregir y desterrar la sequedad y tibieza, de nuestros corazones! Inflama y consume las maldades e imperfecciones del mío, para que se abrase en tu amor.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amantísimo Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén.`,
            `¡Oh Corazón sacratísimo, dulcísimo y manso de Jesús, que, con ferventísimos deseos y ardentísimo amor, deseas corregir y desterrar la sequedad y tibieza, de nuestros corazones! Inflama y consume las maldades e imperfecciones del mío, para que se abrase en tu amor.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amantísimo Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón Santísimo de Jesús, camino para la mansión eterna y fuente de aguas vivas. Concédeme que siga tus sendas rectísimas para la perfección y para el cielo, y que beba de Ti el agua dulce y saludable de la verdadera virtud y devoción, que apaga la sed de todas las cosas temporales.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amantísimo Corazón, y la que ahora te pido, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón purísimo de Jesús, espejo cristalino en quien resplandece toda la perfección. Concédeme que yo pueda contemplarte perfectamente, para que aspire a formar mi corazón a tu semejanza, en la oración, en la acción y en todos mis pensamientos, palabras y obras. Que mire como Tú, que comprenda como Tú, que ame como Tú.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amante Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón dulcísimo de Jesús, templo de la Santísima Trinidad venerada, por quien se perfeccionan todas nuestras obras. Yo te ofrezco las mías, aunque tan imperfectas, para que supliendo Tú mi negligencia, puedan aparecer muy perfectas y agradables ante el divino acatamiento.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amante Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón amplísimo de Jesús, templo sagrado donde me mandas habite con toda mi alma, potencias y sentidos, gracias te doy por la inexplicable quietud, sosiego y gozo que yo he hallado en este templo hermoso de la paz, donde descansaré gustoso eternamente.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amante Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón clementísimo de Jesús, bondadosamente inclinado a ayudarnos siempre, por el cual ofreció el Eterno Padre que oiría siempre nuestras oraciones, diciendo: «Pídeme por el Corazón de mi amantísimo Hijo Jesús; por este Corazón te oiré, y alcanzarás cuanto me pides». Presento sobre Ti a tu Eterno Padre todas mis peticiones, para conseguir el fruto que deseo.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti oh amante Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón amantísimo de Jesús, trono ígneo y lucidísimo, inflamado en el amor de los hombres, a quienes deseas abrasados mutuamente en Tu amor. Yo deseo vivir siempre respirando llamas de Amor Divino en que me abrase, y con que encienda a todo el mundo, para que te responda amante y obsequioso
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amante Corazón, y la que te pido ahora, si es para mayor gloria de Dios, adoración y devoción tuya, y bien de mi alma. Amén`,
            `Oh Corazón dolorosísimo de Jesús, que para ablandar nuestra dureza y hacer más patente el amor con que padeciste tantos dolores y penas para salvarnos, los quisiste representar en la cruz, corona de espinas y herida de la lanza, con que te manifestaste paciente y amante al mismo tiempo.
            Dame la gracia de resarcir las injurias e ingratitudes hechas contra Ti, oh amante Corazón, y la que te pido ahora, si es para mayor gloria de Dios, culto tuyo y bien de mi alma. Amén`
        ];
        const novenaSagradoCorazon = crearDiasNovena(lecturaDiasSagradoCorazon, null, oracioninicionovenaSagradoCorazon, oracionFinalnovenaSagradoCorazon);
    // Letanías del Sagrado Corazón
        const letaniasSagradoCorazon = `
            Señor, ten piedad
            Cristo, ten piedad
            Señor, ten piedad
            Cristo, óyenos.
            Cristo, escúchanos.

            Dios, Padre Celestial, (Ten piedad de nosotros)
            Dios Hijo, Redentor del mundo, 
            Dios, Espíritu Santo, 
            Trinidad Santa, un solo Dios, 

            Corazón de Jesús, Hijo del Eterno Padre, 
            Corazón de Jesús, formado en el seno de la Virgen Madre por el Espíritu Santo, 
            Corazón de Jesús, unido sustancialmente al Verbo de Dios, 
            Corazón de Jesús, templo santo de Dios, 
            Corazón de Jesús, tabernáculo del Altísimo, 
            Corazón de Jesús, casa de Dios y puerta del cielo, 
            Corazón de Jesús, horno ardiente de caridad, 
            Corazón de Jesús, santuario de la justicia y del amor, 
            Corazón de Jesús, lleno de bondad y de amor, 
            Corazón de Jesús, abismo de todas las virtudes, 
            Corazón de Jesús, digno de toda alabanza, 
            Corazón de Jesús, Rey y centro de todos los corazones, 
            Corazón de Jesús, en quien se hallan todos los tesoros de la sabiduría, y de la ciencia, 
            Corazón de Jesús, en quien reside toda la plenitud de la divinidad, 
            Corazón de Jesús, en quien el Padre se complace, 
            Corazón de Jesús, de cuya plenitud todos hemos recibido, 
            Corazón de Jesús, deseado de los eternos collados, 
            Corazón de Jesús, paciente y lleno de misericordia, 
            Corazón de Jesús, generoso para todos los que te invocan, 
            Corazón de Jesús, fuente de vida y santidad, 
            Corazón de Jesús, propiciación por nuestros pecados, 
            Corazón de Jesús, triturado por nuestros pecados, 
            Corazón de Jesús, hecho obediente hasta la muerte, 
            Corazón de Jesús, traspasado por una lanza, 
            Corazón de Jesús, fuente de todo consuelo, 
            Corazón de Jesús, vida y resurrección nuestra, 
            Corazón de Jesús, paz y reconciliación nuestra, 
            Corazón de Jesús, víctima por los pecadores, 
            Corazón de Jesús, salvación de los que en ti esperan, 
            Corazón de Jesús, esperanza de los que en ti mueren, 
            Corazón de Jesús, delicia de todos los santos, 

            Cordero de Dios, que quitas el pecado del mundo -Perdónanos, Señor
            Cordero de Dios, que quitas el pecado del mundo -Escúchanos, Señor
            Cordero de Dios, que quitas el pecado del mundo -Ten piedad de nosotros

            Jesús, manso y humilde de Corazón - haz nuestro corazón semejante al tuyo
            `;
    // Oración del Sagrado Corazón
        const oracionSagradoCorazon = [
            oracioninicionovenaSagradoCorazon,
            oracionPadreEternonovenaSagradoCorazon,
            oracionletaníasSagradoCorazon,
            oracionFinalnovenaSagradoCorazon
        ];

// Novena a la Divina Misericordia
    // Oraciones específicas de la novena a la Divina Misericordia
        const PadreEterno = `Padre Eterno, te ofrezco el Cuerpo y la Sangre, el Alma y la Divinidad 
        de tu amadísimo Hijo, nuestro Señor Jesucristo, 
        por el perdón de nuestros pecados y los del mundo entero`;
        const SuPasion = "Por su dolorosa Pasión, ten misericordia de nosotros y del mundo entero";
        const SantoDios = `Santo Dios, Santo Fuerte, Santo Inmortal, 
        ten misericordia de nosotros y del mundo entero`;
        const AguaySangre = "¡Oh Agua y Sangre que brotaste del Sagrado Corazón de Jesús como una fuente de misericordia para nosotros, en Ti confío!";
    // Coronilla a la Divina Misericordia
        const coronillaDivinaMisericordia = [
            // INICIO
                "Misericordia Divina, en Ti confío",
                // MISTERIO 1 
                    PadreEterno,
                    ...Array(10).fill(SuPasion),
                    SantoDios,
                // MISTERIO 2
                    PadreEterno,
                    ...Array(10).fill(SuPasion),
                    SantoDios,
                // MISTERIO 3
                    PadreEterno,
                    ...Array(10).fill(SuPasion),
                    SantoDios,
                // MISTERIO 4
                    PadreEterno,
                    ...Array(10).fill(SuPasion),
                    SantoDios,
                // MISTERIO 5
                    PadreEterno,
                    ...Array(10).fill(SuPasion),
                    SantoDios,
            // FINAL
                AguaySangre
        ];

    // Novena a la Divina Misericordia
        const lecturaDiasDivinaMisericordia = [
            `Hoy, tráeme a toda la humanidad y especialmente a todos los pecadores, y sumérgelos en el mar de mi misericordia. De esta forma me consolarás de la amarga tristeza en que me sumerge la pérdida de las almas.
            Jesús tan misericordioso, cuya naturaleza es la de tener compasión de nosotros y de perdonarnos, no mires nuestros pecados, sino la confianza que depositamos en tu bondad infinita. Acógenos en la morada de tu muy compasivo Corazón y nunca nos dejes salir de Él. Te lo suplicamos por tu amor que te une al Padre y al Espíritu Santo.
            Padre eterno, mira con misericordia a toda la humanidad y especialmente a los pobres pecadores que están encerrados en el Corazón de Jesús lleno de compasión, y por su dolorosa Pasión muéstranos tu misericordia para que alabemos su omnipotencia por los siglos de los siglos. Amén.`,
            `Hoy, tráeme a las almas de los sacerdotes y las almas de los religiosos, y sumérgelas en mi misericordia insondable. Fueron ellas las que me dieron fortaleza para soportar mi amarga Pasión. A través de ellas, como a través de canales, mi misericordia fluye hacia la humanidad.
            Jesús misericordiosísimo, de quien procede todo bien, aumenta tu gracia en nosotros para que realicemos dignas obras de misericordia, de manera que todos aquellos que nos vean, glorifiquen al Padre de misericordia que está en el cielo.
            Padre eterno, mira con misericordia al grupo elegido de tu viña, a las almas de los sacerdotes y a las almas de los religiosos; otórgales el poder de tu bendición. Por el amor del Corazón de tu Hijo, en el cual están encerradas, concédeles el poder de tu luz para que puedan guiar a otros en el camino de la salvación, y a una sola voz canten alabanzas de tu misericordia sin límite por los siglos de los siglos. Amén.`,
            `Hoy, tráeme a todas las almas devotas y fieles, y sumérgelas en el mar de mi misericordia. Estas almas me consolaron a lo largo del Vía Crucis. Fueron una gota de consuelo en medio de un mar de amargura.
            Jesús infinitamente compasivo, que desde el tesoro de tu misericordia les concedes a todos tus gracias en gran abundancia, acógenos en la morada de tu clementísimo Corazón y nunca nos dejes escapar de Él. Te lo suplicamos por el inconcebible amor tuyo con que tu Corazón arde por el Padre celestial.
            Padre eterno, mira con misericordia a las almas fieles como herencia de tu Hijo y por su dolorosa Pasión, concédeles tu bendición y rodéalas con tu protección constante para que no pierdan el amor y el tesoro de la santa fe, sino que con toda la legión de los ángeles y los santos, glorifiquen tu infinita misericordia por los siglos de los siglos. Amén.`,
            `Hoy, tráeme a los paganos y aquellos que todavía no me conocen. También pensaba en ellos durante mi amarga Pasión y su futuro celo consoló mi Corazón. Sumérgelos en el mar de mi misericordia.
            Jesús compasivísimo, que eres la luz del mundo entero. Acoge en la morada de tu piadosísimo Corazón a las almas de los paganos que todavía no te conocen. Que los rayos de tu gracia las iluminen para que también ellas unidas a nosotros, ensalcen tu misericordia admirable y no las dejes salir de la morada de tu compasivísimo Corazón.
            Padre eterno, mira con misericordia a las almas de los paganos y de los que todavía no te conocen, pero que están encerrados en el muy compasivo Corazón de Jesús. Atráelas hacia la luz del Evangelio. Estas almas desconocen la gran felicidad que es amarte. Concédeles que también ellas ensalcen la generosidad de tu misericordia por los siglos de los siglos. Amén.`,
            `Hoy, tráeme a las almas de los hermanos separados, y sumérgelas en el mar de mi misericordia. Durante mi amarga Pasión, desgarraron mi cuerpo y mi Corazón, es decir, mi Iglesia. Según regresan a la Iglesia, mis llagas cicatrizan y de este modo alivian mi Pasión.
            Jesús sumamente misericordioso, que eres la bondad misma, Tú no niegas la luz a quienes te la piden. Acoge en la morada de tu muy compasivo Corazón a las almas de los hermanos separados y llévalas con tu luz a la unidad con la Iglesia; no las dejes alejarse de la morada de tu compasivísimo Corazón, sino haz que también ellas glorifiquen la generosidad de tu misericordia.
            Padre eterno, mira con misericordia a las almas de los hermanos separados que han malgastado tus beneficios y han abusado de tus gracias por persistir obstinadamente en sus errores. No mires sus errores, sino el amor de tu Hijo y su amarga Pasión que sufrió por ellos ya que también ellos están acogidos en el sumamente compasivo Corazón de Jesús. Haz que también ellos glorifiquen tu gran misericordia por los siglos de los siglos. Amén.`,
            `Hoy, tráeme a las almas mansas y humildes y a las almas de los niños pequeños, y sumérgelas en mi misericordia. Éstas son las almas más semejantes a mi Corazón. Ellas me fortalecieron durante mi amarga agonía. Las veía como ángeles terrestres que velarían al pie de mis altares. Sobre ellas derramo torrentes enteros de gracias. Solamente el alma humilde es capaz de recibir mi gracia; concedo mi confianza a las almas humildes.
            Jesús, tan misericordioso, Tú mismo has dicho: “Aprendan de mí que soy manso y humilde de corazón”. Acoge en la morada de tu compasivísimo Corazón a las almas mansas y humildes y a las almas de los niños pequeños. Estas almas llevan a todo el cielo al éxtasis y son las preferidas del Padre celestial. Son un ramillete perfumado ante el trono de Dios, de cuyo perfume se deleita Dios mismo. Estas almas tienen una morada permanente en tu compasivísimo Corazón y cantan sin cesar un himno de amor y misericordia por la eternidad.
            Padre eterno, mira con misericordia a las almas mansas y humildes y a las almas de los niños pequeños que están encerradas en el muy compasivo Corazón de Jesús. Estas almas son las más semejantes a tu Hijo. Su fragancia asciende desde la tierra y alcanza tu trono. Padre de misericordia y de toda bondad, te suplico por el amor que tienes por estas almas y el gozo que te proporcionan, bendice al mundo entero para que todas las almas canten juntas las alabanzas de tu misericordia por los siglos de los siglos. Amén.`,
            `Hoy, tráeme a las almas que veneran y glorifican mi misericordia de modo especial y sumérgelas en mi misericordia. Estas almas son las que más lamentaron mi Pasión y penetraron más profundamente en mi espíritu. Ellas son un reflejo viviente de mi Corazón compasivo. Estas almas resplandecerán con un resplandor especial en la vida futura. Ninguna de ellas irá al fuego del infierno. Defenderé de modo especial a cada una en la hora de la muerte.
            Jesús misericordiosísimo, cuyo Corazón es el amor mismo, acoge en la morada de tu compasivísimo Corazón a las almas que veneran y ensalzan de modo particular la grandeza de tu misericordia. Estas almas son fuertes con el poder de Dios mismo. En medio de toda clase de aflicciones y adversidades siguen adelante confiadas en tu misericordia, y unidas a ti, cargan sobre sus hombros a toda la humanidad. Estas almas no serán juzgadas severamente, sino que tu misericordia las protegerá en la hora de la muerte.
            Padre eterno, mira con misericordia a aquellas almas que glorifican y veneran tu mayor atributo, es decir, tu misericordia insondable y que están encerradas en el compasivísimo Corazón de Jesús. Estas almas son un Evangelio viviente, sus manos están llenas de obras de misericordia y sus corazones, desbordantes de gozo, te cantan, oh Altísimo, un cántico de misericordia. Te suplico, oh Dios, muéstrales tu misericordia según la esperanza y la confianza que han puesto en ti. Que se cumpla en ellas la promesa de Jesús quien les dijo: A las almas que veneren esta infinita misericordia mía, Yo mismo las defenderé como mi gloria durante sus vidas y especialmente en la hora de la muerte.`,
            `Hoy, tráeme a las almas que están en la cárcel del purgatorio y sumérgelas en el abismo de mi misericordia. Que los torrentes de mi sangre refresquen el ardor del purgatorio. Todas estas almas son muy amadas por mí. Ellas cumplen con el justo castigo que se debe a mi justicia. Está en tu poder llevarles alivio. Haz uso de todas las indulgencias del tesoro de mi Iglesia y ofrécelas en su nombre… Oh, si conocieras los tormentos que ellas sufren ofrecerías continuamente por ellas las limosnas del espíritu y saldarías las deudas que tienen con mi justicia.
            Jesús misericordiosísimo. Tú mismo has dicho que deseas la misericordia; heme aquí que llevo a la morada de tu muy compasivo Corazón a las almas del purgatorio, almas que te son muy queridas, pero que deben pagar su culpa adeudada a tu justicia. Que los torrentes de Sangre y Agua que brotaron de tu Corazón, apaguen el fuego del purgatorio para que también allí sea glorificado el poder de tu misericordia.
            Padre eterno, mira con misericordia a las almas que sufren en el purgatorio y que están encerradas en el muy compasivo Corazón de Jesús. Te suplico por la dolorosa Pasión de Jesús, tu Hijo, y por toda la amargura con la cual su sacratísima alma fue inundada, muestra tu misericordia a las almas que están bajo tu justo escrutinio. No las mires sino a través de las heridas de Jesús, tu amadísimo Hijo, ya que creemos que tu bondad y tu compasión no tienen límites. Amén.`,
            `Hoy, tráeme a las almas tibias y sumérgelas en el abismo de mi misericordia. Estas almas son las que más dolorosamente hieren mi Corazón. A causa de las almas tibias, mi alma experimentó la más intensa repugnancia en el Huerto de los Olivos. A causa de ellas dije: Padre, aleja de mí este cáliz, si es tu voluntad. Para ellas, la última tabla de salvación consiste en recurrir a mi misericordia.
            Jesús piadosísimo, que eres la compasión misma, te traigo a las almas tibias a la morada de tu piadosísimo Corazón. Que estas almas heladas que se parecen a cadáveres y te llenan de gran repugnancia se calienten con el fuego de tu amor puro. Oh Jesús tan compasivo, ejercita la omnipotencia de tu misericordia y atráelas al mismo ardor de tu amor y concédeles el amor santo, porque Tú lo puedes todo.
            Padre eterno, mira con misericordia a las almas tibias que, sin embargo, están acogidas en el piadosísimo Corazón de Jesús. Padre de la misericordia, te suplico por la amarga Pasión de tu Hijo y por su agonía de tres horas en la cruz, permite que también ellas glorifiquen el abismo de tu misericordia. Amén.`
        ];
        const novenaDivinaMisericordia = crearDiasNovena(lecturaDiasDivinaMisericordia);
    //Letanía de la Divina Misericordia
        const letaniasDivinaMisericordia = `
            Señor, ten piedad 
            Cristo, ten piedad 
            Señor, ten piedad

            Cristo, óyenos
            Cristo, escúchanos 

            Dios, Padre celestial - (Ten misericordia de nosotros)
            Dios Hijo Redentor del mundo
            Dios Espíritu Santo
            Trinidad Santa, un solo Dios

            Misericordia Divina, que brota del seno del Padre - (En Ti confío)
            Misericordia Divina, supremo atributo de Dios
            Misericordia Divina, misterio incomprensible
            Misericordia Divina, fuente que brota del misterio de la Santísima Trinidad
            Misericordia Divina, insondable para todo entendimiento humano o angélico
            Misericordia Divina, de donde brotan toda vida y felicidad
            Misericordia Divina, más sublime que los cielos
            Misericordia Divina, fuente de milagros y maravillas
            Misericordia Divina, que abarca todo el universo
            Misericordia Divina, que baja al mundo en la Persona del Verbo Encarnado
            Misericordia Divina, que emanó de la herida abierta del Corazón de Jesús
            Misericordia Divina, encerrada en el Corazón de Jesús para nosotros y especialmente para los pecadores
            Misericordia Divina, impenetrable en la institución de la Sagrada Hostia
            Misericordia Divina, en la institución de la Santa Iglesia
            Misericordia Divina, en el sacramento del Santo Bautismo
            Misericordia Divina, en nuestra justificación por Jesucristo
            Misericordia Divina, que nos acompaña durante toda la vida
            Misericordia Divina, que nos abraza especialmente a la hora de la muerte
            Misericordia Divina, que nos otorga la vida inmortal
            Misericordia Divina, que nos acompaña en cada momento de nuestra vida
            Misericordia Divina, que nos protege del fuego infernal
            Misericordia Divina, en la conversión de los pecadores empedernidos
            Misericordia Divina, asombro para los ángeles, incomprensible para los Santos
            Misericordia Divina, insondable en todos los misterios de Dios
            Misericordia Divina, que nos rescata de toda miseria
            Misericordia Divina, fuente de nuestra felicidad y deleite
            Misericordia Divina, que de la nada nos llamó a la existencia
            Misericordia Divina, que abarca todas las obras de sus manos
            Misericordia Divina, corona de todas las obras de Dios
            Misericordia Divina, en la que estamos todos sumergidos
            Misericordia Divina, dulce consuelo para los corazones angustiados
            Misericordia Divina, única esperanza de las almas desesperadas
            Misericordia Divina, remanso de corazones, paz ante el temor
            Misericordia Divina, gozo y éxtasis de las almas santas
            Misericordia Divina, que infunde esperanza, perdida ya toda esperanza

            Cordero de Dios, que quitas los pecados del mundo. Perdónanos, Señor.
            Cordero de Dios, que quitas los pecados del mundo. Escúchanos, Señor.
            Cordero de Dios, que quitas los pecados del mundo. Ten misericordia de nosotros.

            Las Misericordias de Dios son más grandes que todas sus obras. 
            Por eso cantaré las Misericordias de Dios para siempre.
            `;
        //Oración de la Divina Misericordia
            //Null

// Novena al Espíritu Santo
    // Oraciones específicas de la novena al Espíritu Santo
        const VenPorMaria = `"Ven Espíritu Santo, ven por María"`;
        const QueHare = `Espíritu Santo, vida mía, ¿Qué haré yo sin ti?`;
        const VeniCreator = `Ven Espíritu Creador
        visita nuestra mente
        llena de tu amor
        el corazón que has creado.
        ¡Oh dulce Consolador!
        ¡Don del Padre Altísimo!
        Agua Viva, Fuego, Amor,
        Santo Crisma del Alma,
        Dedo de la mano de Dios,
        Promesa del Salvador:
        Derrama tus siete dones,
        suscita en nosotros la Palabra.
        Sé luz del intelecto,
        llama ardiente en el corazón,
        sana nuestras heridas
        con el bálsamo de tu amor.
        Defiéndenos del Enemigo,
        danos el don de la paz
        tu guía invencible
        nos preserve del mal.
        ¡Oh luz de eterna Sabiduría!
        Desvélanos del gran Misterio
        de Dios Padre y del Hijo
        Unidos en un solo amor.
        Amén.`
        const SecuenciaPentecostes =  `Ven Espíritu Divino,
        manda tu luz desde el cielo,
        Padre amoroso del pobre;
        don en tus dones espléndido;
        luz que penetra las almas;
        fuente del mayor consuelo.

        Ven, dulce huésped del alma,
        descanso de nuestro esfuerzo,
        tregua en el duro trabajo,
        brisa en las horas de fuego,
        gozo que enjuga las lágrimas
        y reconforta en los duelos.

        Entra hasta el fondo del alma,
        divina luz y enriquécenos.
        Mira el vacío del hombre
        si Tú le faltas por dentro;
        mira el poder del pecado
        cuando no envías tu aliento.

        Riega la tierra en sequía,
        sana el corazón enfermo,
        lava las manchas, 
        infunde calor de vida en el hielo,
        doma el espíritu indómito,
        guía al que tuerce el sendero.

        Reparte tus Siete Dones
        según la fe de tus siervos.
        Por tu bondad y tu gracia
        dale al esfuerzo su mérito;
        salva al que busca salvarse
        y danos tu gozo eterno.`

    // Coronilla al Espíritu Santo
        const coronillaEspirituSanto = [
            // INICIO
                SecuenciaPentecostes,
                // MISTERIO 1 
                    ...Array(10).fill(VenPorMaria),
                    QueHare,
                // MISTERIO 2 
                    ...Array(10).fill(VenPorMaria),
                    QueHare,
                // MISTERIO 3 
                    ...Array(10).fill(VenPorMaria),
                    QueHare,
                // MISTERIO 4 
                    ...Array(10).fill(VenPorMaria),
                    QueHare,
                // MISTERIO 5 
                    ...Array(10).fill(VenPorMaria),
                    QueHare,
            // FINAL
                PADRE_NUESTRO,
                AVE_MARIA,
                GLORIA
        ];
    // Novena al Espíritu Santo
        const lecturaDiasEspirituSanto = [
            "Ven, Espíritu Santo, por tu don de Sabiduría, concédenos la gracia de apreciar y estimar los bienes del cielo y muéstranos los medios para alcanzarlos",
            "Ven, Espíritu Santo, por tu don de Entendimiento, ilumina nuestras mentes respecto a los misterios de la salvación, para que podamos comprenderlos perfectamente y abrazarlos con fervor",
            "Ven, Espíritu Santo, por tu don de Consejo, inclina nuestros corazones a actuar con rectitud y justicia para beneficio de nosotros mismos y de nuestros semejantes",
            "Ven, Espíritu Santo, por tu don de Fortaleza, fortalécenos con tu gracia contra los enemigos de nuestra alma, para que podamos obtener la corona de la victoria",
            "Ven, Espíritu Santo, por tu don de Ciencia, enséñanos a vivir entre las cosas terrenas para así no perder las eternas",
            "Ven, Espíritu Santo, por tu don de Piedad, inspíranos a vivir sobria, justa, y piadosamente en esta vida, para alcanzar el cielo en la otra vida",
            "Ven, Espíritu Santo, por tu don de Temor de Dios, hiere nuestros cuerpos con tu temor para así trabajar por la salvación de nuestras almas"
        ];
        const novenaEspirituSanto = crearDiasNovena(lecturaDiasEspirituSanto, null, VeniCreator, GLORIA);

   // Letanía al Espíritu Santo 
        const letaniasEspirituSanto = `
            Señor, ten piedad de nosotros.
            Cristo, ten piedad de nosotros.
            Señor, ten piedad de nosotros.
            Cristo, óyenos.
            Cristo, escúchanos.
            Dios, Padre Celestial, (TEN PIEDAD DE NOSOTROS)
            Dios Hijo, Redentor del mundo, 
            Dios, Espíritu Santo, 
            Trinidad Santa, un solo Dios,
            Divina Esencia, Dios verdadero y único,
            Espíritu de verdad y de sabiduría,
            Espíritu de santidad y de justicia,
            Espíritu de entendimiento y de consejo,
            Espíritu de caridad y de gozo,
            Espíritu de paz y de paciencia,
            Espíritu de longanimidad y mansedumbre,
            Espíritu de benignidad y de bondad,
            Amor substancial del Padre y del Hijo,
            Amor y vida de las almas santas,
            Fuego siempre ardiendo,
            Agua viva que apagáis la sed de los corazones, 

            De todo mal, (LÍBRANOS, ESPÍRITU SANTO)
            De toda impureza de alma y cuerpo,
            De toda gula y sensualidad,
            De todo afecto a los bienes terrenos,
            De todo afecto a cosas y a criaturas,
            De toda hipocresía y fingimiento,
            De toda imperfección y faltas deliberadas,
            Del amor propio y juicio propio,
            De la propia voluntad,
            De la murmuración,
            De la doblez a nuestros prójimos,
            De nuestras pasiones y apetitos desordenados,
            De no estar atentos a vuestra inspiración Santa,
            Del desprecio a las cosas pequeñas,
            De la glotonería y malicia,
            De todo regalo y comodidad,
            De querer buscar o desear algo que no seáis Vos,
            De todo lo que te desagrade,
            De todo pecado e imperfección y de todo mal,

            Padre amantísimo,	Perdónanos.
            Divino Verbo,	Ten misericordia de nosotros.
            Santo y Divino Espíritu,	No nos dejes hasta ponernos en la posesión de la Divina Esencia, Cielo de los cielos.

            Cordero de Dios, que quitas el pecado del mundo,	Envíanos al divino Consolador.
            Cordero de Dios, que quitas el pecado del mundo,	Llénanos de los dones del Espíritu.
            Cordero de Dios, que quitas el pecado del mundo,	Haz que crezcan en nosotros los frutos del Espíritu Santo.

            Ven, ¡oh Santo Espíritu!, llena los corazones de tus fieles y enciende en ellos el fuego de tu amor.

            V. Envía tu Espíritu y todo será creado.
            R. Y se renovará la faz de la tierra.`;
    // Oración del Espíritu Santo
        // VeniCreator, ya definido


// Novena al Ángel Custodio
    //Oraciones específicas de la novena al Ángel Custodio
        // Coronilla
        const Misterio1AngelCustodio = `N. no me abandones, que sin ti me pierdo`
        const Misterio2AngelCustodio = `N. no me dejes, que sin ti no puedo`
        const Misterio3AngelCustodio = `N. vigílame, que sin ti huyo`
        const Misterio4AngelCustodio = `N. protégeme, pues el Padre me encomendó a tu cuidado`
        const Misterio5AngelCustodio = `N. cuídame para que podamos algún día reconocernos con alegría en el Reino de los Cielos`
        // Oraciones
        const OracionBerchmansAngelCustodio = `Ángel Santo, amado de Dios, que después de haberme tomado, por disposición divina, bajo vuestra bienaventurada guarda, jamás cesáis de defenderme, de iluminarme y de dirigirme: yo os venero como a protector, os amo como a custodio; me someto a vuestra dirección y me entrego todo a Vos, para ser de Vos gobernado. Os ruego, por lo tanto, y por amor de Jesucristo os suplico, que, cuando sea ingrato para con Vos y obstinadamente sordo a vuestras inspiraciones, no queráis, a pesar de esto, abandonarme; antes al contrario, ponedme pronto en el recto camino, si me he desviado de él; enseñadme, si soy ignorante; levantadme, si he caído; sostenedme, si estoy en peligro, y conducidme al cielo para poseer en él una felicidad eterna. Amén`
        const OracionFinalCoronillaAngelCustodio = `Ángel de Dios, que eres mi custodio, pues la bondad divina me ha encomendado a ti, ilumíname, dirígeme, guárdame. Amén`
    // Coronilla al Ángel Custodio
        const coronillaAngelCustodio = [
            // INICIO
                SEÑOR_MIO,
                    // MISTERIO 1 
                        "Querido Padre, gracias por el Custodio que me has dado, que me acompaña en mis caminos para que no me pierda en las seducciones del mundo.",
                        ...Array(10).fill(Misterio1AngelCustodio),
                        "Gracias querido N. pues nunca me abandonas",
                    // MISTERIO 2 
                        "Querido Padre, gracias por el Custodio que me has dado, que me da fuerzas para vencer en el Buen Combate, huir en el pecado y crecer en la virtud",
                        ...Array(10).fill(Misterio2AngelCustodio),
                        "Gracias querido N. pues nunca me dejas en el combate",
                    // MISTERIO 3 
                        "Querido Padre, gracias por el Custodio que me has dado, que vigila mis pasos para adecuarlos a los tuyos y me asiste para que, ante la tribulación, no huya de tu voluntad.",
                        ...Array(10).fill(Misterio3AngelCustodio),
                        "Gracias querido N. pues me vigilas noche y día",
                    // MISTERIO 4 
                        "Querido Padre, gracias por el Custodio que me has dado, que me protege también en lo humano, preserva mis pies de la caída y defiende mi cuerpo, alma y espíritu frente a todo mal",
                        ...Array(10).fill(Misterio4AngelCustodio),
                        "Gracias querido N. pues nunca has dejado de protegerme",
                    // MISTERIO 5 
                        "Querido Padre, gracias por el Custodio que me has dado, compañero en esta vida con el objeto de poder encontrarnos en la Eterna",
                        ...Array(10).fill(Misterio5AngelCustodio),
                        "Gracias querido N. ¡Qué ganas tengo de que nos veamos!",
            // FINAL
                PADRE_NUESTRO,
                AVE_MARIA,
                GLORIA,
                OracionFinalCoronillaAngelCustodio
        ];
    // Novena al Ángel Custodio
        const lecturaDiasAngelCustodio = [
            `¡Oh, buen Ángel custodio! ayúdame a dar gracias al Altísimo por haberse dignado destinarte a mi guarda.
            Te pido que por intercesión de María, me alcances de Dios un fervoroso espíritu y la práctica de una oración constante para agradecer a Dios todos sus beneficios, y especialmente el de tenerte por celestial custodio mío`,
            `¡Oh, Príncipe celestial!, dígnate obtenerme el perdón de todas las ofensas que os he hecho a Dios y a ti, despreciando vuestras amenazas y consejos.
            Te pido que, por intercesión de María, me alcances de Dios un verdadero dolor de los pecados, que me obtenga el perdón de todas las faltas y caídas de la vida pasada`,
            `¡Oh, mi Tutor amoroso!, infunde en mi alma un profundo respeto hacia ti, de tal manera que jamás tenga el atrevimiento de hacer cosa alguna que te desagrade.
            Te pido que, por intercesión de María, me alcances de Dios el recuerdo de la presencia divina y el respeto a tu presencia continua, las cuales han de guardarme del pecado`,
            `¡Oh, Médico compasivo!, enséñame el remedio y dame el auxilio para curar mis malos hábitos y tantas miserias como oprimen mi alma.
            Te pido que, por intercesión de María, me alcances de Dios un verdadero espíritu de mortificación, con el cual domine mis malas pasiones y la sensualidad, y obtenga la paz y la libertad de espíritu, juntamente con las demás virtudes`,
            `¡Oh, mi Guía fiel!, alcánzame fuerza para vencer todos los obstáculos que se encuentren en el camino de la existencia y para sufrir pacientemente las tribulaciones de esta miserable vida.
            Te pido que, por intercesión de María, me alcances de Dios una verdadera paciencia y conformidad en todas las contrariedades y penas de la vida que Dios pueda permitir para mi santificación.`,
            `¡Oh Intercesor eficaz cerca de Dios!, alcánzame la gracia de seguir prontamente tus santas inspiraciones y de conformar, en todo y para siempre, mi voluntad a la de Dios.
            Te pido que, por la intercesión de María, me alcances de Dios una obediencia absoluta a todos mis superiores, la cual me santifique por el cumplimiento de la voluntad divina en ella manifestada.`,
            `¡Oh, Espíritu purísimo, encendido todo en amor de Dios!, alcánzame este fuego divino, y al mismo tiempo una verdadera devoción a tu augusta Reina y buena Madre mía, la Virgen Santísima.
            Te pido que, por intercesión de María, me obtengas de Dios la caridad perfecta y la devoción a María, que sean para mí fuente abundantísima de méritos, camino segurísimo de salvación y el más dulce consuelo en la hora de la muerte`,
            `¡Oh, invencible Protector!, asísteme a fin de corresponder dignamente a tu amor y a tus beneficios, y para trabajar con todas las fuerzas en promover tu culto y devoción.
            Igualmente te pido que, por intercesión de María, me alcances de Dios un celo fervoroso para la práctica del bien y una fervorosa devoción angélica, que sean mi propia santificación y la del prójimo.`,
            `¡Oh, bienaventurado ministro del Altísimo!, alcánzame de su misericordia infinita que llegue yo a ocupar un día uno de los tronos que dejaron vacíos los ángeles rebeldes.
            Te pido que, por intercesión de María, me obtengas de Dios la gracia de una muerte santa, confortado con los Santos Sacramentos, confesado y en Gracia, que me abra las puertas de la gloria eterna.`
        ];
        const novenaAngelCustodio = crearDiasNovena(lecturaDiasAngelCustodio, null, OracionBerchmansAngelCustodio);
    // Letanias al Ángel Custodio
        // Null
    // Oración del Ángel Custodio
        // Usamos la Oración de Berchmans, ya definida

// Novena de la castidad
    // Oraciones específicas de la novena para pedir la castidad
        // Coronilla
            const PurezaJesus1 = `Señor Jesús, tú has recibido los latigazos de la lujuria de mí, para que yo reciba la pureza de Ti`
            const PurezaJesus2 = `Por tu Sangre y Pasión, concédeme la castidad, Señor`
            const PurezaJesus3 = `Señor Jesús, que pueda amarte y servirte con todo mi cuerpo, alma y espíritu, que toda mi carne y también sexualidad estén siempre para mayor gloria tuya. Amén`
            const PurezaMaria1 = `María, Madre mía, que tu divina virginidad sea guía y modelo para mi castidad`
            const PurezaMaria2 = `Madre María, que el amor a tu Hijo apague el fuego de mis pasiones desordenadas`
            const PurezaMaria3 = `Madre mía, sé fortaleza en mi debilidad, consuelo en mi tristeza, esperanza en mi desánimo, para que, de tu mano, alcance la santidad en el cuerpo, alma y espíritu. Amén`
        // Oraciones    
            const BenditaTuPureza = `Bendita sea tu pureza, y eternamente lo sea, pues todo un Dios se recrea en tan graciosa belleza. A ti, celestial princesa, yo te ofrezco en este día, mi alma, vida y corazón. Mírame con compasión y no te alejes de mí Madre mía e intercede por mí ante Dios nuestro Señor. Amén`
            const OracionEclesiastico =`¡Oh Señor, padre y dueño de mi vida, 
                no me abandones a su capricho, 
                y no me dejes caer por su culpa! 
                ¿Quién aplicará el látigo a mis pensamientos, 
                y a mi corazón la disciplina de la sabiduría, 
                para que no queden impunes mis faltas, 
                ni se pasen por alto mis pecados? 
                No sea que mis errores aumenten 
                y se multipliquen mis pecados, 
                que yo caiga ante mis adversarios, 
                y mi enemigo se burle de mí; 
                para ellos está lejos la esperanza de tu misericordia.
                Señor, padre y Dios de mi vida, 
                no dejes que sea altiva mi mirada, 
                y aparta de mí la concupiscencia. 
                Que la sensualidad y la lujuria no se apoderen de mí, 
                no me entregues a una pasión vergonzosa.
                (Eclo 23, 1-7)`
            const Salmo50 = `Misericordia, Dios mío, por tu bondad, 
                por tu inmensa compasión borra mi culpa; 
                lava del todo mi delito, 
                limpia mi pecado. 
                Pues yo reconozco mi culpa, 
                tengo siempre presente mi pecado. 
                Contra ti, contra ti solo pequé, 
                cometí la maldad que aborreces. 
                En la sentencia tendrás razón, 
                en el juicio resultarás inocente. 
                Mira, en la culpa nací, 
                pecador me concibió mi madre. 
                Te gusta un corazón sincero, 
                y en mi interior me inculcas sabiduría. 
                Rocíame con el hisopo: quedaré limpio; 
                lávame: quedaré más blanco que la nieve. 
                Hazme oír el gozo y la alegría, 
                que se alegren los huesos quebrantados. 
                Aparta de mi pecado tu vista, 
                borra en mí toda culpa. 
                Oh Dios, crea en mí un corazón puro, 
                renuévame por dentro con espíritu firme. 
                No me arrojes lejos de tu rostro, 
                no me quites tu santo espíritu. 
                Devuélveme la alegría de tu salvación, 
                afiánzame con espíritu generoso. 
                Enseñaré a los malvados tus caminos, 
                los pecadores volverán a ti. 
                Líbrame de la sangre, oh Dios, 
                Dios, Salvador mío, 
                y cantará mi lengua tu justicia. 
                Señor, me abrirás los labios, 
                y mi boca proclamará tu alabanza. 
                Los sacrificios no te satisfacen: 
                si te ofreciera un holocausto, no lo querrías. 
                Mi sacrificio es un espíritu quebrantado; 
                un corazón quebrantado y humillado, 
                oh Dios, Tú no lo desprecias. 
                Señor, por tu bondad, favorece a Sión, 
                reconstruye las murallas de Jerusalén: 
                entonces aceptarás los sacrificios rituales, 
                ofrendas y holocaustos, 
                sobre tu altar se inmolarán novillos.`
    //Coronilla de la castidad
        const coronillaCastidad = [
            // INICIO
                BenditaTuPureza,
                // MISTERIO 1
                    PurezaJesus1,
                    ...Array(10).fill(PurezaJesus2),
                    PurezaJesus3,
                // MISTERIO 2 
                    PurezaMaria1,
                    ...Array(10).fill(PurezaMaria2),
                    PurezaMaria3,
                // MISTERIO 3
                    PurezaJesus1,
                    ...Array(10).fill(PurezaJesus2),
                    PurezaJesus3,
                // MISTERIO 4 
                    PurezaMaria1,
                    ...Array(10).fill(PurezaMaria2),
                    PurezaMaria3,
                // MISTERIO 5 
                    PurezaJesus1,
                    ...Array(10).fill(PurezaJesus2),
                    PurezaJesus3,
            // FINAL
                OracionEclesiastico
        ];
// Novena de la castidad
    const lecturaDiasCastidad = [
        `Él puso todo lo que poseía en manos de José, sin preocuparse de otra cosa que del pan que comía. José era de buen tipo y bello semblante. Después de cierto tiempo, la mujer de su amo puso sus ojos en José y le dijo: «Acuéstate conmigo». Pero él rehusó, y dijo a la mujer de su amo: «Mira, mi amo no se preocupa de lo que hay en la casa y todo lo suyo lo ha puesto en mi mano. Él no ejerce más autoridad en esta casa que yo, y no se ha reservado nada sino a ti, porque eres su mujer. ¿Cómo voy a cometer yo semejante injusticia y a pecar contra Dios?». Y, aunque ella insistía un día y otro, José no accedió a acostarse ni a estar con ella. Pero cierto día entró él en casa para hacer su trabajo y no había ningún criado allí en la casa. Ella lo agarró por su vestido y le dijo: «Acuéstate conmigo». Pero él, dejando el vestido en su mano, salió afuera y huyó.
            (Gn 39, 6-12)`,
        `Un fariseo le rogaba que fuera a comer con él y, entrando en casa del fariseo, se recostó a la mesa. En esto, una mujer que había en la ciudad, una pecadora, al enterarse de que estaba comiendo en casa del fariseo, vino trayendo un frasco de alabastro lleno de perfume y, colocándose detrás junto a sus pies, llorando, se puso a regarle los pies con las lágrimas, se los enjugaba con los cabellos de su cabeza, los cubría de besos y se los ungía con el perfume. Al ver esto, el fariseo que lo había invitado se dijo: «Si este fuera profeta, sabría quién y qué clase de mujer es la que lo está tocando, pues es una pecadora». Jesús respondió y le dijo: «Simón, tengo algo que decirte». Él contestó: «Dímelo, Maestro». «Un prestamista tenía dos deudores: uno le debía quinientos denarios y el otro cincuenta. Como no tenían con qué pagar, los perdonó a los dos. ¿Cuál de ellos le mostrará más amor?». Respondió Simón y dijo: «Supongo que aquel a quien le perdonó más». Y él le dijo: «Has juzgado rectamente». Y, volviéndose a la mujer, dijo a Simón: «¿Ves a esta mujer? He entrado en tu casa y no me has dado agua para los pies; ella, en cambio, me ha regado los pies con sus lágrimas y me los ha enjugado con sus cabellos. Tú no me diste el beso de paz; ella, en cambio, desde que entré, no ha dejado de besarme los pies. Tú no me ungiste la cabeza con ungüento; ella, en cambio, me ha ungido los pies con perfume. Por eso te digo: sus muchos pecados han quedado perdonados, porque ha amado mucho, pero al que poco se le perdona, ama poco». Y a ella le dijo: «Han quedado perdonados tus pecados».
            (Lc 7, 36-48)`,
        `Ya veo en lo que consiste, le dice: tu alma, insensible al dolor, ha aprendido a despreciar los suplicios; y así estimas en nada tu vida; pero puede ser que sientas más la pérdida de tu honor mismo. ¿Esa virginidad, que has consagrado, la darás tan fácilmente como tu vida? Pues sábete que voy a hacerte llevar a un lugar de prostitución, a menos que ahora al punto no humilles tu altanera cabeza ante el altar de nuestros dioses y pidas perdón humildemente a Minerva de haberla despreciado: sábete que es una virgen como tú. Espera pues, servir de placer a una juventud descarada, que se sabe que nada gusta tanto como hallar nuevos objetos a su brutalidad. 
            No creáis, le respondió Inés, que Jesucristo abandona tan fácilmente a sus esposas. Quiérelas demasiado y las ama con mucha delicadeza para sufrir que se haga perder impunemente su pudor y está siempre pronto a socorrerlas. Él os hace dueño de mi cuerpo, para dividirle en mil pedazos si gustáis; pero no esperéis que os le entregue para que pueda mancharse su pureza.
            (De la narración poética del martirio de Santa Inés)`,
        `Sucedió que, mientras aguardaban ellos el día conveniente, salió ella como los tres días anteriores sola con dos criadas, y tuvo ganas de bañarse en el jardín, porque hacía mucho calor. No había allí nadie, excepto los dos ancianos escondidos y acechándola. Susana dijo a las criadas: —Traedme el perfume y las cremas y cerrad la puerta del jardín mientras me baño. Ellas hicieron lo que les dijo, cerraron la puerta del jardín y salieron por una puerta lateral a traer lo que se les había ordenado, y no vieron a los ancianos porque estaban escondidos. Apenas salieron las criadas, se levantaron los dos ancianos, corrieron hacia ella y le dijeron: —Las puertas del jardín están cerradas, nadie nos ve, y nosotros sentimos deseos de ti; así que consiente y acuéstate con nosotros. Si no, daremos testimonio contra ti diciendo que un joven estaba contigo y que por eso habías despachado a las criadas. Susana lanzó un gemido y dijo: —No tengo salida: si hago eso, mereceré la muerte; si no lo hago, no escaparé de vuestras manos. Pero prefiero no hacerlo y caer en vuestras manos antes que pecar delante del Señor.
            (Dn 13, 15-23)`,
        `Los escribas y los fariseos le traen una mujer sorprendida en adulterio, y, colocándola en medio, le dijeron: «Maestro, esta mujer ha sido sorprendida en flagrante adulterio. La ley de Moisés nos manda apedrear a las adúlteras; tú, ¿qué dices?». Le preguntaban esto para comprometerlo y poder acusarlo. Pero Jesús, inclinándose, escribía con el dedo en el suelo. Como insistían en preguntarle, se incorporó y les dijo: «El que esté sin pecado, que le tire la primera piedra». E inclinándose otra vez, siguió escribiendo. Ellos, al oírlo, se fueron escabullendo uno a uno, empezando por los más viejos. Y quedó solo Jesús, con la mujer en medio, que seguía allí delante. Jesús se incorporó y le preguntó: «Mujer, ¿dónde están tus acusadores?; ¿ninguno te ha condenado?». Ella contestó: «Ninguno, Señor». Jesús dijo: «Tampoco yo te condeno. Anda, y en adelante no peques más». 
            (Jn 8, 3-11)`,
        `Margarita había vivido varios años en concubinato público y tras la muerte de su amante, Dios tocó su corazón con la conversión. Margarita empezó así una vida de penitencia, oración y caridad, incorporándose a la Tercera Orden Franciscana, y Dios empezó a bendecirla con dones místicos. Cierto día, Cristo le preguntó "¿Quieres que te enseñe el lugar que tengo reservado en el Cielo para ti?" a lo que Margarita asintió con gran alegría. Entonces, Jesús le mostró el Coro de las Vírgenes, aquellas que se habían reservado para su Esposo. Acabada la visión, Margarita se entristeció y le dijo a Jesús "Jesús mío, te has debido equivocar, me has enseñado el Coro de las Vírgenes, y tú me conoces: yo no soy virgen". A lo que Jesús respondió "Eres tú quien se equivoca, mi querida hija y esposa, pues tú eres virgen. Yo hoy te hago virgen de nuevo"
            (Redacción novelada de la vida de Santa Margarita de Cortona)`,
        `Cuando todos hubieron salido y cerrado la puerta de la habitación, Tobías se levantó de la cama y dijo a Sara: «Levántate, mujer. Vamos a rezar pidiendo a nuestro Señor que se apiade de nosotros y nos proteja». Ella se levantó, y comenzaron a suplicar la protección del Señor. Tobías oró así: 
            «Bendito seas, Dios de nuestros padres, 
            y bendito tu nombre por siempre. 
            Que por siempre te alaben cielos y todas tus criaturas. 
            Tú creaste a Adán y le diste a Eva, su mujer, como ayuda y apoyo. 
            De ellos nació la estirpe humana. 
            Tú dijiste: “No es bueno que el hombre esté solo; 
            hagámosle una ayuda semejante a él”. 
            Al casarme ahora con esta mujer, 
            no lo hago por impuro deseo, 
            sino con la mejor intención. 
            Ten misericordia de nosotros 
            y haz que lleguemos juntos a la vejez».
            Los dos dijeron: «Amén, amén». 
            (Tb 8, 4-8)`,
        `Todo me es lícito, pero no todo me aprovecha. Todo me es lícito, pero no me dejaré dominar por nada. (...) El cuerpo no es para la fornicación, sino para el Señor; y el Señor, para el cuerpo. Y Dios resucitó al Señor y nos resucitará también a nosotros con su poder. ¿No sabéis que vuestros cuerpos son miembros de Cristo? ¿Y voy a tomar los miembros de Cristo para hacerlos miembros de una prostituta? ¡De ningún modo! ¿O no sabéis que unirse a una prostituta es hacerse un cuerpo con ella? Porque dice: «Serán los dos una sola carne». En cambio, el que se une al Señor es un espíritu con él. Huid de la inmoralidad. Cualquier pecado que cometa el hombre queda fuera de su cuerpo. Pero el que fornica peca contra su propio cuerpo. ¿Acaso no sabéis que vuestro cuerpo es templo del Espíritu Santo, que habita en vosotros y habéis recibido de Dios? Y no os pertenecéis, pues habéis sido comprados a buen precio. Por tanto, ¡glorificad a Dios con vuestro cuerpo!
            (1 Co 6, 12-20)`,
        `“La virtud de la castidad no es cuestión de ascética sino de fe.”
            “En la virginidad es todo gracia, don, que no nace del moralismo sino del mismo Dios.”
            “Dios llama… a la virginidad, porque es un signo escatológico del futuro”`,
    ]
    const tituloDiasCastidad = [
        "José de Egipto",
        "La publicana",
        "Santa Inés",
        "Susana",
        "La adúltera",
        "Santa Margarita de Cortona",
        "Tobías y Sarra",
        "San Pablo",
        "Carmen Hernández, Corazón Indiviso"
    ];
    const meditacionDiasCastidad = [
        "Señor, que enseñaste a José a escapar de la tentación sin importarle las apariencias, concédeme el don de prudencia para huir de la ocasión de pecar, no por fidelidad a los hombres, sino por fidelidad a Ti, el único y buen Señor",
        "Señor, que no te escandalizas de los pecados de la publicana sino que los perdonas. Dame la gracia de llorar mis pecados y regar con mis lágrimas tus pies, para que habiendo sido perdonado mucho, ame mucho y comenzando una nueva vida pueda amarte, bendecirte y alabarte con todos tus santos",
        "Señor, que hiciste comprender a Santa Inés que su pureza era más valiosa que su vida y que la dignidad de su carne importaba más que la integridad, concédeme defender mi castidad como a mí mismo, entendiendo que una sexualidad al servicio de Satanás y sus ángeles es mucho peor que la propia muerte",
        "Señor, que en la historia de Susana nos enseñaste que es mejor ser difamado entre los hombres que pecar ante ti, ayúdame a que no me importe mi imagen, lo que los demás piensen de mí, incluso las difamaciones o desamores; que esté dispuesto a perderlo todo para permanecer puro ante ti",
        "Señor, que no condenaste a la adúltera sino que la levantaste de sus pecados, perdóname también a mí mis caídas y consuela a mi alma con esas palabras tuyas «y en adelante no peques más»",
        "Señor, que te compadeciste de Margarita y le regalaste el ser virgen de nuevo. Apiádate de mí y sana las heridas del pecado, devuélveme la alegría de tu salvación. Lávame, quedaré limpio, rocíame con el hisopo, quedaré más blanco que la nieve",
        "Señor, que nos regalas la sexualidad como algo bueno para colaborar contigo en la creación del mundo, no permitas que mi concupiscencia y malos deseos empañen este regalo que tú me has dado, antes bien, hazme libre para poder servirte con todo mi ser, también con mi sexualidad",
        "Señor, que te has hecho un solo cuerpo conmigo en la eucaristía y has hecho de mi cuerpo templo de tu Espíritu: No permitas que mancille lo que Tú has comprado con tu preciosa sangre, antes bien, hazme respetar la dignidad de lo que Tú has dignificado",
        "Señor, que nos regalas la castidad como símbolo escatológico desde tu Gracia en respuesta a nuestra fe y no a nuestros méritos: Regálame también a mí la Gracia de la Castidad, que te suplico en esta novena, de modo que con un corazón indiviso te ame con todos tus santos y goce de Ti en el Reino de los cielos. Amén",
    ];
    const novenaCastidad = crearDiasNovena(lecturaDiasCastidad, meditacionDiasCastidad, null, null, tituloDiasCastidad);
    // Letanías Castidad
        // Null
    // Oración Castidad
        // Oración Eclesiástico, ya definida
// Novena del Perdón
    // Oraciones específicas de la novena para pedir perdón
            const OraciondelCorazon1 = `Señor Jesús, Hijo de Dios vivo, ten piedad de mí, que soy un pecador`
            const OraciondelCorazon2 = `Señor Jesús, hijo de David, ten piedad de mí, que soy un pecador`  
    //Coronilla del Perdón
        const coronillaPerdon = [
            // INICIO
                SEÑOR_MIO,
                    // MISTERIO 1
                    ...Array(10).fill(OraciondelCorazon1),
                    // MISTERIO 2
                    ...Array(10).fill(OraciondelCorazon2),
                    // MISTERIO 3
                    ...Array(10).fill(OraciondelCorazon1),
                    // MISTERIO 4
                    ...Array(10).fill(OraciondelCorazon2),
                    // MISTERIO 5
                    ...Array(10).fill(OraciondelCorazon1),
            // FINAL
                SantoDios
        ];
    // Novena del Perdón
        const lecturaDiasPerdon = [
            `Sin embargo, todo eso que para mí era ganancia, lo consideré pérdida a causa de Cristo. Más aún: todo lo considero pérdida comparado con la excelencia del conocimiento de Cristo Jesús, mi Señor. Por él lo perdí todo, y todo lo considero basura con tal de ganar a Cristo y ser hallado en él, no con una justicia mía, la de la ley, sino con la que viene de la fe de Cristo, la justicia que viene de Dios y se apoya en la fe. Todo para conocerlo a él, y la fuerza de su resurrección, y la comunión con sus padecimientos, muriendo su misma muerte, con la esperanza de llegar a la resurrección de entre los muertos. No es que ya lo haya conseguido o que ya sea perfecto: yo lo persigo, a ver si lo alcanzo como yo he sido alcanzado por Cristo. Hermanos, yo no pienso haber conseguido el premio. Solo busco una cosa: olvidándome de lo que queda atrás y lanzándome hacia lo que está por delante, corro hacia la meta, hacia el premio, al cual me llama Dios desde arriba en Cristo Jesús
                (Flp 3, 7-14)`,
            `Tened entre vosotros los sentimientos propios de Cristo Jesús. 
                El cual, siendo de condición divina, 
                no retuvo ávidamente el ser igual a Dios; 
                al contrario, se despojó de sí mismo 
                tomando la condición de esclavo, 
                hecho semejante a los hombres. 
                Y así, reconocido como hombre por su presencia, 
                se humilló a sí mismo, 
                hecho obediente hasta la muerte, 
                y una muerte de cruz. 
                Por eso Dios lo exaltó sobre todo 
                y le concedió el Nombre-sobre-todo-nombre; 
                de modo que al nombre de Jesús 
                toda rodilla se doble 
                en el cielo, en la tierra, en el abismo, 
                y toda lengua proclame: 
                Jesucristo es Señor, 
                para gloria de Dios Padre.
                (Flp 2, 5-11)`,
            `Recuerda el día del sábado para santificarlo. Durante seis días trabajarás y harás todas tus tareas, pero el día séptimo es día de descanso, consagrado al Señor, tu Dios. No harás trabajo alguno, ni tú, ni tu hijo, ni tu hija, ni tu esclavo, ni tu esclava, ni tu ganado, ni el emigrante que reside en tus ciudades. Porque en seis días hizo el Señor el cielo, la tierra, el mar y lo que hay en ellos; y el séptimo día descansó. Por eso bendijo el Señor el sábado y lo santificó.
                (Ex 20, 8-11)`,
            `«Anuláis el mandamiento de Dios por mantener vuestra tradición. Moisés dijo: “Honra a tu padre y a tu madre” y “el que maldiga a su padre o a su madre es reo de muerte”. Pero vosotros decís: “Si uno le dice al padre o a la madre: los bienes con que podría ayudarte son corbán, es decir, ofrenda sagrada”, ya no le permitís hacer nada por su padre o por su madre; invalidando la palabra de Dios con esa tradición que os transmitís; y hacéis otras muchas cosas semejantes»
                (Mc 7, 9-13)`,
            `Habéis oído que se dijo a los antiguos: “No matarás”, y el que mate será reo de juicio. Pero yo os digo: todo el que se deja llevar de la cólera contra su hermano será procesado. Y si uno llama a su hermano “imbécil”, tendrá que comparecer ante el Sanedrín, y si lo llama “necio”, merece la condena de la gehenna del fuego. Por tanto, si cuando vas a presentar tu ofrenda sobre el altar, te acuerdas allí mismo de que tu hermano tiene quejas contra ti, deja allí tu ofrenda ante el altar y vete primero a reconciliarte con tu hermano, y entonces vuelve a presentar tu ofrenda. Con el que te pone pleito procura arreglarte enseguida, mientras vais todavía de camino, no sea que te entregue al juez y el juez al alguacil, y te metan en la cárcel. En verdad te digo que no saldrás de allí hasta que hayas pagado el último céntimo.
                (Mt 5, 21-26)`,
            `Buscar texto`,
            `Buscar texto`,
            `Buscar texto`,
            `Buscar texto`,
            `Buscar texto`,
        ]
        const tituloDiasPerdon = [
            "1º Mandamiento - Amarás a Dios sobre todas las cosas",
            "2º Mandamiento - No tomarás el nombre de Dios en vano",
            "3º Mandamiento - Santificarás las fiestas",
            "4º Mandamiento - Honrarás a tu padre y a tu madre",
            "5º Mandamiento - No matarás",
            "6º Mandamiento - No cometerás actos impuros",
            "7º Mandamiento - No robarás",
            "8º Mandamiento - No darás falso testimonio ni mentirás",
            "9º Mandamiento - No consentirás pensamientos ni deseos impuros",
            "10º Mandamiento - No codiciarás los bienes ajenos"
        ];
        const meditacionDiasPerdon = [
            `Señor, tú nos has dicho que no se puede servir a dos señores, porque amando a uno despreciamos al otro... ciertamente no podemos amarte a Ti y al mundo. Pablo considera pérdida todo lo que no es Cristo, todos sus logros y afanes pasados. Todo es basura en comparación de ganar a Cristo. 
            Esto es amarte sobre todas las cosas, olvidarme de mis éxitos, de mis afectos, de mis comodidades... olvidarme del mundo y amarte solo a Ti. Y entonces se es libre: libre para seguirte, libre para anunciarte, libre de mí mismo, libre del pecado. Libre como los hijos de Dios. Perdóname porque ciertamente no te amo sobre todas las cosas. Amo demasiado el mundo, me seduce e intento ir a dos aguas. Santa Teresa hablaba de lo duro de ese combate entre Dios y el mundo. También yo estoy harto de este combate: ¡Todo tuyo! ¡Amarte sobre todas las cosas! Perdóname, Padre mío, por todas las veces que no lo he cumplido y dame un corazón como el de Cristo, capaz al menos de cumplir el primer mandamiento: Amarás al Señor sobre todas las cosas`,
            `No tomarás el nombre de Dios en vano. No solamente es no jurar, o no blasfemar (de lo que rebosa el corazón habla la boca ¡Qué debe haber en el corazón del pobre blasfemo!) No tomar el nombre de Dios en vano es ante todo bendecir este Nombre-sobre-todo-nombre. Yo soy cristiano, llevo el nombre de Cristo, cada vez que como cristiano soy un escándalo, estoy mancillando el nombre de Cristo, tomándolo en vano en mi propia carne. 
            Perdóname Señor por todas las veces que tomo tu nombre en vano, que lo mancillo. Bien con mi palabra, bien con mis actos, bien con mis pensamientos. De lo que rebosa el corazón habla la boca, si te amo sobre todas las cosas ¿Cómo mancillar tu nombre? 
            Ayúdame, Amor mío, a glorificar tu nombre. ¡Santificado sea tu nombre! Y no solo el tuyo, el de todo lo que te rodea. Ayúdame a respetar y venerar lo sagrado, todo lo que te circunda, y así portar con orgullo sobre mi carne este Nombre-sobre-todo-nombre`,
            `Santificar las fiestas. Las fiestas deben ser santificadas, es día de gozo y alegría, día de reposo y de santidad, que Dios ha dado a su pueblo. En las fiestas no se trabaja, no se estudia, no se pelea, no se discute... Las fiestas se santifican. Son días de vestir bien, comer bien, disfrutar en el Señor, lejos del pecado y lejos del amor al mundo, conscientes de que la vida nos la da Dios y que solo en Él tiene plenitud. Los domingos y las fiestas del Señor son días que nos deben recordar que Cristo ha resucitado y que estamos llamados a la vida eterna, no a este mundo. Santificar las fiestas es vivirlas de modo distinto al resto de días, celebrando que, aunque aún no se ha consumado del todo, Cristo ya ha vencido. 
            Padre Bueno, ¡Ayúdame a Santificar las fiestas! Ayúdame a fiarme de ti, a abandonar mis afanes del mundo y a celebrar tu victoria, tuya entera.`,
            `Honrar al padre y a la madre... amar al padre y a la madre. Honrar a los padres es amarlos, respetarlos, obedecerlos, cuidar de ellos. Hasta el punto que Cristo mismo pone la honra al padre y a la madre por encima del corbán, de la ofrenda al templo. Honrar a los padres es honrar a Dios que nos los ha dado. Nuestros padres nos han dado su tiempo, su dinero, su esfuerzo, su amor, han sido pacientes cuando hemos sido torpes, incapaces, débiles... Nuestra respuesta debe ser la misma. Difícilmente se amará y honrará a Dios Padre si no amamos y honramos a nuestro padre de la tierra. Y esto incluye a quien ha tenido malos padres en la tierra, en el eclesiástico, el honrar del hijo al padre precede al tratar bien del padre al hijo. Es imposible amar a Dios para quien odia a su padre. Así pues, que el amor y honra del PADRE nos enseñe a amar y honrar al padre. 
            Perdóname Señor por todas las veces que he despreciado a mis padres, he desobedecido sus consejos, he sido impaciente, no les he cuidado, les he dejado de lado. Ayúdame a honrarlos y amarlos viendo en ellos el reflejo de tu Padre. Ayúdame a pedirles perdón por cada vez que no les he honrado y dame el pleno amor a ellos.`,
            `Mira que este mandamiento parecía fácil... y ahora, tras las palabras de Cristo, se antoja nuevo. No matarás resulta que deviene en "amarás". Quien juzga a su hermano, le mata. Quien reniega de su hermano, le mata. Quien odia a su hermano, le mata... En definitiva, quien no ama a su hermano, le mata. Por eso es tan importante la reconciliación, el perdón, la restitución de los males cometidos. Si has matado a tu hermano, devuélvele a la vida.
            Señor mío, perdóname por todas las veces que he matado a mi hermano. Perdóname por las veces que odio, que juzgo, que insulto, desprecio, calumnio, envidio... perdóname cada vez que no amo al prójimo, porque si no amo al prójimo, soy un asesino. Resucita a mis hermanos, resucítame a mí. Danos la reconciliación para que cuando venga el justo juez nos encuentre en paz.`,
            `Hacer meditación`,
            `Hacer meditación`,
            `Hacer meditación`,
            `Hacer meditación`,
            `Hacer meditación`,        
        ]
        const novenaPerdon = crearDiasNovena(lecturaDiasPerdon, meditacionDiasPerdon, SEÑOR_MIO, Salmo50, tituloDiasPerdon);
    // Letanías del Perdón
        const LetaniasPenitenciales = `En proceso`
    // Oración del Perdón
        //Salmo 50, ya definido
// Novena del Padre Pío
    // Oraciones específicas de la novena del Padre Pío
            const OracionFinNovenaPadrePio = `Has venido a visitarme como Padre y como amigo. 
                Jesús no me dejes solo. 
                Señor, ¡quédate conmigo!
                Soy un peregrino, sin rumbo en un mundo envuelto en tinieblas. 
                Dame tu luz y tu gracia. 
                Señor, ¡quédate conmigo!
                Señor, en este momento precioso, me abrazo a ti.
                Que esta unión dure para siempre. 
                Señor, ¡quédate conmigo!
                Acompáñame a lo largo de mi vida; necesito tu presencia. 
                Sin ti no soy nada y caigo. 
                Señor, ¡quédate conmigo!
                Llega la noche y voy corriendo, como un río, 
                hacia el mar profundo de la muerte. 
                Señor, ¡quédate conmigo!
                Sé mi fuerza en el sufrimiento y en el gozo, 
                mientras vivo y en la hora en que moriré en tus brazos. 
                Señor, ¡quédate conmigo!`
            const OracionInicioNovenaPadrePio = `Padre de bondad y misericordia, 
                fuente inagotable de vida y felicidad, 
                te pido, por intercesión de san Pío de Pietrelcina, 
                me concedas ser semejante a él: 
                sencillo y humilde, 
                libre y alegre, 
                pobre y laborioso.

                Porque confío en tu amor y en tu gracia, 
                hoy te ofrezco libremente cuanto soy y cuanto tengo, 
                deposito mi pasado en tu misericordia, 
                encomiendo mi futuro a tu providencia 
                y me quedo tranquilo tratando de vivir un día a la vez.

                Te entrego mi memoria, mi inteligencia y mi voluntad. 
                Te consagro mis fuerzas y mis límites, 
                tómame como soy y haz de mí, como hiciste del padre Pío, 
                un buen cristiano y un honrado ciudadano 
                que te alabe sirviendo a mis hermanos. 
                Amén.`        
    // Coronilla del Padre Pío
        // Null
    // Novena del Padre Pío
        const lecturaDiasPadrePio = [
            `Oh glorioso y santo Padre Pío, 
                estamos a tus pies, vuelve a nosotros tu mirada. 
                
                Somos tus devotos; hemos admirado tu vida, seguido tus pasos 
                y experimentado el poder de tu intercesión. 
                
                Durante tu vida en esta tierra, 
                una multitud de gente llegaba cada día a San Giovanni Rotondo 
                para verte, contemplar tu fe, 
                recibir el perdón a través de tu palabra, 
                escuchar tus enseñanzas y pedir tu intercesión. 
                
                Con ese mismo amor, 
                y conscientes del maravilloso poder que tiene ante Dios tu oración, 
                venimos hoy a tus pies.`,
            `Oh glorioso Padre Pío, 
                desde niño te ofreciste a Dios como instrumento de reparación. 
                
                Tu familia era pobre y en ella comenzaste a crecer 
                en edad, en sabiduría y en bondad. 
                
                Tu padre, soñando un futuro mejor, viajó a Argentina 
                y tú, que dijiste un día: 
                
                “Mi padre se marchó 
                lejos de su mujer y de sus hijos 
                para conseguir para todos algo que comer”, 
                
                Reconociste la valentía de este gesto. 
                
                Tu madre, ayudada por sus hijos, 
                se dedicaba por entero al trabajo de los campos 
                para que nada os faltara. 
                
                Tenemos el testimonio que tú mismo nos has dejado 
                y que nos sirve de enseñanza:
                
                “Desde la más tierna infancia 
                trabajamos con empeño... 
                El pan sabía a trabajo... 
                Amábamos a nuestros padres... 
                Junto a ella luchábamos la gran batalla de la vida...”.`,
            `Oh santo Padre Pío, 
                tú creciste en una familia profundamente religiosa. 
                
                Fue tu padre el que un día te llamó junto a sí y te hizo esta importante pregunta:
                
                “Hijo mío, ¿no te gustaría ser religioso o sacerdote?”.
                
                Leyendo las entrevistas que se hacen a niños y jóvenes sobre su futuro, 
                vemos que no toman en consideración la posibilidad de una vida consagrada.
                
                Si les preguntamos qué quieren ser de mayores, 
                responden que quieren ser militares, médicos, sastres o ingenieros, 
                y la vida religiosa no está entre sus proyectos. ¿Por qué? 
                
                Sin embargo, el honor más grande que puede recibir una familia 
                es el de tener un hijo a quien Dios ha elegido para consagrarlo para Sí 
                como religioso o como sacerdote.`,    
            `Oh Santo Padre Pío, 
                en el convento iniciaste una vida nueva, 
                consciente de todas sus consecuencias. 
                
                Lo dijiste tú mismo: 
                
                “Tenía sólo 16 años 
                pero sabía bien lo que tenía que dejar de lado 
                si quería ser un buen religioso... 
                
                Tenía que dedicarme a conocer mejor las exigencias del estado de vida 
                que voluntariamente había elegido 
                y dejarme compenetrar por la filosofía y la teología. 
                
                Me esperaba una vida de comunidad, 
                que me pedía un fuerte enriquecimiento espiritual...”. 
                
                Nadie te había engañado. 
                Tu madre, al dejarte marchar al convento, te había dicho: 
                
                “Has querido que te acompañe hasta la puerta de tu nueva casa. 
                
                Ahora, con tus hermanos, vuelve a tu trabajo de siempre. 
                
                Recuérdame en tus oraciones y no olvides nunca que eres, ante todo, 
                hijo de Dios y de san Francisco. 
                
                Haz cuando te pidan, 
                porque no tiene sentido alejarse de tus seres queridos 
                si no te da alegría de haber encontrado el verdadero camino de la vida...”. 
                
                Y así comenzó tu vida como religioso.`,
            `Oh santo Padre Pío, 
                tu vida fue sencilla y nada fácil. 
                
                Fuiste probado con sufrimientos y tentaciones, 
                y el dolor hizo de tu corazón un sarmiento podado. 
                
                Evitaste siempre que tu sufrimiento apareciese al exterior 
                y preferiste sufrir y permanecer en silencio. 
                
                No te importaba verte herido porque sabías que era Dios el que te hería. 
                
                Sabías bien que aceptar el sufrimiento 
                no significaba ni complacerte en él ni amarlo en sí mismo, 
                sino, más bien, aceptarlo para que él te hiciera humilde, 
                del mismo modo que la tierra deja que el agua del cielo penetre hasta dentro. 
                
                Así actuaste tú, Padre Pío, 
                y fuiste capaz de ocultar tus sufrimientos 
                con las rosas de la aceptación serena.`,
            `Oh santo Padre Pío, 
                desde niño te ofreciste como víctima por los demás. 
                
                Dios aceptó tu deseo y allí, en San Giovanni Rotondo, 
                te transformó en “otro Cristo” sufriente. 
                
                Tú nos has hablado de tus luchas interiores:
            
                “¿Quién llegará a comprender el martirio que sufría en mi interior? 
                
                El solo recuerdo de aquellas luchas íntimas me congela la sangre en las venas. 
                
                Escuchaba la voz que me llamaba a obedecerte, Dios mío, 
                pero tus enemigos me tiranizaban, 
                me dislocaban los huesos y me retorcían las entrañas...”. 
                
                Un día aparecieron en tu cuerpo las llagas. 
                
                Habías deseado ser víctima por todos, 
                por aquellos que se encomendaban a ti y por los que no lo hacían, 
                por los justos y por los pecadores. 
                
                Al licenciarte del servicio militar, 
                que te permitió conocer tanto mal, 
                te ofreciste por la Iglesia 
                y pediste a Dios que descargara sobre ti su justicia 
                y una misión propiciatoria: 
                quisiste cargar sobre ti el castigo de todos los pecados de los demás.`,
            `Oh Santo Padre Pío, 
                hombre de fe y de oración 
                las multitudes de ayer y de hoy van a ti; ¿por qué? 
                Ellas ven en ti un hombre de Dios, 
                un hombre de fe, un hombre hecho oración,
                un hombre de sufrimiento, un crucificado sin cruz...; 
                y permanecen mudos al contemplar tu transcurrir de horas y horas en el coro, 
                ante la cruz y a los pies de Nuestra Señora de las Gracias. 

                Un día te preguntaron qué eras tú para todos aquellos que venían a ti, 
                y tú dijiste de ti mismo: 
                
                “Entre vosotros soy un ser humano, 
                en el altar una víctima, 
                en el confesonario un juez”. 
                
                Tu misa era algo maravilloso. 
                La gente se agolpaba en torno al altar 
                y, viéndote transfigurado por el amor y por el dolor, 
                creía y oraba.

                En la intensidad del fervor, 
                todo proclamaba que vivías la pasión de Cristo 
                y que te inmolabas con Él. 
                
                El Papa Pablo VI lo reconoció con estas palabras: 
                
                “¡Mirad qué fama y qué clientela mundial ha reunido en torno a sí! 
                ¿Por qué? Porque celebraba la Misa humildemente, 
                confesaba de la mañana a la noche y era un hombre de oración”`,
            `Oh santo Padre Pío, 
                el dolor es para el cristiano una prueba, 
                una exigencia de la fe y un mal. 
                
                Dios te eligió como víctima 
                y tú hiciste de tu vida una inmolación y una ofrenda de amor. 
                Tú te ofreciste a Dios para que otros tuviesen la Vida.

                Cuando pensamos en los otros es cuando comenzamos a ser cristianos.

                Tu amor te llevaba a hacer presente a Dios entre los hombres, 
                y proclamaste de este modo tu entrega a Él: 
                
                “Tenemos que amar a los demás porque son imagen visible de Dios, 
                y amarlos como Dios los ama... 
                Si Dios nos ha llenado de dones 
                y nos ha dado la voluntad, 
                no podemos encerrar todo esto en un baúl 
                y no dejar que dé el fruto que debe producir”. 
                
                Tu amor a Dios y al hombre te llevó a sufrir con los que sufren. 
                
                Era imposible eliminar el sufrimiento, 
                pero tú viste que podías aliviarlo 
                y te sentiste urgido a hacerlo. 
                
                Fue así como nacieron las grandes iniciativas 
                para aliviar el sufrimiento.`,
            `Oh Santo Padre Pío, 
                crucificado sin cruz; 
                tu existencia estuvo marcada por lo sobrenatural 
                y por lo humanamente inexplicable. 
                
                Toda tu vida fue una entrega total a Dios y a los hermanos 
                y, como Cristo, pasaste haciendo el bien. 
                
                Las multitudes corrían a ti, 
                a tus Misas, a tu confesonario, 
                a tus bendiciones, a tus prácticas de devoción de la tarde... 
                y regresaban confortadas y contentas. 
                
                Hoy continúas siendo nuestro protector ante Dios; 
                y, cada año, millones de personas visitan tu tumba 
                para pedir gracias y para agradecer 
                los milagros que saben han recibido por tu intercesión.`,
        ]
        const meditacionDiasPadrePio = [
            `Ruega por nosotros. Nos encomendamos a ti con la certeza de que nos obtendrás de Dios las gracias que necesitamos. Las pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén. 
                
                Para que conceda al mundo y a la Iglesia padres responsables y fieles a la misión que se les ha confiado, Roguemos al Señor.
                Para que en las familias se cultive el cuidado de la salud, tanto corporal como espiritual, de cada uno de sus miembros, Roguemos al Señor.`, 
            `Haz que el Señor nos conceda también a nosotros hijos así: entregados al trabajo, afectuosos, integrados en la familia. Lo pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén.
                
                Para que las familias sean para los niños escuela e iglesia, Roguemos al Señor.
                Para que los niños crezcan agradeciendo el amor y la entrega de sus padres, Roguemos al Señor.
                Para que en las familias brille el amor mutuo y se ore a Dios, sabiendo que la familia que reza unida permanece unida. Roguemos al Señor.`,
            `Pedimos tu protección para que en la Iglesia surjan abundantes vocaciones y haya siempre muchos santos y religiosos. Lo pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén. 
            
                Para que todos los servicios que prestamos manifiesten nuestra fe en el Evangelio, Roguemos al Señor.
                Para que sepamos estar cerca de nuestros hermanos pobres y necesitados, Roguemos al Señor.
                Para que vivamos en actitud de servicio y evangelicemos con el ejemplo y con la palabra, Roguemos al Señor.`,
            `Intercede ante el Señor para que la Iglesia tenga almas generosas, capaces de dejarlo todo para seguir a Cristo. Lo pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén.
                
                Para que todos los sacerdotes se sepan y sean testigos de la fe en medio de los hombres, Roguemos al Señor.
                Para que todos los sacerdotes se mantengan en comunión con el Papa y con los Obispos, Roguemos al Señor.
                Para que en todo momento ofrezcamos nuestro testimonio de vida fraterna y profética, Roguemos al Señor.`,
            `Enséñanos la actitud auténtica del cristiano ante el dolor, y ayúdanos a dejarle que realice su acción purificadora y misionera. Lo pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén.
            
                Para que sepamos dar al sufrimiento el sentido cristiano que tiene, Roguemos al Señor.
                Para que sepamos aceptar con espíritu de fe nuestras enfermedades y las de nuestros hermanos, Roguemos al Señor.
                Para que sepamos ver el sufrimiento como medio de purificación y de apostolado, Roguemos al Señor.`,
            `Alcánzanos de Dios la gracia de aceptar los sufrimientos y hacer de ellos una ofrenda de amor. La pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén.
            
                Para que el sufrimiento nos lleve a la unión con Cristo, Roguemos al Señor.
                Para que nos conceda comprender la fuerza transformadora del dolor aceptado, Roguemos al Señor.
                Para que nos enseñe a aceptar y a ofrecer los sufrimientos, Roguemos al Señor.`,
            `Queridísimo Padre Pío, intercede por nosotros ante el Señor para que vivamos nuestra fe como la viviste tú, hagamos de la Misa la fuente y la meta de nuestro fervor, y nuestra vida transcurra en una constante y viva comunión con Él. Se lo pedimos también nosotros, por Jesucristo nuestro Señor.
            
                Para que la Misa y la Eucaristía sean fuente y meta de nuestra fe, Roguemos al Señor.
                Para que, siguiendo el ejemplo del Padre Pío, vivamos en comunión permanente con Dios, Roguemos al Señor.
                Para que aceptemos con valentía las adversidades que ponen a prueba nuestra fe, Roguemos al Señor.`,
            `Queremos aprender de ésta tu gran sensibilidad. Que nunca pasemos indiferentes ante el hermano que sufre. Lo pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor. Amén.
            
                Para que los ancianos y los enfermos reciban de nosotros el afecto que merecen, Roguemos al Señor.
                Para que manifestemos con obra de caridad hacia el prójimo el amor que tenemos a Dios, Roguemos al Señor.
                Para que sepamos avivar la esperanza en los enfermos y busquemos el bien de los que sufren, Roguemos al Señor.`,
            `Querido Padre Pío, con gran confianza hemos vuelto a ti para pedir tu intercesión y encontrar apoyo. Ruega por nosotros; alcánzanos de Dios todo lo que necesitamos. Lo pedimos también nosotros al Dador de todo bien, por Jesucristo nuestro Señor.
                
                Para que seamos siempre testigos de la fe en medio del mundo, Roguemos al Señor.
                Para que pasemos nuestra vida amando a Dios y a la Iglesia, Roguemos  al Señor.
                Para que en nuestra sociedad, orgullosa y lanzada a poseer más, seamos testigos de otros valores, como lo fue el Padre Pío, Roguemos al Señor.`,
        ]
            
        const novenaPadrePio = crearDiasNovena(lecturaDiasPadrePio, meditacionDiasPadrePio, OracionInicioNovenaPadrePio, OracionFinNovenaPadrePio);
    //Letanías del Padre Pío
        // Null
    // Oración del Padre Pío
        const OracionPadrePio = `Jesús, dame tu fuerza cuando, frente a las pruebas del futuro, mi naturaleza, llevada de su debilidad, tienda a rebelarse; para que pueda afrontar como tú, con una paz sosegada y serena, cuantos dolores y tormentos tenga que sobrellevar en esta tierra de exilio. Me uno plenamente a tus méritos, a tus sufrimientos, a tu expiación, a tus lágrimas, para cooperar contigo a mi salvación y evitar el pecado, la única causa de tu sudor de sangre y de tu condena a muerte. 
            Destruye todo lo que te desagrada de mí y, con el fuego sagrado de tu caridad, imprime tus dolores en mi corazón; átame tanto a ti, con lazos tan estrechos y tan dulces, que nunca más te abandone en tu dolor; que en medio de las pruebas de esta vida me refugie en tu Corazón para obtener de él fuerza y consuelo; y que mi corazón no ambicione jamás otra cosa que permanecer junto a ti en el Huerto de la agonía para saciarse del dolor de tu Corazón. Que mi alma se embriague con tu Sangre y se alimente contigo del pan de tus sufrimientos. 
            Amén.`
//Novena de Santa Teresa de Jesús
    // Oraciones específicas de la novena de Santa Teresa de Jesús
        // Null
    // Coronilla de Santa Teresa de Jesús
        // Null
    // Novena de Santa Teresa de Jesús
        const lecturaDiasSantaTeresa = [
            `Alma, buscarte has en Mí,
                y a Mí buscarme has en ti.

                De tal suerte pudo amor,
                alma, en mí te retratar,
                que ningún sabio pintor
                supiera con tal primor
                tal imagen estampar.

                Fuiste por amor criada
                hermosa, bella, y así
                en mis entrañas pintada,
                si te perdieres, mi amada,
                Alma, buscarte has en Mí.

                Que yo sé que te hallarás
                en mi pecho retratada,
                y tan al vivo sacada,
                que si te ves te holgarás,
                viéndote tan bien pintada.

                Y si acaso no supieres
                dónde me hallarás a Mí,
                No andes de aquí para allí,
                sino, si hallarme quisieres,
                a Mí buscarme has en ti.

                Porque tú eres mi aposento,
                eres mi casa y morada,
                y así llamo en cualquier tiempo,
                si hallo en tu pensamiento
                estar la puerta cerrada.

                Fuera de ti no hay buscarme,
                porque para hallarme a Mí,
                bastará solo llamarme,
                que a ti iré sin tardarme
                y a Mí buscarme has en ti.`,
            `Ya toda me entregué y dí,
                y de tal suerte he trocado,
                que mi Amado es para mí
                y yo soy para mi Amado.

                Cuando el dulce Cazador
                me tiró y dejó herida,
                en los brazos del amor
                mi alma quedó rendida;
                y, cobrando nueva vida,
                de tal manera he trocado,
                que mi Amado es para mí
                y yo soy para mi Amado.

                Hirióme con una flecha
                enherbolada de amor,
                y mi alma quedó hecha
                una con su Criador;
                Ya yo no quiero otro amor,
                pues a mi Dios me he entregado,
                que es mi Amado para mí
                y yo soy para mi Amado.`,
            `Mirad bien 
                cuán presto se mudan las personas, 
                y cuán poco hay que fiar de ellas, 
                y ansí asirse bien de Dios, 
                que no se muda.`,
            `En todas las cosas criadas
                busqué la providencia de Dios y sabiduría
                y en todas le alabé.`,
            `¡Oh, Hermosura que excedéis
                a todas las hermosuras!

                Sin herir, dolor hacéis,
                y sin dolor deshacéis
                el amor de las criaturas.
                
                ¡Oh, nudo que así juntáis
                dos cosas tan desiguales!
                
                No sé por qué os desatáis,
                pues atado fuerza dais
                a tener por bien los males.
                
                Juntáis quien no tiene ser
                con el Ser que no se acaba;
                sin acabar acabáis,
                sin tener que amar amáis,
                engrandecéis nuestra nada`,
            `Nada te turbe,
                nada te espante,
                todo se pasa,
                Dios no se muda.

                La paciencia
                todo lo alcanza;
                quien a Dios tiene
                nada le falta:
                Sólo Dios basta.

                Eleva el pensamiento,
                al cielo sube,
                por nada te acongojes,
                nada te turbe.

                A Jesucristo sigue
                con pecho grande,
                y, venga lo que venga,
                nada te espante.

                ¿Ves la gloria del mundo?
                Es gloria vana;
                nada tiene de estable,
                todo se pasa.

                Aspira a lo celeste,
                que siempre dura;
                fiel y rico en promesas,
                Dios no se muda.

                Ámala cual merece
                Bondad inmensa;
                pero no hay amor fino
                sin la paciencia.

                Confianza y fe viva
                mantenga el alma,
                que quien cree y espera
                todo lo alcanza.

                Del infierno acosado
                aunque se viere,
                burlará sus furores
                quien a Dios tiene.

                Vénganle desamparos,
                cruces, desgracias;
                siendo Dios su tesoro,
                nada le falta.

                Id, pues, bienes del mundo;
                id, dichas vanas,
                aunque todo lo pierda,
                sólo Dios basta.`,
            `Si el amor que me tenéis, 
                Dios mío, es como el que os tengo,
                decidme: ¿en qué me detengo? 
                O Vos, ¿en qué os detenéis?

                —Alma, ¿qué quieres de mí?
                —Dios mío, no más que verte.
                —Y ¿qué temes más de ti?
                —Lo que más temo es perderte.

                Un alma en Dios escondida
                ¿qué tiene que desear,
                sino amar y más amar,
                y en amor toda escondida
                tornarte de nuevo a amar?

                Un amor que ocupe os pido,
                Dios mío, mi alma os tenga,
                para hacer un dulce nido
                adonde más la convenga.`,
            `Vivo sin vivir en mí,
                y tan alta vida espero,
                que muero porque no muero.

                Vivo ya fuera de mí,
                después que muero de amor;
                porque vivo en el Señor,
                que me quiso para sí:
                cuando el corazón le di
                puso en él este letrero,
                que muero porque no muero.

                Esta divina prisión,
                del amor en que yo vivo,
                ha hecho a Dios mi cautivo,
                y libre mi corazón;
                y causa en mí tal pasión
                ver a Dios mi prisionero,
                que muero porque no muero.

                ¡Ay, qué larga es esta vida!
                ¡Qué duros estos destierros,
                esta cárcel, estos hierros
                en que el alma está metida!
                Solo esperar la salida
                me causa dolor tan fiero,
                que muero porque no muero.

                ¡Ay, qué vida tan amarga
                do no se goza el Señor!
                Porque si es dulce el amor,
                no lo es la esperanza larga:
                quíteme Dios esta carga,
                más pesada que el acero,
                que muero porque no muero.

                Solo con la confianza
                vivo de que he de morir,
                porque muriendo el vivir
                me asegura mi esperanza;
                muerte do el vivir se alcanza,
                no te tardes, que te espero,
                que muero porque no muero.

                Mira que el amor es fuerte;
                vida, no me seas molesta,
                mira que solo me resta,
                para ganarte perderte.
                Venga ya la dulce muerte,
                el morir venga ligero
                que muero porque no muero.

                Aquella vida de arriba,
                que es la vida verdadera,
                hasta que esta vida muera,
                no se goza estando viva:
                muerte, no me seas esquiva;
                viva muriendo primero,
                que muero porque no muero.

                Vida, ¿qué puedo yo darle
                a mi Dios que vive en mí,
                si no es el perderte a ti,
                para merecer ganarle?
                Quiero muriendo alcanzarle,
                pues tanto a mi Amado quiero,
                que muero porque no muero.`,
            `Vuestra soy, para Vos nací,
                ¿qué mandáis hacer de mí?

                Soberana Majestad,
                eterna sabiduría,
                bondad buena al alma mía;
                Dios alteza, un ser, bondad,
                la gran vileza mirad
                que hoy os canta amor así:
                ¿qué mandáis hacer de mí?

                Vuestra soy, pues me criastes,
                vuestra, pues me redimistes,
                vuestra, pues que me sufristes,
                vuestra, pues que me llamastes,
                vuestra, porque me esperastes,
                vuestra, pues no me perdí:
                ¿qué mandáis hacer de mí?

                ¿Qué mandáis, pues, buen Señor,
                que haga tan vil criado?
                ¿Cuál oficio le habéis dado
                a este esclavo pecador?
                Veisme aquí, mi dulce Amor,
                amor dulce, veisme aquí:
                ¿qué mandáis hacer de mí?

                Veis aquí mi corazón,
                yo le pongo en vuestra palma,
                mi cuerpo, mi vida y alma,
                mis entrañas y afición;
                dulce Esposo y redención,
                pues por vuestra me ofrecí:
                ¿qué mandáis hacer de mí?

                Dadme muerte, dadme vida:
                dad salud o enfermedad,
                honra o deshonra me dad,
                dadme guerra o paz crecida,
                flaqueza o fuerza cumplida,
                que a todo digo que sí:
                ¿qué mandáis hacer de mí?

                Dadme riqueza o pobreza,
                dad consuelo o desconsuelo,
                dadme alegría o tristeza,
                dadme infierno o dadme cielo,
                vida dulce, sol sin velo,
                pues del todo me rendí:
                ¿qué mandáis hacer de mí?

                Si queréis, dadme oración,
                si no, dadme sequedad,
                si abundancia y devoción,
                y si no esterilidad.
                Soberana Majestad,
                solo hallo paz aquí:
                ¿qué mandáis hacer de mí?

                Dadme, pues, sabiduría,
                o por amor, ignorancia;
                dadme años de abundancia,
                o de hambre y carestía;
                dad tiniebla o claro día,
                revolvedme aquí o allí:
                ¿qué mandáis hacer de mí?

                Si queréis que esté holgando,
                quiero por amor holgar.
                Si me mandáis trabajar,
                morir quiero trabajando.
                Decid, ¿dónde, cómo y cuándo?
                Decid, dulce Amor, decid:
                ¿qué mandáis hacer de mí?

                Dadme Calvario o Tabor,
                desierto o tierra abundosa;
                sea Job en el dolor,
                o Juan que al pecho reposa;
                sea viña fructuosa
                o estéril, si cumple así:
                ¿qué mandáis hacer de mí?

                Sea José puesto en cadenas,
                o de Egipto adelantado,
                o David sufriendo penas,
                o ya David encumbrado;
                sea Jonás anegado,
                o libertado de allí:
                ¿qué mandáis hacer de mí?

                Esté callando o hablando,
                haga fruto o no le haga,
                muéstreme la ley mi llaga,
                goce de Evangelio blando;
                esté penando o gozando,
                solo vos en mí vivid:
                ¿qué mandáis hacer de mí?

                Vuestra soy, para vos nací,
                ¿qué mandáis hacer de mí?`,
        ]
        const tituloDiasSantaTeresa = [
            "Búscate en mí",
            "Es mi Amado para mí, y yo soy para mi Amado",
            "Asirse bien de Dios",
            "En todas las cosas criadas",
            "Oh, Hermosura, que excedéis todas las hermosuras",
            "Nada te turbe",
            "Un alma en Dios escondida",
            "Vivo sin vivir en mí",
            "Vuestra soy, para Vos nací",
        ];
        const meditacionDiasSantaTeresa = [
            `Padre Amado, no permitas que me busque en el mundo, que me da una imagen errónea, reducida, opaca... de mi vida. Hazme buscarme en Ti, donde podré ver la grandeza con la que me has creado y a la que me llamas. Tampoco permitas que te busque a Ti fuera, sino en la dulce intimidad de mi corazón, pues Tú no estás fuera, sino dentro. 
                Amén.`,
            `Esposo Amadísimo, ¿qué hay más bello que esto? Desde que tus flechas me alcanzaron, Tú eres para mí. Todo Tú. Y yo soy para Ti, todo yo. No permitas que esta unión se enturbie por el pecado, antes bien purifícala cada día, de modo que lleguemos al deseado Desposorio Místico. 
                Amén.`,
            `Espíritu Santo muy Amado, no dejes de iluminarme para que pueda asirme a Ti, y al Padre y al Hijo. Los únicos eternos, los únicos que no decepcionáis, la única roca. Agárrame y no me sueltes, agárrete yo y no te suelte, pues solo Tú eres el Dios de la vida.
                Amén.`,
            `Santa Trinidad, tres veces Amada. Seas bendita por los siglos, pues todo está lleno de Ti. Toda la creación exhala tus aromas, en toda estás. No permitas nunca que deje de ver en ella tu Amor y Sabiduría, ni que las confunda contigo.
                Amén.`,
            `¡Oh, hermosura, que excedéis a todas las hermosuras! ¿Cómo no amarte? No nos desates, pues atado fuerza das. Úneme a Ti, átame fuerte, Padre mío, engrandece mi nada.
                Amén.`,
            `Padre Amado, no permitas que nada me turbe ni me espante ¡Mira que soy tan pequeño que todo me da miedo! Llena mi corazón, de modo que solo pueda decir "Solo Dios basta".
                Amén.`,
            `Esposo mío, merecedor de todo Amor, esconde mi alma en Ti. No quiero brillar si no es tu luz, no quiero aparecer si no me lo pides Tú. Escóndeme en lo escondido de tu tienda, donde pueda amar y más amar y tornarte de nuevo a amar. A Ti. Solo a Ti.
                Amén.`,
            `Espíritu Santo Paráclito, mi Amado Defensor, dame fuerzas para llevar la largueza de esta vida, que toda ella sea preparación para el encuentro con vosotros, no me pierda yo en las vanidades, ni desespere por el Amor Tuyo, te ruego que la espera aquilate el Amor y el tiempo la Dilate... y si a bien lo tienes, no me hagas esperar demasiado.
                Amén.`,
            `Amadísima y Eterna Trinidad, vuestro soy, para vos nací, ¿qué mandas hacer de mí? Mándame donde quieras, dame lo que me pides y pídeme lo que quieras, haz en mí lo que quieras. A Ti me entrego, a Ti me doy. "Solo hallo paz aquí ¿Qué mandáis hacer de mí?" No permitas que sea esclavo de mi voluntad, tirana y errada, hazme esclavo Tuyo ahora y para siempre.
                Amén.`,
        ];     
        const novenaSantaTeresa = crearDiasNovena(lecturaDiasSantaTeresa, meditacionDiasSantaTeresa, GLORIA, PADRE_NUESTRO, tituloDiasSantaTeresa);
    // Letanías de Santa Teresa de Jesús
        // Null
    // Oración de Santa Teresa de Jesús
        // Null
// Novena Arcángel San Miguel
    // Oraciones específicas de la novena de San Miguel
            const OracionSanMiguel = `San Miguel Arcángel, defiéndenos en la lucha. 
                Sé nuestro amparo contra la perversidad y asechanzas del demonio. 
                Que Dios manifieste sobre él su poder, es nuestra humilde súplica. 
            
                Y tú, oh Príncipe de la milicia celestial, 
                con el poder que Dios te ha conferido, 
                arroja al infierno a Satanás y a los demás espíritus malignos 
                que vagan por el mundo para la perdición de las almas. 
                Amén.`;       
            const OracionFinalCoronillaSanMiguel = `Gloriosísimo príncipe san Miguel Arcángel, 
                cabeza y jefe de los ejércitos celestiales, 
                depositario de las almas, 
                vencedor de los espíritus rebeldes, 
                criado en la real morada de Dios, 
                nuestra guía admirable después de Jesucristo, 
                de excelencia y virtud sobrehumanas, 
                dígnate librar de todo mal a todos los que acudimos a ti con confianza, 
                y haz por medio de tu protección incomparable 
                que adelantemos cada día en servir fielmente a nuestro Dios.

                V. Ruega por nosotros, oh gloriosísimo San Miguel arcángel, príncipe de la Iglesia de Jesucristo.
                R. <strong>Para que seamos dignos de alcanzar sus promesas.</strong>`
            const OracionFinalCoronillaSanMiguel2 = `Omnipotente y sempiterno Dios, 
                que con un prodigio de bondad y misericordia 
                para la salvación de todos los hombres 
                elegiste por príncipe de tu Iglesia 
                al gloriosísimo San Miguel arcángel; 
                te suplicamos nos hagas dignos 
                de que con su benéfica protección 
                nos libre de todos nuestros enemigos, 
                para que ninguno de ellos 
                nos moleste en la hora de nuestra muerte, 
                sino que seamos conducidos por él 
                a la presencia de tu divina Majestad. 
                Por los méritos de Nuestro Señor Jesucristo. 
                Amén.` 
            const oracionInicialDiasSanMiguel = `Gloriosísimo Príncipe de la Corte del Cielo.
                Excelentísimo Arcángel San Miguel,
                gran primer Ministro de Dios,
                amigo de Jesucristo,
                y muy favorecido de su Santísima Madre,
                defensor de la Iglesia y abogado de los hombres:
                pues tanto favoreces a tus devotos,
                haz que yo te sepa amar y servir,
                y alcánzame del Señor lo que deseo
                y pido en esta Novena,
                a mayor honra y gloria suya y provecho de mi alma.

                Omnipotente y sempiterno Dios;
                que por Tu suma clemencia nombraste,
                para la salud de los hombres,
                al gloriosísimo San Miguel Arcángel Príncipe de tu Iglesia
                concédenos, que por su intercesión y eficaz auxilio
                merezcamos ahora ser defendidos
                de todos nuestros enemigos,
                en la hora de nuestra muerte seamos libres,
                y presentados benignamente ante el trono de tu Majestad excelsa.
                Amén.`;
            const oracionFinalDiasSanMiguel = `¡Oh soberano Arcángel!
                ¡Oh excelente Príncipe de la corte del Cielo!
                ¿Quién no te será muy devoto desde hoy,
                si así favoreces a tus devotos?
                ¿Quién no te servirá con mucho cuidado,
                si de esta manera pagas los servicios que te hacen?
                Mas para que yo te ame,
                basta saber el amor que me tienes
                al que no puedo corresponder, con igual amor.
                Pero ya que con obras
                no puedo responder a tantas mercedes,
                recibe mis palabras y afectos.
                Gracias te doy,
                ¡oh excelso y sublime espíritu!,
                porque defendiste la honra y gloria
                de mi Señor Jesucristo
                y por todos los servicios
                que en toda la vida
                le hiciste a Él y a su Santísima Madre.
                Gracias te doy por el ángel
                que has destinado para mi guarda
                y por los otros beneficios generales y particulares
                que por ti o por medio de tus ángeles me has hecho,
                los cuales no conozco bastante en esta vida,
                ni los puedo dignamente agradecer
                y por eso pido y suplico al ángel de mi guarda,
                que en mi nombre te los agradezca
                y juntamente los que has hecho a toda la naturaleza humana;
                y principalmente a la Santa Iglesia, de que yo soy miembro.
                Yo me gozo de todos los privilegios,
                gracias, prerrogativas, dignidades y dones naturales y sobrenaturales
                con que el Señor te ha honrado y enriquecido
                y doy al Señor eternas gracias por ellos,
                porque así quiso exaltarte
                y hacerte su privado y favorecido entre todos los ángeles.
                Defiéndeme, ¡oh valerosísimo capitán de los ejércitos de Dios!
                Envía en mi socorro tus soldados,
                para que me defiendan de los demonios
                y no me rindan a sus combates y tentaciones.
                Manda tus ángeles que me guíen para no andar errado;
                que me alumbren para que no camine ciego
                y que pongan sus manos
                para que no tropiecen mis pies en el camino peligroso, de esta vida.
                Asiste con tus ángeles, a mi muerte
                y alcánzame del Señor contrición verdadera de mis culpas,
                para que presentada por tus manos
                ante el trono de la Santísima Trinidad,
                entre en posesión de la gloria,
                donde alabe al Señor
                para siempre dar perpetuas gracias
                de haber conseguido con tu intercesión la bienaventuranza.
                Amén.`;

    // Novena de San Miguel.
        const oracionesDiasSanMiguel = [
            `Dios y Señor de los <strong>Ángeles</strong>,
                a quienes encomiendas la guarda de los hombres:
                ofrezco los merecimientos de estos soberanos espíritus
                y los del Príncipe de los ángeles, San Miguel,
                que por sí, y por medio de sus ministros,
                guarda la naturaleza humana,
                que me guardes de todo pecado,
                me concedas una pureza angélica
                y otorgues lo que pido en esta Novena,
                a mayor honra y gloria tuya y salvación de las almas.
                Amén.`,
            `Dios y Señor de los <strong>Arcángeles</strong>,
                a quien encomiendas los negocios gravísimos de tu gloria;
                por tales merecimientos gravísimos de tu gloria:
                ofrezco los merecimientos de estos nobilísimos espíritus
                y los de San Miguel Arcángel,
                que defendió tu honra y gloria
                contra Lucifer y sus ángeles,
                para que yo busque en todas las cosas
                tu mayor honra y gloria y la salvación de todas las almas
                y me des lo que pido en esta novena.
                Amén.`,
            `Dios y Señor de los <strong>Principados</strong>
                a quienes encomiendas la guarda de los reinos,
                ofrezco los merecimientos de estos excelentísimos espíritus
                y los del príncipe de la Milicia Celestial, San Miguel,
                guarda mayor de todos los reinos cristianos,
                para que guardes mis sentimientos y potencias
                de todo desorden y desobediencia a tus leyes divinas
                y me concedas lo que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`,
            `Dios y Señor de las <strong>Potestades</strong>,
                quienes tienen especial poder para refrenar los demonios;
                ofrezco los merecimientos de estos poderosísimos espíritus
                y los de tu siervo, San Miguel Arcángel,
                que alcanzó sobre los demonios la mayor victoria
                y con la misma facilidad pelea continuamente contra ellos,
                en favor de los hombres,
                para que me defiendas de todas las tentaciones
                del mundo, del demonio y de la carne
                y me des lo que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`,
            `Dios y Señor de las <strong>Virtudes</strong>,
                por las cuales haces milagros propios de tu soberano poder,
                gobernando la naturaleza, para que te sirva a tu gloria:
                ofrezco los merecimientos de estos prodigiosos espíritus y los de San Miguel,
                principal instrumento de todas las maravillas que se hacen en el mundo,
                para que me concedas,
                que vencidas las malas inclinaciones de mi corrompida naturaleza,
                conserve y aumente Tu Gracia
                y consiga lo que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`,
            `Dios y Señor de las <strong>Dominaciones</strong>,
                las que presiden a los coros inferiores
                y son ministros de tu providencia,
                te ofrezco los merecimientos de estos eminentísimos espíritus
                y los de tu primer ministro San Miguel,
                para que me concedas perfecto señorío sobre mis pasiones
                y perfecta obediencia a todos mis superiores
                y la gracia que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`,
            `Dios y Señor de los <strong>Tronos</strong>,
                en quienes descansas, como en el trono de tu gloria
                y te sientas como en tribunal de justicia:
                ofrezco los merecimientos de estos altísimos espíritus
                y los de San Miguel Arcángel,
                trono de tu grandeza y ministro supremo de justicia,
                para que concedas, que yo me juzgue a mí mismo con rigor,
                para ser después juzgado con piedad
                y consiga lo que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`,
            `Dios y Señor de los <strong>Querubines</strong>
                que están adornados de perfectísimas sabidurías:
                ofrezco los merecimientos de estos sapientísimos espíritus
                y los de San Miguel, príncipe de los sabios del cielo,
                por quien enseñas a tu Iglesia las verdades que necesita saber
                para que me enseñe a temerte y amarte,
                que es la mayor sabiduría
                y que me concedas lo que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`,
            `Dios y Señor de los <strong>Serafines</strong>
                que se abrazan a tu amor:
                ofrezco los merecimientos de estos ardentísimos espíritus
                y los de tu amado y amante San Miguel,
                para que yo te ame, único Dios y Señor mío,
                sobre todas las cosas,
                con toda el alma, con todo el corazón y con todas las fuerzas;
                y para que me concedas lo que pido en esta novena,
                a mayor honra y gloria tuya y salvación de todas las almas.
                Amén.`
                ];
        const novenaSanMiguel = crearDiasNovena(oracionesDiasSanMiguel, null, oracionInicialDiasSanMiguel, oracionFinalDiasSanMiguel);

    //Coronilla San Miguel
        const salutacionesSanMiguel = [
            { titulo: "Salutación I", texto: "Por intercesión del glorioso arcángel San Miguel y del celeste coro de Serafines, suplicamos al Señor nos haga dignos de una llama de perfecta caridad. Amén." },
            { titulo: "Salutación II", texto: "Por intercesión del glorioso arcángel San Miguel y del coro celeste de Querubines, quiera el Señor concedernos la gracia de abandonar el camino del pecado, y de correr por el de la perfección cristiana. Amén." },
            { titulo: "Salutación III", texto: "Por intercesión del glorioso arcángel San Miguel y del sagrado coro de los Tronos, infunda el Señor en nuestros corazones un espíritu de verdadera y sincera humildad. Amén." },
            { titulo: "Salutación IV", texto: "Por intercesión del glorioso arcángel San Miguel y del coro celeste de las Dominaciones, quiera el Señor concedernos la gracia de poder dominar nuestros sentidos y corregir las pasiones depravadas. Amén." },
            { titulo: "Salutación V", texto: "Por intercesión del glorioso arcángel San Miguel y del celeste coro de las Potestades, dígnese el Señor librar nuestras almas de las asechanzas y tentaciones del demonio. Amén." },
            { titulo: "Salutación VI", texto: "Por intercesión del glorioso arcángel San Miguel y del coro de las admirables Virtudes celestiales, no permita el Señor que caigamos en las tentaciones, sino que nos libre de todo mal. Amén." },
            { titulo: "Salutación VII", texto: "Por intercesión del glorioso arcángel San Miguel y del coro celeste de los Principados, dígnese Dios llenar nuestras almas del espíritu de verdadera y sincera obediencia. Amén." },
            { titulo: "Salutación VIII", texto: "Por intercesión del glorioso arcángel San Miguel y del coro celeste de los Arcángeles, quiera el Señor concedernos el don de la perseverancia en la fe y en las obras buenas, para que podamos conseguir la gloria del paraíso. Amén." },
            { titulo: "Salutación IX", texto: "Por intercesión del glorioso arcángel San Miguel y del coro celeste de todos los Ángeles, dígnese el Señor concedernos que nos guarden en la presente vida mortal, y después nos conduzcan a la gloria eterna de los cielos. Amén." }
        ];
        const coronillaSanMiguel = [
            VEN_EN_MI_AUXILIO,
            GLORIA,
            ...salutacionesSanMiguel.flatMap(salutacion => [
                salutacion,
                PADRE_NUESTRO,
                ...Array(3).fill(AVE_MARIA)
            ]),
            ...["San Miguel", "San Gabriel", "San Rafael", "nuestro Ángel Custodio"].map(destinatario => ({
                titulo: `Padrenuestro a ${destinatario}`,
                texto: PADRE_NUESTRO
            })),
            {
                titulo: "Oración final",
                texto: OracionFinalCoronillaSanMiguel
            },
            {
                titulo: "Oremos",
                texto: OracionFinalCoronillaSanMiguel2
            }
        ];

// Virgen del Rosario
    // Oraciones específicas de la novena de la Virgen del Rosario
        const oracionInicialVirgenRosario = SEÑOR_MIO;
        const oracionFinalVirgenRosario = `¡Oh santísima Señora, 
            excelentísima Madre de Dios 
            y piadosísima Madre de los hombres! 
            Después de Dios, tú eres la única esperanza de los pecadores 
            y la mayor confianza de los justos. 
            La Iglesia te llama vida, dulzura y esperanza nuestra, 
            y todos los pueblos ponen en ti sus ojos, 
            esperando de ti todas las gracias. 
            Nosotros también, dulce abogada, acudimos a ti en estos días, 
            instándote para que nos oigas 
            y concedas las gracias que te pedimos. 
            Danos, en primer lugar, un amor sincero a tu divino Hijo, 
            observando su santa ley cristiana; 
            alcánzanos también la salud del cuerpo y la serenidad del espíritu, 
            la paz en la familia y la suficiencia de medios para la vida; 
            concédenos, en fin, una santa muerte en la Iglesia católica 
            y, si nos conviene, 
            concédenos las gracias que te pedimos en esta Novena.
            Amén.`;
        const responsorioVirgenRosario = `V. Ruega por nosotros, Santa Madre de Dios.
            R. Para que seamos dignos de alcanzar las promesas de Jesucristo.`;
    // Coronilla de la Virgen del Rosario
        // Es el Rosario, ya programado en la sección de Rosario, por lo que no se repite aquí.
    // Novena de la Virgen del Rosario
        const oracionesDiasVirgenRosario = [
            `Dios te salve, oh Purísima Virgen María, elegida por Madre del Hijo del Altísimo desde la eternidad. Dios te salve, Madre amantísima, que saludada del Arcángel San Gabriel, diste tu humilde consentimiento a la Encarnación del Verbo, quedando verdadero Hijo tuyo el que lo era desde la eternidad del Padre Eterno. Dios te salve, humildísima Señora, que hallándote ya (por obra del Espíritu Santo) con todo un Dios en tus entrañas, no te desdeñaste de dejar tu casa, y venir por las montañas de Judea a la de tu prima Santa Isabel, para llenarla de la plenitud de tus gracias con tu divina presencia, y comunicar al hijo Juan la alegría y regocijo; todo por aquel Señor que traías en tu purísimo vientre. Dios te salve, magnificada de Dios, bendita entre las mujeres, y beatificada de las gentes. Alaben tu humildad los Ángeles del cielo.`,
            `Dios te salve, Purísima Virgen María, Madre de Dios, y Señora nuestra, llena de gracia, que pariste sin dolor, ni detrimento de tu virginal pureza al Hijo del Padre Eterno en un pobre Portal, hecho Hombre por los hombres. Dios te salve, Virgen Madre, que en aquel humilde lugar le viste adorado y reconocido de unos Pastores, y después miraste a sus pies los Reyes Magos ofreciéndole dones misteriosos, en que le confesaron Sacerdote Sumo, Hombre mortal, y Dios verdadero. Dios te salve, porque a los cuarenta días saliste de aquel Portal, y en tus brazos llevaste aquel Hijo, para ofrecerle en el Templo por manos de Simeón, de quien oíste, que era la luz de las gentes, y la gloria de Israel.`,
            `Dios te salve, Virgen Pura, y Madre amorosísima, que habiendo perdido en Jerusalén a tu Santísimo Hijo, sufriste la ausencia con tanta resignación, y perseveraste en buscar, hasta encontrar tu bien perdido. Dios te salve, que mereciste el consuelo de ver a tu Santísimo Hijo en medio del Templo, oyendo los Doctores de la Ley, y dando respuesta a sus dudas sobre la inteligencia de las sagradas Escrituras. Dios te salve, dulcísima Señora, por las quejas amorosas que de vuestra parte y de la de vuestro esposo y Patriarca San José disteis al Hijo de vuestras entrañas. Dios te salve, Madre de pecadores, por la grande resignación con que al oír la respuesta del divino Maestro, se conformó vuestra voluntad con la de Dios. Alábente, Señora, por esta prerrogativa los hombres, y vengan del Cielo los Principados a que te demos todos la alabanza.`,
            `Dios te salve, Virgen afligidísima, y madre desconsolada, porque así como en el hágase diste tu consentimiento al misterio de la Encarnación, así en la despedida de tu Santísimo Hijo diste el consentimiento para la obra de la Redención. Dios te salve, Madre de los pecadores, por aquellas gotas de sangre con que regó tu Hijo Jesucristo el Huerto de Getsemaní, pues no se las hubieras dado a este Señor, que se hizo Hombre en tus entrañas purísimas. Dios te salve, por aquellos cordeles, que arrastraron y apretaron a Jesús, y por aquella bofetada con que fue herido el rostro de tu amado, pues con ella nos enseñó a sufrir y padecer. Alábente, Señora, todas las criaturas de la tierra, y acompáñennos las Potestades de la gloria.`,
            `Dios te salve, afligidísima Señora, por aquellos azotes que rompieron las espaldas de tu Hijo Jesucristo; pues con ellos quedamos libres de los que merecíamos nosotros sufrir por nuestras culpas. Dios te salve, por aquella Corona de ignominia, que viste colocada en las sienes de tu Santísimo Hijo, porque los hijos de Adán ciñésemos la gloriosa corona que perdimos por hijos de aquel Padre en la desobediencia del Paraíso. Dios te salve, Madre amorosísima, por aquel silencio que guardaste, cuando oíste condenar a tu Santísimo Hijo a muerte, y muerte de Cruz, la más infame y más rigurosa; pues en él volvisteis a repetir el sacrificio que tantas veces habíais ofrecido a Dios, para remedio del mundo. Alaben, Señora, tu caridad todas las criaturas de la tierra, y acompáñennos en el agradecimiento las Virtudes de la gloria.`,
            `Dios te salve, dolorida Madre de todos los pecadores, por aquellos pasos virginales que disteis por las calles de Jerusalén en seguimiento de vuestro Santísimo Hijo, que con la Cruz sobre sus hombros caminaba al Monte Calvario a ofrecerse en sacrificio por nuestro remedio. Dios te salve, Paloma enamorada, por aquel desconsuelo que padeció vuestro corazón, cuando en la calle de la Amargura visteis al inocente Cordero, que nació de vuestras entrañas, afligido y ahogado con el peso de aquel Madero, en que llevaba el peso infinito de nuestras culpas. Dios te salve, Virgen Purísima, que recibiste al pie del duro Tronco estos hijos adoptivos, a costa de tantos dolores, de los que te constituyó Madre el mismo Jesucristo antes de morir. Alábente, Señora, todas las criaturas de la tierra, y acompáñennos a eso las Dominaciones de la gloria.`,
            `Dios te salve, oh Reina de los Cielos, a quien hizo Dios, entre todas las puras criaturas, en todo la primera. Primera en la Gracia; Primera en la gloria; Primera en las Penas, Primera en los Consuelos. Alábente los Cielos, porque ya, no sólo te visitan y saludan los Ángeles, sino que el Señor mismo de los Ángeles entra a visitarte en tu retiro. Dios te salve, Señora, porque no contento el Señor con hacerte Madre, te hizo nuestra Doctora y Maestra, dejándote en la tierra, cuando se ausentaba a los Cielos, para que no faltase a aquella nueva y recién nacida Iglesia el Oráculo de tu Divina voz y celestial Magisterio. Alábense, Señora, por estas gracias, con las voces de tu Santísimo Rosario, tus devotos; y si no alcanzan nuestras voces a hacerlo dignamente, acompáñennos a tan debido obsequio los Tronos de la Gloria.`,
            `Dios te salve, Virgen Purísima, y Madre de los pecadores, por aquella alegría que sintió tu corazón cuando entró en él la tercera Persona de la Santísima Trinidad a llenarle y sobrellenarle de la plenitud de sus Dones celestiales, para que los pecadores acudiésemos a beber en esa fuente de piedad los raudales de su misericordia. Dios te salve, Capitana de la Iglesia, consuelo de los Apóstoles, y alegría de aquellos Santos Discípulos, y dulce esperanza de todos los Cristianos. Por tu medio recibimos del Padre Eterno aquel Hijo, y por él mismo esperamos, Señora, recibir del Hijo, los Dones, y Frutos del Espíritu Santo. Alábense, oh María, todas las criaturas de la tierra; y si no alcanzan a darte gracias nuestras voces, ayuden y acompañen a nuestras lenguas los Querubines de la gloria.`,
            `Dios te salve, Santísima Virgen María, Madre de Dios, y de los pecadores, por aquel amor grande en que se abrasaba tu corazón. Dios te salve, dulcísima Madre nuestra, por el gozo grande que tuvo tu alma, cuando viste rodeada tu pobre cama de los Santos Apóstoles y Ministros de Jesucristo, y por las dulces palabras con que los consolaste en aquel lance, asegurándoles a ellos, y en cabeza de ellos a todos los Cristianos, que en el Cielo haríais el oficio de Abogada de los hombres. Alábente, Señora, por esta dicha todos los hombres, y vengan a hacernos compañía en tus alabanzas los Serafines del Cielo.`
        ];
        const peticionesDiasVirgenRosario = [
            `¡Oh Soberana Reina de los Ángeles, dulcísima Madre de Dios, y de los pecadores! Por el gozo que sentiste en tu corazón cuando encarnó el Verbo en tus purísimas entrañas, haciéndose Hombre para nuestro remedio; y por aquella caridad con que buscaste en Isabel, Juan y Zacarías a todos los pecadores, para que te reconociesen Madre, te pedimos, Señora, nos alcances del Espíritu Santo gracia y santidad, para que nosotros podamos concebir a ese Señor en nuestras almas por amor y caridad; y que acertemos a comunicarle a nuestros prójimos, solicitando su aprovechamiento espiritual. Rogámoste, oh Madre amorosísima, que por los Misterios del Santísimo Rosario, te dignes de visitarnos y ampararnos a la hora de la muerte, y nos alcances de Dios, que en aquel lance logremos la participación de los Sacramentos, para que recibiéndolos dignamente, cerremos nuestra vida en gracia de Dios, y pasemos a alabarle en la gloria, en tu dulce compañía, y de nuestro Señor Jesucristo, que con el Padre, y el Espíritu Santo, vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Soberana Reina de los Arcángeles, y Santísima Madre de Dios! Por aquel inmenso gozo que sentiste en tu alma, cuando viste nacido de tus entrañas al deseado de las gentes; y en medio de tanta pobreza y estrechez oíste cantar los músicos del cielo, y viste a tu Santísimo Hijo adorado y confesado de los astros, de los hombres, de los brutos, por Rey y Señor de todo lo criado; suplicámoste, Señora, nos alcances una tierna devoción de estos Misterios, y que acertemos a disponer y preparar el hospicio de nuestras almas, para que vuestro Santísimo Hijo se digne nacer dentro de nuestros corazones: que a la hora de la muerte logremos un verdadero dolor de nuestras culpas; y puedas, Señora, presentarnos a Dios, como presentaste tu Hijo Santísimo en el Templo en los brazos de Simeón, para que por tu intercesión recibamos a Jesucristo en sus admirables Sacramentos, y seamos admitidos a dar a su Majestad eternas alabanzas en la gloria, por nuestro Señor Jesucristo, que vive y reina con el Padre, y el Espíritu Santo. Amén.`,
            `¡Oh Reina Soberana de los Cielos! Por aquel gozo singularísimo que sintió tu corazón, cuando después de tres días perdido, hallaste a tu Santísimo Hijo en el Templo explicando las Sagradas Escrituras, te pedimos nos enseñes a buscar a este Señor; que a la hora de la muerte nos disponga, por medio del fruto de los santos Sacramentos, para que dejando todas las cosas de la tierra, hallemos a Dios en el Templo de la gloria, por nuestro Señor Jesucristo, que con el Padre, y el Espíritu Santo, vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Reina Soberana de las Potestades del Cielo, Dulcísima Madre de Dios! Por aquellos dolores que sintió tu corazón cuando de ti se despidió la vida de tu alma, para salir a padecer; y por la agonía que tu santísimo Hijo sufrió y padeció en el Huerto de Getsemaní; por los cordeles que apretaron su sacrosanta Humanidad; y por la afrenta de aquella bofetada, te suplicamos, Señora, nos alcances del Señor, que no malogremos aquel futuro; que acertemos a ceñir nuestra rebelde voluntad al suave yugo de la ley de Dios; y que en las afrentas sepamos ejercitar la paciencia, para mayor edificación de nuestros prójimos. Rogámoste también, dulcísima Madre nuestra, por estos misterios dolorosos de tu Santísimo Rosario, nos alcances para la hora de la muerte una verdadera disposición, para que consigamos los frutos de los Sacramentos de la Iglesia, por cuya virtud logremos, Señora, acompañarte en la gloria, por nuestro Señor Jesucristo, que con el Padre, y el Espíritu Santo, vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Reina Soberana, a quien miran con tanto respeto las Virtudes del Cielo! Por aquella desnudez y azotes rigurosos que tu Santísimo Hijo sufrió por nosotros atado a una Columna, te rogamos nos alcances de Dios una verdadera resignación, para que suframos en esta vida los azotes con que la Justicia Divina se dignase ejercitar nuestra paciencia. Y por aquella corona de espinas que pusieron a Jesucristo sobre aquella Cabeza Sacrosanta, alcanzadnos, Madre de piedad, buenos, santos y puros pensamientos. Por aquella humildad con que Vos y vuestro Santísimo Hijo abrazasteis el decreto de la muerte en Cruz, alcanzadnos del Señor en aquel lance una sincera conformidad en la voluntad de Dios; y por estos misterios Dolorosos, merezcamos por tu intercesión en aquella hora la participación de los Sacramentos de la Iglesia, y por ellos el perdón de nuestras culpas; para que los que aquí te acompañamos en las penas, te acompañemos después en la gloria, por nuestro Señor Jesucristo, que con el Padre, y el Espíritu Santo, vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Reina Soberana, a cuya grandeza sirven las Dominaciones en el Cielo! Por aquellos pasos con que seguisteis a vuestro Santísimo Hijo con la Cruz a cuestas hasta el monte del Calvario, te suplicamos con devoción y confianza, nos alcances del Señor, que enderece nuestros pasos por las sendas de la virtud y caridad, para que no erremos en el camino de la Ley Santa de Dios; que no olvidemos la dignidad de hijos de tus dolores; y que digan nuestras obras lo que confiesan nuestras lenguas, y que en la hora de la muerte nos acompañe tu favor, como acompañaste en la Cruz a tu Hijo Jesucristo, para que tu presencia nos sirva de consuelo en aquellas agonías, y por tu intercesión logremos, dulcísima Madre nuestra, los frutos de los Santos Sacramentos; y te acompañemos en alabar a Dios eternamente en la Gloria, por nuestro Señor Jesucristo, que con el Padre, y el Espíritu Santo, vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Madre y Reina de la Gracia, Señora de los Tronos de la Gloria, dulcísima Abogada de todos los pecadores! Por aquel consuelo que recibió tu corazón en la primera visita, que después de resucitado te hizo Jesucristo, te suplicamos nos hagas, a los que vivimos entre los desconsuelos de la tierra, participantes de esa gloria, y que veamos resucitado en nuestros corazones, para que nunca vuelva a morir en nuestras almas, al que es vida de nuestros espíritus. ¡Oh Madre dulcísima! Pues al partir tu Hijo a la diestra de su Padre, te dejó por Maestra y por Abogada de los pecadores, no dejes, Señora, de asistir con tus soberanas luces a la Iglesia, para que por tu dirección rinda los monstruos de las herejías, y recoja en su seno todos sus enemigos. Que por tu intercesión vuelva a nosotros Jesucristo; y por los Misterios de tu Santísimo Rosario, merezcamos que a la hora de la muerte nos asista ese Señor con los esfuerzos poderosos de su gracia; que acertemos a una llorosa confesión de nuestras culpas, y logremos los frutos de los Santos Sacramentos; para que gobernados todos de tu celestial Magisterio, acertemos a salir por la puerta que endereza al palacio de la Gloria; por nuestro Señor Jesucristo, que con el Padre, y el Espíritu Santo vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Reina de los cielos, a quien sirven los más altos Querubines! Por aquella alegría que inundó tu corazón cuando te viste llena de los Dones del Espíritu Santo, y cuando viste enriquecida la Iglesia con los tesoros que derramó tu divino Esposo sobre aquel pequeño rebaño, te suplicamos, Dulcísima Madre nuestra, que abras las riquezas de que te llenó el Cielo, para que de tu plenitud recibamos nosotros lo que necesitamos. Ese divino fuego, que en los Apóstoles consumió la escoria e impureza de la carne y sangre, purifique, Señora, nuestros corazones. Haced, Señora, que por los misterios de tu Santísimo Rosario consigamos tus devotos a la hora de la muerte la participación de esos mismos Dones, dándonos tiempo para recibir los santos Sacramentos para que así te acompañemos a alabar a Dios en la gloria, por nuestro Señor Jesucristo, que con el Padre y el Espíritu Santo vive y reina por los siglos de los siglos. Amén.`,
            `¡Oh Reina Soberana de los Cielos, y Señora de los más altos Serafines! Por aquel amor singular a Dios, que fue, Señora, la causa de tu muerte dichosa y apacible, te suplicamos nos alcances a tus hijos los pecadores un ardiente deseo de unirnos con el Señor, y que todos nos hagamos unos por amor de Dios; que nuestra muerte sea en compañía de los Santos y de los Ángeles; y por la altísima dignidad con que te honró la Trinidad Santísima, no te olvides, Señora, de que eres nuestra Abogada y singular Protectora, y merezcan nuestras súplicas favorable despacho. Oigamos en la hora de la muerte tu dulce voz, como tú oíste la de tu Santísimo Hijo; y consigamos la verdadera reconciliación con Dios por medio de los santos Sacramentos; y si ha de ser para gloria del Señor y bien de nuestras almas, alcanzadnos, Señora, lo que deseamos conseguir en esta Novena; la paz de las naciones, exaltación de la Fe, y una verdadera devoción a los misterios de tu Santísimo Rosario, para que pasemos a celebrarlos en tu dulce compañía, en el Palacio de la gloria, por nuestro Señor Jesucristo que vive y reina por los siglos de los siglos. Amén.`
        ];
        const novenaVirgenRosario = crearDiasNovena(
            oracionesDiasVirgenRosario.map(oracion => `${oracion}\n\n${responsorioVirgenRosario}`),
            peticionesDiasVirgenRosario.map(peticion =>
                `<strong>Petición</strong>\n\n${peticion}\n\n<em>Pide a Nuestra Señora del Rosario lo que deseas conseguir por su intercesión en esta novena.</em>`),
            oracionInicialVirgenRosario,
            oracionFinalVirgenRosario
        );
    // Letanías de la Virgen del Rosario
        // Ya definidas en la sección de Rosario, por lo que no se repiten aquí.
    // Oración de la Virgen del Rosario
        // Null
//Adviento
    //Oraciones Específicas de la novena de Adviento
        const oracionFinalAdviento = `Oh María, Virgen de la Esperanza, ayúdame a prepararme para recibir a tu Hijo. Amén.`;
    //Coronilla de Adviento
        const invocacionesAdviento = [
            "oh Sabiduría",
            "oh Adonai",
            "oh Raíz de Jesé",
            "oh Llave de David",
            "oh Sol que naces de lo alto",
            "oh Rey de las naciones",
            "oh Emmanuel"
        ];
        const cierresCoronillaAdviento = [PADRE_NUESTRO, AVE_MARIA, PADRE_NUESTRO, AVE_MARIA, GLORIA];
        const coronillaAdviento = invocacionesAdviento.map(invocacion => {
            const respuesta = `Ven, ${invocacion}, ven pronto, que te esperamos`;
            return cierresCoronillaAdviento.flatMap(oracion => [
                ...Array(10).fill(respuesta),
                oracion
            ]);
        });
    //Novena de Adviento
        const titulosAdviento = ["Sapientia", "Adonai", "Radix Jesse", "Clavis David", "Oriens", "Rex Gentium", "Emmanuel"];
        const antifonasAdviento = [
            "Oh Sabiduría, que brotaste de los labios del Altísimo, abarcando del uno al otro confín, y ordenándolo todo con firmeza y suavidad: ven y muéstranos el camino de la salvación.",
            "Oh Adonai, Pastor de la casa de Israel, que te apareciste a Moisés en la zarza ardiente y en el Sinaí le diste tu ley: ven a librarnos con el poder de tu brazo.",
            "Oh Renuevo del tronco de Jesé, que te alzas como un signo para los pueblos; ante quien los reyes enmudecen, y cuyo auxilio imploran las naciones: ven a librarnos, no tardes más.",
            "Oh Llave de David y Cetro de la casa de Israel; que abres y nadie puede cerrar; cierras y nadie puede abrir: ven y libra a los cautivos que viven en tinieblas y en sombra de muerte.",
            "Oh Sol que naces de lo alto, Resplandor de la luz eterna, Sol de justicia: ven ahora a iluminar a los que viven en tinieblas y en sombra de muerte.",
            "Oh Rey de las naciones y Deseado de los pueblos, Piedra angular de la Iglesia, que haces de dos pueblos uno solo: ven y salva al hombre, que formaste del barro de la tierra.",
            "Oh Emmanuel, rey y legislador nuestro, esperanza de las naciones y salvador de los pueblos: ven a salvarnos, Señor Dios nuestro."
        ];
        const meditacionesAdviento = [
            [
                "Señor Jesús, Sabiduría del Altísimo, tú ordenas el universo con mano firme y misericordiosa. Al comenzar estos siete días de espera, enséñame tus caminos, dame tu sabiduría para reconocer tu presencia y voluntad en mi vida y fortaleza para vivir de acuerdo con ello.",
                "Envía tu Espíritu Santo para que su don de Sabiduría ilumine mi mente e inflame mi corazón. Ayúdame a preparar tu Nacimiento y tu Segunda Venida: que cuando vengas en Navidad, te reciba con el corazón abierto y así cuando vuelvas de nuevo me lleves contigo."
            ],
            [
                "Señor Jesús, tú eres el gran Señor, el único a quien debemos servir. Rey de las naciones, Señor de la historia, Alfa y Omega, Principio y fin. A lo largo de estos días, hazme comprender que eres el Único Señor al que debo adorar, el único que me puede dar la vida.",
                "Mientras espero tu venida, reconozco cuántas veces he adorado cosas que están por debajo de ti, cuántas veces he puesto el corazón en los falsos ídolos. Ven, Señor Jesús, y sé el Señor de mi vida. Rescátame, pues me he entregado a otros dioses."
            ],
            [
                "Señor Jesús, Raíz de Jesé y linaje de David, tú cumples todas las promesas del Antiguo Testamento y las expandes al nuevo. Enraizado en la historia, proclamas la eternidad.",
                "Cuando la espera se haga larga, recuérdame que siempre cumples tus promesas. Lo has hecho y lo volverás a hacer, Raíz de los hombres, injértame en tu tronco."
            ],
            [
                "Señor Jesús, Llave de David, tú abres lo que nadie puede cerrar. Solo tú puedes abrir lo que hoy está cerrado en mi vida y sacarme de la cárcel de mis limitaciones y pecados.",
                "Pongo en tus manos lo que no puedo cambiar con mis propias fuerzas. Ven a abrir las puertas de mis prisiones, que me conduzcan a la Puerta de los Cielos. Ven a cerrar las puertas que nunca debí cruzar, que me conducirían al Hades."
            ],
            [
                "Señor Jesús, tú eres la luz del mundo, el Sol de justicia que nace de lo alto e ilumina las tinieblas.", 
                "A mi alrededor hay tantas personas que viven en la oscuridad del duelo, de la enfermedad, de la confusión o del pecado. Ilumínalas. Ilumíname también a mí, o Sol, sé nuestra luz, para que también yo pueda ser luz del mundo.",
            ],
            [
                "Señor Jesús, Rey de todas las naciones, elegiste nacer en un establo en vez de un palacio. Tu Reino no es de este mundo y todas las naciones te pertenecen, pues tu Padre te dijo <<Pídemelo y te daré en herencia las naciones>>", 
                "Ven a reinar en nuestras familias, en nuestros hogares, comunidades y pueblos. Ven a reinar en mí, o Rey de las Naciones.",

            ],
            [
                "Señor Jesús, Emmanuel, Dios con nosotros. En este nombre está todo. Has asumido nuestra carne, has entrado en nuestro mundo. Sabes lo que es sentir cansancio, hambre y miedo. Sabes lo que es sufrir hasta la Cruz. Así, no estoy solo en mis cruces, sino que Dios está conmigo.",
                "Haz que esta verdad cale en todos los corazones. Tú estás conmigo, estás con nosotros. Estás de verdad en la alegría y el llanto, y vienes, porque me amas, para quedarte."
            ]
        ];
        const novenaAdviento = crearDiasNovena(antifonasAdviento, meditacionesAdviento, null, oracionFinalAdviento, titulosAdviento)
            .map((dia, indice) => ({
                ...dia,
                coronilla: coronillaAdviento[indice]
            }));
    //Letanías de Adviento
        //null
    //Oración de Adviento
        //null
           
//Definición de las novenas
    // Existencia
        const novenas = [
            {
            id: "abandono",
                nombre: "del Abandono",
                imagen: "Dolindo.jpg",
                fechaOficial: null,
                tieneOracion: true,
                tieneLetanias: false,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "sagrado_corazon",
                nombre: "Sagrado Corazón de Jesús",
                imagen: "SagradoCorazon.jpg",
                fechaOficial: { tipo: "movible", offsetDesdePascua: 68 },
                tieneLetanias: true,
                tieneOracion: true,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "divina_misericordia",
                nombre: "Divina Misericordia",
                imagen: "Jesus_Divina_Misericordia.jpg",
                fechaOficial: { tipo: "movible", offsetDesdePascua: 7 },
                tieneLetanias: true,
                tieneOracion: false,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "espiritu_santo",
                nombre: "Espíritu Santo",
                imagen: "EspirituSanto.jpg",
                fechaOficial: { tipo: "movible", offsetDesdePascua: 49 },
                tieneLetanias: true,
                tieneOracion: true,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "angel_custodio",
                nombre: "Ángel Custodio",
                imagen: "AngelCustodio.jpg",
                fechaOficial: { tipo: "fija", mes: 10, dia: 2 },
                tieneLetanias: false,
                tieneOracion: true,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "perdon",
                nombre: "para pedir Perdón por los Pecados",
                imagen: "Perdon.jpg",
                fechaOficial: null,
                tieneOracion: true,
                tieneLetanias: true,
                tieneCoronilla: true,
                oculta: true
            },
            {
            id: "castidad",
                nombre: "para pedir la Castidad",
                imagen: "Castidad.jpg",
                fechaOficial: null,
                tieneOracion: false,
                tieneLetanias: false,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "padre_pio",
                nombre: "Padre Pío",
                imagen: "PadrePio.jpg",
                fechaOficial: { tipo: "fija", mes: 9, dia: 23 },
                tieneOracion: true,
                tieneLetanias: false,
                tieneCoronilla: false,
                oculta: false
            },
            {
            id: "santa_teresa",
                nombre: "Santa Teresa de Jesús",
                imagen: "SantaTeresa.jpg",
                fechaOficial: { tipo: "fija", mes: 10, dia: 15 },
                tieneOracion: false,
                tieneLetanias: false,
                tieneCoronilla: false,
                oculta: false
            },
            {
            id: "san_miguel",
                nombre: "Arcángel San Miguel",
                imagen: "SanMiguel.png",
                fechaOficial: { tipo: "fija", mes: 9, dia: 29 },
                tieneOracion: true,
                tieneLetanias: false,
                tieneCoronilla: true,
                oculta: false
            },
            {
            id: "virgen_rosario",
                nombre: "Virgen del Rosario",
                imagen: "VirgenRosario.jpg",
                fechaOficial: { tipo: "fija", mes: 10, dia: 7 },
                tieneOracion: false,
                tieneLetanias: true,
                tieneCoronilla: true,
                oculta: false
            },
            {
                id: "adviento",
                nombre: "Adviento",
                imagen: "Adviento.png",
                fechaOficial: { tipo: "fija", mes: 12, dia: 24 },
                tieneCoronilla: true,
                oculta: false
            }
        ];
    //Contenido
        const contenidoNovenas = {        
            abandono: {
                coronilla: coronillaAbandono,
                novena: novenaAbandono,
                oracion: oracionAbandono, 
                letanias: null
            },
            sagrado_corazon: {
                coronilla: coronillaSagradoCorazon,
                novena: novenaSagradoCorazon,
                oracion: oracionSagradoCorazon,
                letanias: letaniasSagradoCorazon
            },
            divina_misericordia: {
                coronilla: coronillaDivinaMisericordia,
                novena: novenaDivinaMisericordia,
                oracion: null,
                letanias: letaniasDivinaMisericordia
            },
            espiritu_santo: {
                coronilla: coronillaEspirituSanto,
                novena: novenaEspirituSanto,
                oracion: VeniCreator,
                letanias: letaniasEspirituSanto
            },
            angel_custodio: {
                coronilla: coronillaAngelCustodio,
                novena: novenaAngelCustodio,
                oracion: OracionBerchmansAngelCustodio,
                letanias: null
            },
            castidad: {
                coronilla: coronillaCastidad,
                novena: novenaCastidad,
                oracion: OracionEclesiastico,
                letanias: null
            },
            perdon: {
                coronilla: coronillaPerdon,
                novena: novenaPerdon,
                oracion: Salmo50,
                letanias: LetaniasPenitenciales
            },
            padre_pio: {
                coronilla: null,
                novena: novenaPadrePio,
                oracion: OracionPadrePio,
                letanias: null
            },
            santa_teresa: {
                coronilla: null,
                novena: novenaSantaTeresa,
                oracion: null,
                letanias: null
            },
            san_miguel: {
                coronilla: coronillaSanMiguel,
                novena: novenaSanMiguel,
                oracion: OracionSanMiguel, 
                letanias: null
            },
            virgen_rosario: {
                rosarioDelDia: true,
                novena: novenaVirgenRosario,
                oracion: null,
                // rosario.js se carga después de novenas.js.
                get letanias() { return LetaniasRosario; }
            },
            adviento: {
                novena: novenaAdviento,
                coronilla: coronillaAdviento,
                oracion: null,
                letanias: null
            },
        };
    //Ordena alfabéticamente
        novenas.sort((a,b)=>a.nombre.localeCompare(b.nombre));
