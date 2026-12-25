export const operators={
 Repsol:{price:.62,credit:30},
 myAtlante:{price:.67,credit:0},
 Wenea:{price:.59,credit:0},
 Zunder:{price:.59,credit:0},
 IONITY:{price:.65,credit:0},
 Hotel:{price:.30,credit:0},
 Otro:{price:.55,credit:0}
};
export const catalog=[
 {name:'Repsol Ponferrada',location:'Repsol Codisoil, Avenida de los Escritores, s/n, Ponferrada, León, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-codisoil-s-a-zqythwsdunwjl9ryco09',note:'Repsol Codisoil: dos CCS de 50 kW registrados. Confirma disponibilidad, potencia y tarifa en Waylet antes de salir.'},
 {name:'Wenea Tordesillas',location:'Wenea Station, Calle Mijo 2, Tordesillas, Valladolid, España',operator:'Wenea',power:360,source:'https://wenea.com/carga-con-wenea/rutas-en-coche-electrico/puntos-de-carga-a6/',note:'Opción rápida junto a A-6/A-62; alternativa a Repsol de menor potencia en Tordesillas.'},
 {name:'Repsol Tordesillas',location:'Repsol Tordesillas, Valladolid, España',operator:'Repsol',power:50,source:'https://www.electromaps.com/es/puntos-carga/espana/valladolid/47100/es-repsol-tordesillas-valladolid-calle-acercas',note:'Alternativa de menor potencia; comprobar CCS exacto y acceso en Waylet.'},
 {name:'Atlante Cervera del Llano',location:'Atlante Restaurante San Fermín, A-3 km 141, Cervera del Llano, Cuenca, España',operator:'myAtlante',power:300,source:'https://www.electromaps.com/es/puntos-carga/espana/cuenca/cervera-del-llano/atlante-restaurante-san-fermin-autovia-del-este',note:'Ocho CCS de hasta 300 kW según Electromaps; parada temprana el sábado. Validar tarifa en myAtlante.'},
 {name:'Repsol Tébar',location:'Repsol Herca, A-3 km 186, Tébar, Cuenca, España',operator:'Repsol',power:100,source:'https://cargadores.org/punto/repsol-herca-1999-s-l-0hkglvjtasjhjlhqmgrk',note:'CCS 100 kW. No sustituir directamente a Albacete sin recalcular el tramo a Benidorm.'},
 {name:'Repsol Albacete',location:'Repsol CRED Albacete, A-31 km 69, Albacete, España',operator:'Repsol',power:150,source:'https://cuandocargo.es/cargadores/albacete/albacete/repsol-es-cred-albacete-cr-a-31-penzj8ikyrq684bkii7c',note:'Hub de recarga hasta 150 kW. Confirmar ficha y disponibilidad en Waylet.'},
 {name:'Zunder La Roda',location:'Zunder Restaurante Juanito, La Roda, Albacete, España',operator:'Zunder',power:300,source:'https://www.zunder.com/estacion-carga-ultra-rapida-zunder-la-roda-albacete/',note:'Alternativa rápida a pie de A-31; recalcular distancia restante.'},
 {name:'Zunder Albacete',location:'Zunder Albacete A-31 km 70, Albacete, España',operator:'Zunder',power:360,source:'https://www.zunder.com/estacion-de-carga-zunder-en-albacete/',note:'Alternativa al hub Repsol de Albacete.'},
 {name:'B&B HOTEL Madrid Arganda',location:'B&B HOTEL Madrid Arganda, Avenida de Madrid 105, Arganda del Rey, España',operator:'Hotel',power:22,source:'https://www.hotel-bb.com/es/hotel/madrid-arganda',note:'Solo alojamiento, sin recargar en el hotel. Tel. 918 729 140. Recarga pública antes de llegar.',type:'hotel'}
];
catalog.push(
 {name:'IONITY Puerto Lumbreras',location:'IONITY Puerto Lumbreras, Lorca, Murcia, España',operator:'IONITY',power:350,source:'https://fuelobserver.es/puntos-recarga/murcia/lorca/ionity-puerto-lumbreras-2023002125',note:'CCS hasta 350 kW en ficha de recarga. Verificar acceso y precio. Alternativa ultrarrápida a Repsol de 50 kW.'},
 {name:'Repsol Puerto Lumbreras',location:'Repsol, Puerto Lumbreras, Murcia, España',operator:'Repsol',power:50,source:'https://www.electromaps.com/es/puntos-carga/espana/murcia/puerto-lumbreras/repsol-puerto-lumbreras-avenida-rey-juan-carlos-i',note:'Alternativa de 50 kW con información de servicio contradictoria; no depender de ella sin comprobar Waylet.'},
 {name:'Atlante Aldi Granada',location:'Aldi Granada, Granada, España',operator:'myAtlante',power:150,source:'https://www.yanubo.com/recarga/andalucia/granada/granada/atlante-aldi-granada-granada-312998',note:'Ficha de cuatro puntos de hasta 150 kW, señalados como previstos. No dependas de ellos sin confirmar apertura en myAtlante.'},
 {name:'Atlante Aldi Córdoba',location:'Aldi Avenida El Brillante, Córdoba, España',operator:'myAtlante',power:150,source:'https://openchargemap.org/poi/details/305190',note:'Alternativa pública rápida de hasta 150 kW según Open Charge Map. Verifica el CCS y la tarifa en myAtlante.'},
 {name:'Zunder Mérida',location:'Hotel Romero, A-66 salida 630, Mérida, Badajoz, España',operator:'Zunder',power:360,source:'https://www.zunder.com/zunder-inaugura-en-merida-la-estacion-de-carga-ultrarrapida-para-vehiculos-electricos-mas-grande-de-la-a-66/',note:'16 puntos de hasta 360 kW. Confirma su estado y tarifa.'},
 {name:'Zunder Cáceres',location:'Parque Comercial Maltravieso, Cáceres, España',operator:'Zunder',power:180,source:'https://www.zunder.com/estacion-de-carga-ultra-rapida-zunder-caceres/',note:'Alternativa en la salida 555 de la A-66. Potencia de planificación provisional; comprobar en la app.'},
 {name:'Repsol Benavente',location:'Repsol, Carretera Madrid 45, Benavente, Zamora, España',operator:'Repsol',power:160,source:'https://www.electromaps.com/es/puntos-carga/espana/zamora/benavente/repsol-benavente-carretera-madrid',note:'Dos CCS hasta 160 kW; potencia real puede ser menor. Verifica precio y disponibilidad en Waylet.'}
);
catalog.push(
 {name:'Repsol Campo Real',location:'Repsol, M-209 km 4, Campo Real, Madrid, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-campo-real-lshoggzdcrzb4zidth58',note:'Carga pública CCS 50 kW próxima a Arganda del Rey. Prioridad Waylet; comprueba estado y desvío real. Alternativa más rápida: REMO DIA Arganda.'},
 {name:'REMO DIA Arganda',location:'DIA, Paseo de los Navegantes 22, Arganda del Rey, Madrid, España',operator:'Otro',power:150,source:'https://cuandocargo.es/cargadores/madrid/arganda-del-rey/dia-arganda-del-rey-p-de-los-navegantes-qtmgdmqd9jnuu5pn9gbd',note:'Alternativa de 150 kW en Arganda si Campo Real no está operativo o prefieres ahorrar tiempo. Confirmar horario, tarifa y operador; no aplicar saldo Waylet.'},
 {name:'Repsol Benidorm',location:'Repsol CRED Benidorm, CV-70 km 47, Benidorm, Alicante, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-cred-benidorm-v1y1nz4gxw6di9khb3zl',note:'CCS 50 kW. Carga pública antes del alojamiento o durante la estancia. Verifica Waylet y distancia al hotel elegido.'},
 {name:'Repsol Finestrat',location:'Repsol CRED Finestrat, Polígono Industrial La Cala, parcela 1 A, Finestrat, Alicante, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-cred-finestrat-hoq7dtti6gqmczwot31g',note:'Alternativa Repsol de 50 kW en la zona de La Cala. Confirma cuál queda más cerca de tu alojamiento.'},
 {name:'Repsol Granada Zaidín',location:'Repsol Zaidín, Avenida Dílar 21, Granada, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-zaidin-nwxygoqeo6nkw8ew0d0l',note:'CCS 50 kW. Recarga pública antes de entrar al alojamiento. Alternativa de mayor potencia: Atlante Aldi Granada.'},
 {name:'Repsol Córdoba El Arcángel',location:'Repsol El Arcángel, Calle Enrique Puga s/n, Córdoba, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-cred-el-arcangel-amhenci7c98spcemjw9y',note:'CCS 50 kW. Prioriza Waylet; si necesitas una recarga más rápida, Atlante Aldi Córdoba (hasta 150 kW).'},
 {name:'Repsol Béjar II',location:'Repsol CRED Béjar II, N-630 km 412, Béjar, Salamanca, España',operator:'Repsol',power:180,source:'https://fuelobserver.es/puntos-recarga/salamanca/bejar/repsol-es-cred-bejar-ii-min8ncqxlsz9ypruxpqp',note:'Una toma CCS hasta 180 kW y otra de 50 kW. Recarga en ruta antes de Salamanca para evitar cargar en el alojamiento.'},
 {name:'Repsol Salamanca Blanco Arrabal',location:'Repsol Blanco Arrabal, Carretera de Fregeneda 45, Salamanca, España',operator:'Repsol',power:50,source:'https://cargadores.org/punto/repsol-es-g-r-a-blanco-arrabal-8i9xcz0gzisd6m5swtgd',note:'CCS 50 kW. Alternativa pública en Salamanca si necesitas completar la batería antes de salir hacia Lugo.'}
);
// Published station coordinates, matched by exact address to preserve custom edits.
const gpsCoordinates={
  "Repsol Ponferrada": "42.54958,-6.60684",
  "Wenea Tordesillas": "41.51544,-5.01842",
  "Repsol Tordesillas": "41.5011320035,-5.0042318922",
  "Atlante Cervera del Llano": "39.7891297889,-2.4272345069",
  "Repsol Tébar": "39.48435,-2.15837",
  "Repsol Albacete": "39.03281,-1.89145",
  "Zunder La Roda": "39.21743902,-2.18616354",
  "Zunder Albacete": "39.0295227874,-1.8881336325",
  "B&B HOTEL Madrid Arganda": "40.30963,-3.48123",
  "IONITY Puerto Lumbreras": "37.57572,-1.80136",
  "Repsol Puerto Lumbreras": "37.5678737,-1.8049505",
  "Atlante Aldi Granada": "37.2012982689,-3.6151164371",
  "Atlante Aldi Córdoba": "37.9037295075,-4.7893922994",
  "Zunder Mérida": "38.8598788671,-6.3640551861",
  "Zunder Cáceres": "39.4567121344,-6.3693558092",
  "Repsol Benavente": "41.99221,-5.64719",
  "Repsol Campo Real": "40.33142,-3.40342",
  "REMO DIA Arganda": "40.29418,-3.42638",
  "Repsol Benidorm": "38.55932,-0.13479",
  "Repsol Finestrat": "38.53870,-0.17285",
  "Repsol Granada Zaidín": "37.16062,-3.59954",
  "Repsol Córdoba El Arcángel": "37.87708,-4.76620",
  "Repsol Béjar II": "40.38966,-5.75081",
  "Repsol Salamanca Blanco Arrabal": "40.95487,-5.67464"
};
for(const c of catalog)c.gpsCoords=gpsCoordinates[c.name]||"";
// Additional alternatives, not inserted into saved trips.
catalog.push(...[
  {
    "name": "Repsol Ponferrada Montearenas",
    "location": "Repsol Montearenas, Ponferrada, León, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "42.55087,-6.57621",
    "source": "https://cargadores.org/punto/repsol-es-carburantes-montearenas-s-l-cc16pulj2prcmslygan4",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "Repsol Ponferrada Asturias",
    "location": "Repsol, Avenida Asturias 137, Ponferrada, León, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "42.56529,-6.60574",
    "source": "https://cargadores.org/punto/repsol-es-santiago-del-orbigo-s-l-cvcxlqwsq3qzavcnkofn",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "Repsol Trabadelo",
    "location": "Repsol, N-6 km 414,5, Trabadelo, León, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "42.64649,-6.87685",
    "source": "https://cargadores.org/punto/repsol-es-carburantes-de-ponferrada-s-l-izinf9swkqfakepewazp",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "TotalEnergies Astorga",
    "location": "Café El Maragato, carretera Madrid-Coruña km 326, Astorga, León, España",
    "operator": "Otro",
    "power": 100,
    "gpsCoords": "42.46512,-6.07352",
    "source": "https://cargadores.org/punto/totalenergies-cafe-rest-el-maragato-x2hq1qhrtvswm1nt5sd1",
    "note": "CCS 100 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en la aplicación del operador."
  },
  {
    "name": "Repsol Granada Los Vergeles",
    "location": "Repsol, Calle de la Sultana 9, Granada, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "37.15084,-3.59238",
    "source": "https://cargadores.org/punto/repsol-es-cred-los-vergeles-ltirhnz7ik8ynodpy1fx",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "Repsol Granada Atlantic Romero",
    "location": "Repsol, Avenida de Andalucía 116, Granada, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "37.19817,-3.63778",
    "source": "https://cargadores.org/punto/repsol-es-atlantic-romero-re5wj0aqcvlteeb3li9u",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "Repsol Guadix Santa Ana",
    "location": "Repsol, Avenida Medina Olmos 50, Guadix, Granada, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "37.29819,-3.12939",
    "source": "https://cargadores.org/punto/repsol-es-santa-ana-bfj54om4pio89y84hzrw",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "Repsol Caniles El Pilar",
    "location": "Repsol, C-323 111, Caniles, Granada, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "37.45203,-2.73373",
    "source": "https://cargadores.org/punto/repsol-es-gasoleos-el-pilar-i68m21qucdqe5sp0oir7",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  },
  {
    "name": "Repsol Lugo Lence Torres",
    "location": "Repsol, Avenida Benigno Rivera 50, Lugo, España",
    "operator": "Repsol",
    "power": 50,
    "gpsCoords": "43.03935,-7.57320",
    "source": "https://cargadores.org/punto/repsol-es-lence-torres-s-l-2-xj1jbjsmwlksflazuegy",
    "note": "CCS 50 kW declarado al registro de la DGT. Comprueba el acceso, la disponibilidad y el precio en Waylet."
  }
]);
export const checklist=[
 'Salir con la batería prevista y neumáticos revisados.',
 'Comprobar ruta, kilómetros y posibles desvíos en el navegador.',
 'Revisar disponibilidad y precio de Repsol en Waylet.',
 'Consultar las estaciones alternativas en myAtlante y otros operadores.',
 'Confirmar los cargadores públicos próximos a cada alojamiento; no se prevé cargar en hoteles.',
 'Comprobar tráfico, previsión meteorológica y margen de batería.'
];
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
export const clone=x=>JSON.parse(JSON.stringify(x));
export function makeStop(c={},data={}){return {id:uid(),name:c.name||'Nueva parada',location:c.location||'',type:c.type||'charge',km:0,operator:c.operator||'Repsol',power:c.power||150,target:85,price:null,credit:null,avgSpeed:null,chargeLimit:null,hotelCharge:false,wait:5,nights:1,departure:'09:00',note:c.note||'',source:c.source||'',...data}}
function baseDemo(){return {id:uid(),name:'Escapada a Benidorm',origin:'Arteixo',originLocation:'Arteixo, A Coruña, España',date:'2027-02-12',time:'10:00',capacity:73,initial:100,reserve:15,speed:120,average:92,consumption:23.5,conditions:'normal',dc:160,ac:11,efficiency:92,extra:0,dieselConsumption:6.5,dieselPrice:1.68,operators:clone(operators),checks:[],stops:[
 makeStop(catalog[0],{km:214.4,target:90}),
 makeStop(catalog[1],{km:208.2,target:90}),
 makeStop(catalog[8],{km:215,target:100,wait:0,hotelCharge:true}),
 makeStop(catalog[5],{km:229,target:88}),
 makeStop({name:'Benidorm',location:'Benidorm, Alicante, España'},{type:'destination',km:200,wait:0})
 ]}}
export function grandTour(){
 const t=baseDemo();
 const find=n=>catalog.find(c=>c.name===n);
 const stay=(name,loc,km,nights)=>makeStop({name,location:loc,operator:'Hotel',power:11,type:'hotel',note:'Alojamiento por confirmar. No incluye desplazamientos turísticos.'},{km,nights,target:100,wait:0,hotelCharge:true});
 t.name='Ruta febrero 2027 · Levante y Andalucía';
 t.stops=t.stops.slice(0,-1).concat([
 stay('Benidorm','Benidorm, Alicante, España',200,3),
 makeStop(find('IONITY Puerto Lumbreras'),{km:206,target:85}),
 stay('Granada','Granada, España',186,2),
 {...stay('Córdoba','Córdoba, España',202,4),avgSpeed:96},
 makeStop(find('Zunder Mérida'),{km:235,target:75,avgSpeed:82}),
 makeStop(find('Zunder Cáceres'),{km:75,target:90}),
 stay('Salamanca','Salamanca, España',205,1),
 makeStop(find('Repsol Benavente'),{km:134,target:95}),
 makeStop({name:'Lugo',location:'Lugo, España'},{type:'destination',km:240,wait:0})
 ]);
 return publicChargingPlan(t);
}
// Las distancias locales se tratan como márgenes aproximados, no rutas GPS verificadas.
const lodgingPlans=[
 {match:/arganda|madrid/i,station:'Repsol Campo Real',extra:6,local:7,target:96,alt:'REMO DIA Arganda (150 kW)'},
 {match:/benidorm/i,station:'Repsol Benidorm',extra:2,local:4,target:90,alt:'Repsol Finestrat (50 kW)'},
 {match:/granada/i,station:'Repsol Granada Zaidín',extra:2,local:3,target:88,alt:'Atlante Aldi Granada (150 kW)'},
 {match:/c[oó]rdoba/i,station:'Repsol Córdoba El Arcángel',extra:2,local:4,target:97,alt:'Atlante Aldi Córdoba (150 kW)'},
 {match:/salamanca/i,station:'Repsol Salamanca Blanco Arrabal',extra:2,local:3,target:80,alt:'Repsol Béjar II (180 kW) en ruta'}
];
const byName=name=>catalog.find(c=>c.name===name);
export function publicChargingPlan(t){
 if(t.publicChargingV168)return t;
 const s=t.stops;
 // Sustituye solo el tramo original sin modificaciones por una opción Repsol más rápida
 // que deja batería suficiente para pasar la noche en Salamanca sin añadir otra carga.
 let skipSalamanca=false;
 const mid=s.findIndex((x,i)=>x.name==='Zunder Mérida'&&s[i+1]?.name==='Zunder Cáceres'&&s[i+2]?.type==='hotel'&&/^Salamanca$/i.test(s[i+2].name)&&s[i+1]?.km===75&&s[i+2]?.km===205);
 if(mid>=0){
  s[mid].target=Math.max(s[mid].target,93);
  s[mid+1]=makeStop(byName('Repsol Béjar II'),{id:s[mid+1].id,km:215,target:90});
  s[mid+2].km=73;skipSalamanca=true;
 }
 const result=[];
 for(const h of s){
  if(h.type!=='hotel'){result.push(h);continue}
  const wasCharging=h.hotelCharge!==false||h.target>0;
  const previousNote=h.note||'';
  let plan=lodgingPlans.find(p=>p.match.test(h.name+' '+h.location));
  // Conserva una ubicación personalizada: se debe revisar la distancia cuando se elija el hotel.
  h.hotelCharge=false;h.target=0;h.chargeLimit=null;h.price=null;h.credit=null;
  if(skipSalamanca&&plan?.station==='Repsol Salamanca Blanco Arrabal'){
   h.note='Alojamiento sin recarga. Con la carga de Repsol Béjar se estima batería suficiente hasta Benavente. Alternativa pública si necesitas más margen: Repsol Blanco Arrabal (ver catálogo). Comprueba los km turísticos.';
  }else if(plan&&wasCharging&&result.at(-1)?.name!==plan.station){
   const station=byName(plan.station), incoming=h.km;
   result.push(makeStop(station,{km:incoming+plan.extra,target:plan.target,price:.48,avgSpeed:h.avgSpeed,nearLodging:true,wait:5,note:station.note+' Precio de referencia 0,48 €/kWh, no garantizado. Alternativa: '+plan.alt+'. Kilómetros al alojamiento por confirmar.'}));
   h.km=plan.local;h.avgSpeed=35;h.note='Solo alojamiento, sin recarga. La carga se realiza en '+plan.station+' antes de llegar. Distancia local provisional; ajusta cuando conozcas el alojamiento. No incluye desplazamientos turísticos.';
  }else if(plan&&result.at(-1)?.name===plan.station){
   h.note='Solo alojamiento, sin recarga. Utiliza el punto público anterior y comprueba el margen antes de salir.';
  }else{
   h.note='Solo alojamiento, sin recarga. Si necesitas cargar, añade un punto público próximo al hotel y verifica su distancia.';
  }
  if(previousNote&&!/solo alojamiento|alojamiento y cargador por confirmar|el hotel anuncia cargador|alojamiento por confirmar|carga se realiza/i.test(previousNote))h.note+=' Nota previa: '+previousNote;
  result.push(h);
 }
 t.stops=result;t.publicChargingV168=true;return t;
}
export function demo(){return publicChargingPlan(baseDemo())}
export function updateTravelPreferences(data){
 if(data.preferencesV168)return data;
 for(const t of data.trips){
  const original=t.name==='Escapada a Benidorm'||t.name==='Ruta febrero 2027 · Levante y Andalucía';
  const sameJourney=t.date==='2027-02-12'&&t.origin.toLowerCase()==='arteixo'&&['benidorm','lugo'].includes(t.stops.at(-1)?.name.toLowerCase());
  if(original||sameJourney){t.dieselPrice=1.68;publicChargingPlan(t);}
 }
 data.preferencesV168=true;return data;
}
export function fresh(){const x=demo();return {...x,name:'Nuevo viaje',origin:'Mi salida',originLocation:'',date:new Date().toISOString().slice(0,10),time:'09:00',stops:[makeStop({name:'Mi destino'},{type:'destination',km:100,wait:0})]}}
export const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const num=(n,f=0)=>Number.isFinite(Number(n))?Number(n):f;
export function normalizeTrip(raw){
 const d=demo(), r=raw||{}, t={...d,...r};
 t.id=typeof r.id==='string'&&r.id?r.id:uid();
 t.publicChargingV168=r.publicChargingV168===true;
 for(const k of ['name','origin','originLocation']) t[k]=typeof t[k]==='string'?t[k].slice(0,160):d[k];
 if(!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||!Number.isFinite(Date.parse(t.date)))t.date=d.date;
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t.time))t.time=d.time;
 const limits={capacity:[10,200],initial:[0,100],reserve:[0,60],speed:[30,120],average:[30,100],consumption:[5,60],dc:[10,350],ac:[1,22],efficiency:[50,100],extra:[0,10000],dieselConsumption:[1,30],dieselPrice:[0,10]};
 for(const [k,[a,b]] of Object.entries(limits))t[k]=clamp(num(t[k],d[k]),a,b);
 t.conditions=['normal','frio','lluvia','favorable'].includes(t.conditions)?t.conditions:'normal';
 t.operators={};for(const [k,v] of Object.entries(operators)){const o=r.operators?.[k]||v;t.operators[k]={price:clamp(num(o.price,v.price),0,5),credit:clamp(num(o.credit,v.credit),0,100)}}
 t.checks=Array.isArray(t.checks)?t.checks.filter(i=>Number.isInteger(i)&&i>=0&&i<checklist.length):[];
 t.stops=(Array.isArray(r.stops)&&r.stops.length?r.stops:d.stops).slice(0,100).map(s=>{
 const u=makeStop({},s||{});u.id=typeof u.id==='string'?u.id:uid();
 for(const k of ['name','location','note','source'])u[k]=typeof u[k]==='string'?u[k].slice(0,k==='note'?1000:300):'';
 u.type=['charge','hotel','rest','destination'].includes(u.type)?u.type:'charge';
 u.hotelCharge=u.type==='hotel'&&(s?.hotelCharge===true||(s?.hotelCharge===undefined&&Number(s?.target)>0));
 u.operator=Object.hasOwn(operators,u.operator)?u.operator:'Otro';
 for(const [k,[a,b]] of Object.entries({km:[0,1500],power:[1,500],target:[0,100],wait:[0,720],nights:[1,30]}))u[k]=clamp(num(u[k],0),a,b);
 u.nights=Math.round(u.nights);
 u.chargeLimit=u.chargeLimit===null||u.chargeLimit===''||u.chargeLimit===undefined?null:clamp(num(u.chargeLimit,30),0,10080);
 u.avgSpeed=u.avgSpeed===null||u.avgSpeed===''||u.avgSpeed===undefined?null:clamp(num(u.avgSpeed,80),20,120);
 for(const [k,max] of [['price',5],['credit',100]])u[k]=u[k]===null||u[k]===''||u[k]===undefined?null:clamp(num(u[k],0),0,max);
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(u.departure))u.departure='09:00';
 return u;
 });
 // Migrate only the original, unmodified planned station. Keep custom locations and tariffs.
 t.stops.forEach((s,i)=>{
  if(s.name!=='Repsol Ponferrada'||s.type!=='charge'||s.operator!=='Repsol'||s.location!=='Repsol, A-6 km 390,3, Ponferrada, León, España'||s.source!=='https://www.openchargemap.org/poi/details/274502')return;
  const replacement=catalog[0], next=t.stops[i+1];
  const standard=i===0&&t.origin.trim().toLowerCase()==='arteixo'&&s.km===228&&next?.location===catalog[1].location&&next.km===205;
  const note=s.note==='CCS hasta 180 kW según ficha comunitaria. Confirmar acceso, potencia y tarifa en Waylet.'?'':s.note;
  Object.assign(s,{location:replacement.location,power:replacement.power,source:replacement.source,note:replacement.note+(standard?'':' Revisa las distancias al nuevo punto.')+(note?' Nota anterior: '+note:'')});
  if(standard){s.km=214.4;next.km=208.2}
 });
 return t;
}
export function effectiveConsumption(t){const factors={normal:1,frio:1.12,lluvia:1.18,favorable:.93};return t.consumption*(.55+.45*(t.speed/120)**2)*(factors[t.conditions]||1)}
export const datetime=(date,time)=>Date.parse(date+'T'+time+':00Z');
export const clock=ms=>Number.isFinite(ms)?new Date(ms).toISOString().slice(11,16):'—';
export const dayKey=ms=>Number.isFinite(ms)?new Date(ms).toISOString().slice(0,10):'—';
export function dcMinutes(capacity,arrival,target,power,vehiclePower=power){let hours=0;for(const [from,to,ratio] of [[0,60,.78],[60,80,.55],[80,90,.32],[90,100,.17]]){const width=Math.max(0,Math.min(target,to)-Math.max(arrival,from));hours+=capacity*width/100/(Math.max(1,Math.min(power,vehiclePower*ratio)))}return hours*60}
export function calc(t){
 const cons=effectiveConsumption(t),avg=t.speed*t.average/100,cap=t.capacity,eff=t.efficiency/100;
 let soc=t.initial, time=datetime(t.date,t.time),from=t.origin,fromloc=t.originLocation||t.origin,blocked=false;
 let total={km:0,driving:0,publicMinutes:0,hotelMinutes:0,rest:0,energy:0,billed:0,publicCost:0,hotelCost:0,credit:0,extra:t.extra,gross:0,net:0,min:soc,charges:0,hotels:0,nights:0};
 let days=[],warnings=[],rows=[];
 if(soc<t.reserve)warnings.push('La batería inicial está por debajo de la reserva.');
 let day={date:dayKey(time),start:time,from,initial:soc,rows:[],km:0,driving:0,charge:0,rest:0};days.push(day);
 for(const s of t.stops){
  let drive=s.km/Math.min(s.avgSpeed??avg,t.speed)*60, used=s.km*cons/100,rawArrival=blocked?null:soc-used/cap*100;
  let arrival=rawArrival===null?null:Math.max(0,rawArrival),canReach=!blocked&&rawArrival>=-1e-8,leave=canReach?arrival:null,reasons=[];
  let at=blocked?null:time+drive*60000, depart=at;
  let billed=0,energy=0,gross=0,credit=0,chargeMin=0,power=0,price=s.price??t.operators[s.operator].price,creditRate=s.credit??t.operators[s.operator].credit;
  total.km+=s.km;total.driving+=drive;total.energy+=used;day.km+=s.km;day.driving+=drive;
  if(!canReach){reasons.push(blocked?'No calculado: corrige primero el tramo anterior.':'Tramo inviable: faltan '+Math.ceil(Math.abs(rawArrival)*cap/100)+' kWh para llegar. Añade una recarga anterior.');if(!blocked)warnings.push(s.name+': '+reasons[0]);blocked=true;at=null;depart=null}
  else{
   total.min=Math.min(total.min,arrival);
   if(arrival<t.reserve-1e-7){reasons.push('Llegada por debajo de tu reserva de '+t.reserve+' %.');warnings.push(s.name+': '+reasons[0])}
   if(s.type==='charge'){
    power=Math.min(t.dc,s.power);
    leave=Math.max(arrival,s.target);
    energy=(leave-arrival)*cap/100;
    chargeMin=dcMinutes(cap,arrival,leave,power,t.dc);
    if(s.chargeLimit!==null&&s.chargeLimit!==undefined){
      if(s.chargeLimit+1e-6<chargeMin){
       let lo=arrival,hi=leave;
       for(let j=0;j<40;j++){const mid=(lo+hi)/2;if(dcMinutes(cap,arrival,mid,power,t.dc)>s.chargeLimit)hi=mid;else lo=mid}
       leave=lo;energy=(leave-arrival)*cap/100;chargeMin=s.chargeLimit;
       reasons.push('Con el tiempo de recarga elegido no se alcanza el objetivo de batería.');warnings.push(s.name+': '+reasons.at(-1));
      }else chargeMin=s.chargeLimit;
    }
    depart=at+(chargeMin+s.wait)*60000;
    total.publicMinutes+=chargeMin;total.rest+=s.wait;day.charge+=chargeMin;day.rest+=s.wait;
    if(energy>.001)total.charges++;
   }else if(s.type==='hotel'){
    power=s.hotelCharge?Math.min(t.ac,s.power):0;
    const next=new Date(at);next.setUTCDate(next.getUTCDate()+s.nights);
    const planned=datetime(next.toISOString().slice(0,10),s.departure);
    depart=Math.max(at,planned);
    const available=Math.min(s.chargeLimit??Infinity,Math.max(0,(depart-at)/60000-s.wait));
    const requested=s.hotelCharge?Math.max(0,(s.target-arrival)*cap/100):0;
    energy=Math.min(requested,available/60*power*eff);
    chargeMin=power>0?energy/(power*eff)*60:0;
    leave=clamp(arrival+energy/cap*100,0,100);
    if(energy+1e-6<requested){reasons.push('No hay horas suficientes para alcanzar el objetivo nocturno.');warnings.push(s.name+': '+reasons.at(-1))}
    total.hotelMinutes+=chargeMin;total.hotels++;total.nights+=s.nights;
   }else{depart=at+s.wait*60000;day.rest+=s.wait;total.rest+=s.wait}
   if(s.type==='charge'||s.type==='hotel'){
    billed=energy/eff;gross=billed*price;credit=gross*creditRate/100;
    total.billed+=billed;total.credit+=credit;
    if(s.type==='hotel')total.hotelCost+=gross;else total.publicCost+=gross;
   }
   soc=leave;time=depart;
  }
  const row={...s,stationPower:s.power,from,fromloc,drive,used,arrival:canReach?arrival:null,rawArrival,leave,at,depart,energy,billed,gross,credit,price,creditRate,chargeMin,power,reasons,canReach};
  rows.push(row);day.rows.push(row);day.end=at;day.to=s.name;
  if(canReach&&s.type==='hotel'&&s!==t.stops.at(-1)){day={date:dayKey(depart),start:depart,from:s.name,initial:leave,rows:[],km:0,driving:0,charge:0,rest:0};days.push(day)}
  from=s.name;fromloc=s.location||s.name;
 }
 total.gross=total.publicCost+total.hotelCost+total.extra;total.net=total.gross-total.credit;total.diesel=total.km*t.dieselConsumption/100*t.dieselPrice;
 total.complete=!blocked;const last=rows.at(-1);
 return {cons,avg,range:cap/cons*100,safeRange:cap/cons*100*(100-t.reserve)/100,total,days,rows,warnings,last};
}

// Navigation starts at the device's current location. Keep intermediate
// charging stops in their planned order; Google mobile browsers allow 3.
export function gpsDestination(stop){return String(stop?.location||'').trim()||String(stop?.name||'').trim()}
export function gpsGoogleDestination(stop){
 const address=gpsDestination(stop);
 const known=catalog.find(c=>c.location.trim().toLowerCase()===address.toLowerCase());
 return known?.gpsCoords||address;
}
export function gpsUrls(stops){
 const valid=stops.filter(s=>gpsDestination(s));
 const places=valid.map(gpsDestination),googlePlaces=valid.map(gpsGoogleDestination);
 if(!places.length)return null;
 const destination=places.at(-1),waypoints=places.slice(0,-1),enc=encodeURIComponent;
 const googleDestination=googlePlaces.at(-1),googleWaypoints=googlePlaces.slice(0,-1);
 return {
  google:googleWaypoints.length<=3?'https://www.google.com/maps/dir/?api=1&destination='+enc(googleDestination)+'&travelmode=driving&dir_action=navigate'+(googleWaypoints.length?'&waypoints='+enc(googleWaypoints.join('|')):''):null,
  apple:'https://maps.apple.com/directions?destination='+enc(destination)+'&mode=driving'+waypoints.map(point=>'&waypoint='+enc(point)).join('')
 };
}

// Smart editing: offline distance estimates from published station coordinates.
// Existing distances remain authoritative until the user accepts a proposed edit.
const cities={
 'arteixo':[43.3045,-8.5123], 'benidorm':[38.5411,-0.1225],
 'granada':[37.1773,-3.5986], 'córdoba':[37.8882,-4.7794],
 'salamanca':[40.9701,-5.6635], 'lugo':[43.0121,-7.5559],
 'madrid':[40.4168,-3.7038], 'arganda del rey':[40.3008,-3.4381]
};
export function pointCoords(s){
 const a=gpsGoogleDestination(s), match=a.match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);
 if(match){const p=match.slice(1).map(Number);return Math.abs(p[0])<=90&&Math.abs(p[1])<=180?p:null}
 const city=String(s?.name||'').trim().toLowerCase(), text=a.toLowerCase();
 return cities[city]&&(text===city||text.startsWith(city+',')||!s.location)?cities[city]:null;
}
export function geoKm(a,b){
 if(!a||!b)return null;
 const rad=Math.PI/180,dlat=(b[0]-a[0])*rad,dlon=(b[1]-a[1])*rad;
 return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.sin(dlat/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin(dlon/2)**2)));
}
const roundKm=n=>Math.round(Math.max(0,n)*10)/10;
const ratio=(km,d)=>d>0.5?Math.max(1.05,Math.min(3,km/d)):1.25;
function estimateDistance(a,b,newA,newB,base){
 const old=geoKm(a,b), now=geoKm(newA,newB);
 return now===null||old===null?null:roundKm(Math.max(now,base+(now-old)*ratio(base,old)));
}
export function chargeAlternatives(t,index,mode='replace'){
 const old=t.stops[index], prev=t.stops[index-1]||{name:t.origin,location:t.originLocation}, next=mode==='replace'?t.stops[index+1]:old;
 const a=pointCoords(prev), b=pointCoords(next), c=pointCoords(old);
 const plannedKm=mode==='replace'?old?.km:next?.km;
 if(plannedKm===undefined)return [];
 const baseline=calc(t);
 const prevRow=baseline.rows[index-1], departure=prevRow?prevRow.leave:t.initial;
 const result=[];
 for(const station of catalog){
  if(station.type==='hotel'||/señalados como previstos|no depender de ella sin comprobar/i.test(station.note))continue;
  if(t.stops.some((s,j)=>s.location===station.location&&(mode!=='replace'||index!==j)))continue;
  if(mode==='replace'&&station.location===old?.location)continue;
  const p=pointCoords(station);if(!p)continue;
  let km=null,nextKm=null, proximity=Infinity, detour=Infinity;
  if(mode==='replace'){
   if(!c||!a||(next&&!b))continue;
   proximity=geoKm(c,p);
   if(proximity>115)continue;
   km=estimateDistance(a,c,a,p,old.km);
   nextKm=next?estimateDistance(c,b,p,b,next.km):null;
   detour=km+(nextKm??0)-old.km-(next?.km??0);
  }else{
   if(!a||!b||!next)continue;
   const ab=geoKm(a,b),ap=geoKm(a,p),pb=geoKm(p,b);
   proximity=mode==='near'?pb:Math.max(0,ap+pb-ab);
   if(mode==='near'?pb>30:proximity>Math.max(18,ab*.24)||ap>ab*1.12+9||pb>ab*1.12+9)continue;
   const factor=ratio(next.km,ab), whole=Math.max(next.km,ap+pb,(ap+pb)*factor);
   if(ap+pb===0){km=0;nextKm=roundKm(next.km)}
   else {km=roundKm(whole*ap/(ap+pb));nextKm=roundKm(whole-km)}
   detour=km+nextKm-next.km;
  }
  if(km===null||km>1500||(next&&nextKm===null))continue;
  const target=Math.min(100,Math.max(mode==='replace'?Math.max(80,old.target||0):85,Math.ceil((nextKm??0)*effectiveConsumption(t)/t.capacity+t.reserve)));
  const stop=makeStop(station,{id:mode==='replace'?old.id:uid(),km,target,nearLodging:mode==='near'||(mode==='replace'&&old.nearLodging===true)});
  if(mode==='replace'){stop.wait=old.wait;stop.avgSpeed=old.avgSpeed}
  const candidate=applyChargeChange(t,index,mode,stop,nextKm);
  const r=calc(candidate), row=r.rows[index], following=r.rows[index+1];
  const safe=row.canReach&&row.arrival>=t.reserve&&(following?!(!following.canReach||following.arrival<t.reserve):true);
  const canReach=departure!==null&&row.canReach;
  result.push({station,stop,km,nextKm,proximity,detour,row,following,complete:r.total.complete,min:r.total.min,safe,canReach,total:r.total});
 }
 // Prefer a usable battery margin, then Repsol / myAtlante, then short detour.
 const priority=s=>s.operator==='Repsol'?0:s.operator==='myAtlante'?1:2;
 return result.sort((x,y)=>Number(y.safe)-Number(x.safe)||Number(y.canReach)-Number(x.canReach)||priority(x.station)-priority(y.station)||Math.abs(x.detour)-Math.abs(y.detour)||x.proximity-y.proximity);
}
export function applyChargeChange(t,index,mode,stop,nextKm){
 const n=clone(t), nextIndex=mode==='replace'?index+1:index;
 if(n.stops[nextIndex]&&Number.isFinite(nextKm))n.stops[nextIndex].km=nextKm;
 if(mode==='replace'){n.stops[index]=clone(stop);const h=n.stops[index+1];if(stop.nearLodging&&h?.type==='hotel'&&/^Solo alojamiento|^Alojamiento sin recarga/i.test(h.note||''))h.note=h.hotelCharge?'Carga en alojamiento activada; confirma la disponibilidad.':'Solo alojamiento, sin recarga. Verifica el punto público anterior '+stop.name+' y las distancias.';}
 else{
  if(mode==='near'&&n.stops[index]?.type==='hotel'){
   Object.assign(n.stops[index],{hotelCharge:false,target:0,chargeLimit:null,price:null,credit:null,note:'Solo alojamiento, sin recarga. Punto público previo: '+stop.name+'. Comprueba la distancia y disponibilidad.'});
  }
  n.stops.splice(index,0,clone(stop));
 }
 return n;
}
export function setHotelCharge(t,id,{enabled,target=100,power=11,price=null,skipPublic=false}={}){
 const n=clone(t);let i=n.stops.findIndex(s=>s.id===id&&s.type==='hotel');
 if(i<0)return n;
 const h=n.stops[i];
 if(enabled&&skipPublic&&i>0&&n.stops[i-1].type==='charge'&&n.stops[i-1].nearLodging){
  const prev=n.stops[i-1], from=n.stops[i-2]||{name:n.origin,location:n.originLocation}, a=pointCoords(from),b=pointCoords(prev),c=pointCoords(h);
  const direct=geoKm(a,c),old=geoKm(a,b);
  h.km=direct!==null&&old!==null?roundKm(Math.max(direct,prev.km+(direct-old)*ratio(prev.km,old))):roundKm(prev.km+h.km);
  h.avgSpeed=prev.avgSpeed??null;
  n.stops.splice(i-1,1);
 }
 Object.assign(h,{hotelCharge:!!enabled,target:enabled?clamp(target,0,100):0,operator:'Hotel',power:clamp(power,1,22),price:enabled?price:null,credit:null,chargeLimit:null,wait:0});
 // Do not leave an obsolete auto-generated note about public charging.
 if(/^(Solo alojamiento|Alojamiento sin recarga)/i.test(h.note||''))h.note=enabled?'Carga en alojamiento elegida. Confirma la toma, potencia, tarifa y acceso antes de viajar.':'Alojamiento sin recarga. Verifica los cargadores públicos y el margen.';
 return n;
}
export function removeStop(t,index){
 const n=clone(t);if(n.stops.length<=1||index<0||index>=n.stops.length)return n;
 if(n.stops[index+1])n.stops[index+1].km=roundKm(n.stops[index+1].km+n.stops[index].km);
 n.stops.splice(index,1);return n;
}
