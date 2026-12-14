"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type SiteLang = "en" | "es";

const STORAGE_KEY = "central_towing_lang";

interface LanguageContextValue {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

const EN_TO_ES: Record<string, string> = {
  "ABOUT": "SOBRE",
  "CENTRAL TOWING": "CENTRAL TOWING",
  "LOCAL SERVICE. PROFESSIONAL RESPONSE.": "SERVICIO LOCAL. RESPUESTA PROFESIONAL.",
  "Ribbon-cutting with our St. Cloud team and community leaders": "Corte de cinta con nuestro equipo de St. Cloud y líderes comunitarios",
  "Swap photos": "Cambiar fotos",
  "Since 2022": "Desde 2022",
  "Serving St. Cloud": "Sirviendo a St. Cloud",
  "Dispatch on duty": "Despacho activo",
  "Upfront pricing": "Precios claros",
  "When conditions allow": "Cuando las condiciones lo permiten",
  "View Full About Page": "Ver Página Completa de Nosotros",
  "OUR": "NUESTROS",
  "SERVICES": "SERVICIOS",
  "COMPLETE LIGHT & MEDIUM-DUTY TOWING ACROSS GREATER ST. CLOUD":
    "GRÚA LIGERA Y MEDIANA EN EL GRAN ST. CLOUD",
  "View Service Details": "Ver Detalles del Servicio",
  "24/7 Dispatch Ready": "Disponible 24/7",
  "Light-Duty Towing": "Grúa Ligera",
  "Medium-Duty Towing": "Grúa Mediana",
  "Accident Recovery & Winch-Outs": "Recuperación y Winch-Outs",
  "Jump-Starts & Tire Changes": "Paso de Corriente y Llantas",
  "Lockouts & Fuel Delivery": "Apertura de Autos y Gasolina",
  "Motorcycle Towing": "Grúa para Motocicletas",
  "WHY": "¿POR QUÉ",
  "CHOOSE US?": "ELEGIRNOS?",
  "Learn More": "Conocer Más",
  "Local Response": "Respuesta Local",
  "Right Equipment": "Equipo Correcto",
  "Clear Communication": "Comunicación Clara",
  "RECENT": "RECUPERACIONES",
  "RECOVERIES": "RECIENTES",
  "COMPLETED TOWS & FIELD WORK ACROSS ST. CLOUD & CENTRAL MN":
    "TRABAJOS COMPLETADOS EN ST. CLOUD Y MINNESOTA CENTRAL",
  "Field Dispatch Log": "Registro de Despacho",
  "CUSTOMER": "OPINIONES DE",
  "REVIEWS": "CLIENTES",
  "FREQUENTLY ASKED": "PREGUNTAS",
  "QUESTIONS": "FRECUENTES",
  "JOIN OUR": "ÚNETE A",
  "JOIN": "ÚNETE A",
  "OUR TEAM": "NUESTRO EQUIPO",
  "HIRING TOW TRUCK DRIVERS & OPERATORS IN ST. CLOUD, MN": "CONTRATAMOS OPERADORES DE GRÚA EN ST. CLOUD, MN",
  "Central Towing Service regularly hires dependable flatbed and recovery truck operators in the St. Cloud area. Positions feature on-the-job training, flexible day, night, and overnight shifts, and competitive full-time or contract packages for safety-minded drivers.":
    "Central Towing Service contrata regularmente operadores confiables de grúa y rescate en el área de St. Cloud. Ofrecemos capacitación en el trabajo, turnos flexibles de día, noche y madrugada, y paquetes competitivos.",
  "• Valid driver's license (CDL or commercial endorsements by truck class)": "• Licencia de conducir vigente (CDL o endosos comerciales según el camión)",
  "• Strong commitment to roadside safety & equipment care": "• Fuerte compromiso con la seguridad vial y el cuidado del equipo",
  "• Mechanical aptitude & calm customer service communication": "• Aptitud mecánica y comunicación tranquila con el cliente",
  "APPLY TODAY": "APLICA HOY",
  "TEAM": "NUESTRO EQUIPO",
  "GET A": "SOLICITA",
  "REQUEST A": "SOLICITA UNA",
  "QUOTE": "COTIZACIÓN",
  "Full Name": "Nombre Completo",
  "Phone Number": "Teléfono",
  "Pickup Location (St. Cloud / Hwy)": "Ubicación de Recogida (St. Cloud / Hwy)",
  "Drop-off Location / Repair Shop": "Destino / Taller Mecánico",
  "Vehicle Make / Model / Issue": "Marca / Modelo / Problema del Vehículo",
  "SUBMIT NOW": "ENVIAR AHORA",
  "CALL NOW": "LLAMAR AHORA",
  "Stranded right now? Call": "¿Varado ahora mismo? Llama al",
  "for fastest emergency dispatch.": "para despacho de emergencia inmediato.",
  "Send Request": "Enviar Solicitud",
  "Request a Tow": "Solicitar Grúa",
  "Request a tow": "Solicitar grúa",
  "Select Service": "Seleccionar Servicio",
  "Your name": "Tu nombre",
  "Phone number": "Teléfono",
  "Where are you?": "¿Dónde estás?",
  "Send request": "Enviar solicitud",
  "24/7 Live Dispatch": "Despacho en Vivo 24/7",
  "Cookie Settings": "Configuración de Cookies",
  "Accept All": "Aceptar Todo",
  "Reject All": "Rechazar Todo",
  "Customize": "Personalizar",
  "Save Preferences": "Guardar Preferencias",
  "Essential Cookies": "Cookies Esenciales",
  "Always On": "Siempre Activas",
  "Analytics & Performance": "Análisis y Rendimiento",
  "Privacy Policy": "Política de Privacidad",
  "Terms of Service": "Términos de Servicio",
  "Quick Links": "Enlaces Rápidos",
  "Contact & Hours": "Contacto y Horario",
  "Services": "Servicios",
  "Open 24/7/365 — Holidays Included": "Abierto 24/7/365 — Días Festivos Incluidos",
  "24/7/365 towing, roadside assistance, and recovery across St. Cloud, Sartell, Sauk Rapids, Waite Park, and St. Joseph.":
    "Servicio de grúa, asistencia vial y recuperación 24/7/365 en St. Cloud, Sartell, Sauk Rapids, Waite Park y St. Joseph.",
  "All rights reserved.": "Todos los derechos reservados.",
  "WHY CENTRAL TOWING — HELP YOU CAN COUNT ON.": "POR QUÉ CENTRAL TOWING — AYUDA EN LA QUE PUEDES CONFIAR.",
  "When you're stuck on the side of the road, you need more than a truck—you need fast local response, the right equipment, and honest communication.":
    "Cuando quedas varado al lado de la carretera, necesitas más que una grúa: necesitas respuesta local rápida, el equipo correcto y comunicación honesta.",
  "Focused on St. Cloud and nearby communities, helping us serve local drivers, businesses, and fleets efficiently.":
    "Enfocados en St. Cloud y comunidades cercanas para atender a conductores, negocios y flotillas con rapidez.",
  "Light-duty and medium-duty service allows dispatch to better match the towing equipment to the vehicle and situation.":
    "Servicio ligero y mediano para asignar exactamente la grúa y plataforma adecuada a su vehículo y situación.",
  "We ask the right questions up front so you know what service is being dispatched and what to expect next.":
    "Hacemos las preguntas correctas desde el inicio para que sepa qué servicio va en camino y qué esperar.",
  "Safe flatbed and wheel-lift towing for everyday sedans, SUVs, pickup trucks, all-wheel-drive vehicles, and lowered cars.":
    "Traslado seguro en plataforma y wheel-lift para sedanes, SUVs, pickups, vehículos AWD y autos bajos.",
  "Heavy-capable Class 4–6 recovery equipment rated for 10,000 to 26,000 lbs GVWR, including box trucks, commercial vans, and fleet vehicles.":
    "Equipo comercial Clase 4–6 de 10,000 a 26,000 lbs GVWR para camiones de caja, vans y flotillas.",
  "Prompt collision scene clearance and controlled winching for vehicles stuck in Minnesota snowbanks, mud, off-road ditches, or tight driveways.":
    "Despeje rápido de accidentes y rescate controlado con cable para autos atascados en nieve, zanjas o lodo.",
  "Fast roadside dead-battery jump-starts and safe on-site flat tire swaps so you can get moving again without waiting for a shop tow.":
    "Arranque rápido de batería muerta y cambio seguro de llanta ponchada en el lugar sin esperar grúa.",
  "Damage-free vehicle unlocking when keys are locked inside, plus emergency gasoline or diesel delivery straight to your roadside location.":
    "Apertura sin daños cuando deja las llaves adentro y entrega urgente de gasolina o diésel en carretera.",
  "Dedicated soft-strap tie-down systems and low-angle flatbed loading designed specifically to protect motorcycles during transport.":
    "Sujeción con correas suaves y plataforma de ángulo bajo diseñada para proteger su motocicleta.",
  "4.7★ EXPERIENCES ACROSS ST. CLOUD & CENTRAL MINNESOTA": "RESEÑAS 4.7★ EN ST. CLOUD Y MINNESOTA CENTRAL",
  "ANSWERS FROM CENTRALTOWING.NET — DISPATCH, VEHICLES & PRICING": "RESPUESTAS DE CENTRALTOWING.NET — DESPACHO, VEHÍCULOS Y PRECIOS",
  "TRANSPARENT UPFRONT PRICING — ZERO HIDDEN FEES": "PRECIOS CLAROS DESDE EL INICIO — SIN CARGOS OCULTOS",
  "Answer": "Respuesta",
  "Still have questions?": "¿Tienes más preguntas?",
  "Talk to dispatch": "Hablar con despacho",
  "How quickly can you reach me if I’m stranded?": "¿Qué tan rápido pueden llegar si estoy varado?",
  "How quickly can you reach me if I'm stranded?": "¿Qué tan rápido pueden llegar si estoy varado?",
  "Response time varies based on your location, current traffic, weather conditions, and active call volume. When you call (320) 309-3361, dispatch gives you an estimated arrival time tailored to your exact location.":
    "El tiempo de respuesta varía según su ubicación, tráfico actual, clima y volumen de llamadas. Al llamar al (320) 309-3361, despacho le dará una hora estimada exacta.",
  "How much does towing cost?": "¿Cuánto cuesta el servicio de grúa?",
  "Pricing depends on distance, vehicle type, and recovery conditions. Whenever conditions allow, Central Towing provides upfront pricing before service begins so there are no surprises.":
    "El precio depende de la distancia, tipo de vehículo y condiciones de rescate. Siempre que es posible, Central Towing ofrece precios claros antes de iniciar el servicio.",
  "Do you provide medium-duty towing?": "¿Ofrecen servicio de grúa mediana?",
  "Yes. In addition to everyday cars and SUVs, our fleet handles medium-duty commercial trucks, box trucks, and vans rated Class 4–6 (10,000 to 26,000 lbs GVWR).":
    "Sí. Además de autos y SUVs diarios, nuestra flotilla atiende camiones comerciales medianos, camiones de caja y vans Clase 4–6 (10,000 a 26,000 lbs GVWR).",
  "What information should I share when calling for a tow?": "¿Qué información debo dar al pedir una grúa?",
  "Share your exact location or nearest highway mile marker, vehicle year/make/model, whether the vehicle rolls or is in gear, and any clearance or weather hazards.":
    "Comparta su ubicación exacta o marcador de milla más cercano, año/marca/modelo del vehículo, si rueda o está bloqueado, y cualquier peligro en la vía.",
  "What hours and areas does Central Towing cover?": "¿Qué horarios y áreas cubre Central Towing?",
  "We operate 24/7/365—including nights, weekends, and holidays—across St. Cloud, Sartell, Sauk Rapids, Waite Park, St. Joseph, and surrounding Central Minnesota corridors.":
    "Operamos 24/7/365—incluyendo noches, fines de semana y días festivos—en St. Cloud, Sartell, Sauk Rapids, Waite Park, St. Joseph y Minnesota Central.",
  "Request a Quote": "Solicitar Cotización",
  "Request Upfront Quote": "Solicitar Cotización",
  "Back to Home": "Volver al Inicio",
  "Overview": "Resumen",
  "About": "Nosotros",
  "Central Towing": "Central Towing",
  "Service": "Service",
  "Our story": "Nuestra historia",
  "By the numbers": "En números",
  "Why choose us": "Por qué elegirnos",
  "Our equipment": "Nuestro equipo",
  "Our commitment": "Nuestro compromiso",
  "Get in touch": "Contáctanos",
  "Need Roadside Help or an Upfront Quote Right Now?": "¿Necesitas Asistencia Vial o una Cotización Ahora Mismo?",
  "Call our dispatch line directly for immediate assistance across Greater St. Cloud, or send trip details online for an upfront estimate.":
    "Llama directamente a nuestra línea de despacho para asistencia inmediata en el Gran St. Cloud, o envía los detalles en línea.",
  "Call (320) 309-3361": "Llamar al (320) 309-3361",
  "Local St. Cloud Dispatch": "Despacho Local en St. Cloud",
  "Google Rating": "Calificación en Google",
  "Public Customer Reviews": "Reseñas Públicas de Clientes",
  "Maximum Capacity": "Capacidad Máxima",
  "Class 4–6 Medium-Duty GVWR": "GVWR Mediano Clase 4–6",
  "Active Dispatch": "Despacho Activo",
  "365 Days / Nights & Holidays": "365 Días / Noches y Festivos",
  "Help You Can Count On.": "Ayuda en la que Puedes Confiar.",
  "The goal is simple: make a stressful roadside situation easier with clear communication and professional service.":
    "El objetivo es simple: facilitar una situación difícil en carretera con comunicación clara y servicio profesional.",
  "Matched Gear for Passenger Vehicles & Commercial Fleets":
    "Equipo Adecuado para Autos y Flotillas Comerciales",
  "Maintaining versatile carrier, wheel-lift, and recovery equipment allows dispatch to handle everyday passenger cars alongside Class 4–6 commercial vehicles up to 26,000 lbs GVWR.":
    "Contar con plataformas, wheel-lift y equipo de rescate versátil nos permite atender autos diarios y vehículos comerciales Clase 4–6 de hasta 26,000 lbs GVWR.",
  "Light-Duty Flatbed Carriers": "Plataformas Ligeras",
  "Sedans • SUVs • AWD • Motorcycles": "Sedanes • SUVs • AWD • Motocicletas",
  "Low-angle rollbacks and soft-strap tie-downs designed for damage-free loading of passenger vehicles, AWD drivetrains, lowered cars, and motorcycles.":
    "Plataformas de ángulo bajo y correas suaves diseñadas para cargar sin daños autos, vehículos AWD, autos bajos y motocicletas.",
  "Medium-Duty Recovery Units": "Unidades de Rescate Medianas",
  "Winch-Out & Collision Recovery": "Winch-Out y Recuperación",
  "Commercial Wheel-Lift & Roadside": "Wheel-Lift Comercial y Asistencia",
  "Jump-Starts • Tires • Lockouts • Fuel": "Batería • Llantas • Apertura • Gasolina",
  "Tight-clearance wheel-lift capability and mobile roadside gear for dead batteries, flat tires, locked doors, and emergency fuel delivery.":
    "Capacidad wheel-lift en espacios reducidos y equipo móvil para baterías muertas, llantas ponchadas, llaves dentro y gasolina.",
  "Clear expectations before dispatch. Respectful care for every vehicle.":
    "Expectativas claras antes del despacho. Cuidado respetuoso para cada vehículo.",
  "Commitment": "Compromiso",
  "Upfront Pricing Policy": "Política de Precios Claros",
  "Transparent phone quotes provided before dispatch whenever conditions allow, with clear pricing factors.":
    "Cotizaciones telefónicas transparentes antes del despacho cuando las condiciones lo permiten.",
  "Drivetrain-Safe Handling": "Manejo Seguro de Transmisión",
  "Matched flatbed and wheel-lift securing techniques from hookup through repair-shop drop-off.":
    "Técnicas de sujeción con plataforma y wheel-lift desde el enganche hasta el taller.",
  "24/7 Local Availability": "Disponibilidad Local 24/7",
  "Direct local dispatch in St. Cloud, Sartell, Sauk Rapids, Waite Park, and St. Joseph day or night.":
    "Despacho local directo en St. Cloud, Sartell, Sauk Rapids, Waite Park y St. Joseph día y noche.",
  "24/7 St. Cloud Dispatch": "Despacho 24/7 en St. Cloud",
  "LIGHT-DUTY TOWING • ST. CLOUD & CENTRAL MN": "GRÚA LIGERA • ST. CLOUD Y MINNESOTA CENTRAL",
  "Safe, Dependable Light-Duty Towing Across St. Cloud.":
    "Grúa Ligera Segura y Confiable en Todo St. Cloud.",
  "24/7 flatbed and wheel-lift transport for sedans, SUVs, pickup trucks, all-wheel-drive vehicles, and low-clearance cars when a breakdown catches you off guard.":
    "Transporte 24/7 en plataforma y wheel-lift para sedanes, SUVs, pickups, vehículos AWD y autos bajos cuando una falla te toma por sorpresa.",
  "Careful Local Transport for Everyday Passenger Vehicles":
    "Transporte Local Cuidadoso para Vehículos de Pasajeros",
  "Whether your car refuses to start in a driveway, stalls on Highway 10, or needs a safe ride from a neighborhood street to your trusted St. Cloud repair shop, Central Towing Service treats every passenger vehicle with patient, methodical care.":
    "Ya sea que tu auto no encienda en casa, se detenga en la Autopista 10 o necesite ir a tu taller en St. Cloud, Central Towing Service cuida cada vehículo con atención metódica.",
  "Operating 24/7/365 since 2022, our dispatchers confirm your vehicle drivetrain and clearance up front so we assign a low-angle flatbed carrier or clean wheel-lift unit—along with clear phone pricing whenever conditions allow.":
    "Operando 24/7/365 desde 2022, nuestros despachadores confirman la tracción y altura de tu vehículo para enviar la plataforma o wheel-lift ideal, con precios claros por teléfono.",
  "Flatbed transport keeps all four wheels cleanly off the pavement for AWD, 4WD, electric, and lowered passenger vehicles.":
    "El transporte en plataforma mantiene las cuatro ruedas fuera del pavimento para vehículos AWD, 4WD, eléctricos y bajos.",
  "Passenger Towing Situations We Handle Every Day":
    "Situaciones de Remolque que Atendemos Cada Día",
  "From local shop transfers to unexpected late-night stalls across I-94, Highway 15, and County Road 75.":
    "Desde traslados a talleres locales hasta fallas nocturnas en la I-94, Autopista 15 y County Road 75.",
  "Sedans, Coupes & Compacts": "Sedanes, Coupés y Compactos",
  "AWD & 4WD Drivetrains": "Tracción AWD y 4WD",
  "SUVs, Crossovers & Minivans": "SUVs, Crossovers y Minivans",
  "Low-Clearance Vehicles": "Vehículos de Baja Altura",
  "Scheduled Repair Shop Transfers": "Traslados Programados a Taller",
  "Non-Starting Garage & Lot Pulls": "Extracción de Garajes y Estacionamientos",
  "PRIMARY CAPACITY": "CAPACIDAD PRINCIPAL",
  "Flatbed & Wheel-Lift Ready": "Listo con Plataforma y Wheel-Lift",
  "Prompt mechanical breakdown towing to local dealerships, independent garages, or home driveways without curb or bumper scuffs.":
    "Remolque rápido por falla mecánica a concesionarios, talleres independientes o tu hogar sin rayar defensas ni rines.",
  "Light-Duty Carriers & Dispatch Workflow": "Plataformas Ligeras y Proceso de Despacho",
  "Matched truck geometry and soft nylon wheel tie-downs protect alignment, suspension, and undercarriage covers across Central Minnesota.":
    "Geometría adecuada y correas suaves de nylon protegen la alineación, suspensión y parte inferior en Minnesota Central.",
  "Securement Method": "Método de Sujeción",
  "Four-Point Over-The-Tire Straps": "Correas de Cuatro Puntos Sobre Llantas",
  "Over-the-tire strap systems that prevent frame damage": "Sistemas de correas sobre llantas que evitan daños al chasis",
  "Step 01": "Paso 01",
  "Call 24/7 Dispatch": "Llama a Despacho 24/7",
  "Call with your exact location or landmark, vehicle type, and situation so our dispatcher has clear context right away.":
    "Llama con tu ubicación exacta o punto de referencia, tipo de vehículo y situación para que despacho actúe de inmediato.",
  "Step 02": "Paso 02",
  "Matched Truck & Upfront Quote": "Grúa Adecuada y Cotización Clara",
  "Dispatch checks drivetrain (FWD/RWD/AWD) and clearance to send the right rollback or wheel-lift truck. Whenever conditions allow, dispatch shares an upfront quote and realistic ETA before rolling out.":
    "Despacho verifica la tracción (FWD/RWD/AWD) y altura para enviar la grúa correcta, compartiendo precio claro y tiempo estimado antes de salir.",
  "Step 03": "Paso 03",
  "Careful On-Site Handling": "Manejo Cuidadoso en el Sitio",
  "Our operator arrives with roadside safety lighting, secures the vehicle or performs the roadside fix cleanly, and avoids unnecessary drivetrain stress.":
    "Nuestro operador llega con iluminación de seguridad, asegura el vehículo o realiza la asistencia vial cuidando la transmisión.",
  "Step 04": "Paso 04",
  "Verified Drop-Off or Release": "Entrega Verificada",
  "Your vehicle is delivered safely to your repair shop, dealership, or home—or cleared safely back onto the road after roadside service.":
    "Tu vehículo se entrega seguro en tu taller, concesionario u hogar—o vuelve a circular tras el servicio vial.",
  "Built for St. Cloud Drivers & Fleets": "Diseñado para Conductores y Flotillas de St. Cloud",
  "Dispatch open": "Despacho abierto",
  "24/7 Live St. Cloud Dispatch": "Despacho en Vivo 24/7 en St. Cloud",
  "Real local dispatchers answer day and night, including weekends and Minnesota holidays, so help is moving fast.":
    "Despachadores locales reales responden día y noche, fines de semana y festivos, para enviar ayuda rápido.",
  "Right Truck for Every Vehicle": "La Grúa Correcta para Cada Vehículo",
  "From AWD crossovers and lowered sedans to Class 4–6 box trucks and motorcycles, we match the rig to your situation.":
    "Desde crossovers AWD y sedanes bajos hasta camiones Clase 4–6 y motocicletas, asignamos el equipo exacto.",
  "Upfront, Transparent Pricing": "Precios Claros y Transparentes",
  "Clear expectations before dispatch rolls, with zero surprise fees and direct communication from pickup to drop-off.":
    "Expectativas claras antes de salir, sin cargos sorpresa y comunicación directa desde la recogida hasta la entrega.",
  "Clear expectations": "Expectativas claras",
  "Dispatch rolls": "Despacho en camino",
  "Pickup": "Recogida",
  "Drop-off": "Entrega",
  "Quick answers": "Respuestas rápidas",
  "Pick a question to see the answer.": "Elige una pregunta para ver la respuesta.",
  "Still have a question?": "¿Tienes alguna otra pregunta?",
  "Should my all-wheel-drive SUV or car go on a flatbed?":
    "¿Mi SUV o auto con tracción total (AWD) debe ir en plataforma?",
  "Yes. Flatbed transport keeps all four wheels off the pavement, which is the safest method for AWD, 4WD, and electric vehicles.":
    "Sí. El transporte en plataforma mantiene las cuatro ruedas fuera del pavimento, siendo el método más seguro para vehículos AWD, 4WD y eléctricos.",
  "Can you tow directly to any repair shop I choose?":
    "¿Pueden remolcar directamente al taller mecánico que yo elija?",
  "Yes. We deliver to dealerships, independent repair shops, tire centers, or your home driveway across St. Cloud and Central Minnesota.":
    "Sí. Entregamos en concesionarios, talleres independientes, llanteras o tu domicilio en St. Cloud y Minnesota Central.",
  "How much does a light-duty tow cost in St. Cloud?":
    "¿Cuánto cuesta una grúa ligera en St. Cloud?",
  "Pricing depends on distance and vehicle conditions. Call (320) 309-3361 for upfront pricing before dispatch rolls.":
    "El precio depende de la distancia y condiciones del vehículo. Llama al (320) 309-3361 para una cotización clara antes de salir.",
  "What information helps dispatch get a truck out faster?":
    "¿Qué información ayuda a despacho a enviar una grúa más rápido?",
  "Share your nearest intersection, road, or highway milepost, your vehicle year/make/model, whether the car rolls or shifts into neutral, and your destination.":
    "Comparte la intersección, calle o milla de autopista más cercana, año/marca/modelo de tu vehículo, si rueda o entra en neutral, y tu destino.",
  "ROADSIDE BATTERY & TIRE ASSISTANCE • ST. CLOUD, MN": "ASISTENCIA DE BATERÍA Y LLANTAS • ST. CLOUD, MN",
  "Fast Jump-Starts & On-Site Tire Changes Without a Tow.":
    "Paso de Corriente Rápido y Cambio de Llanta sin Grúa.",
  "Sub-zero morning dead batteries and roadside blowouts resolved right where you are parked—getting you rolling again safely without waiting for a repair shop tow.":
    "Baterías muertas en mañanas heladas y llantas ponchadas resueltas donde estás estacionado—para que sigas tu camino seguro sin esperar grúa.",
  "Quick Roadside Power & Tire Help Right Where You Parked":
    "Ayuda Rápida de Batería y Llanta Donde Estás Estacionado",
  "Minnesota cold snaps drain weak batteries overnight, and highway potholes can flatten a tire at the worst possible moment. Often your vehicle does not need a full tow—it simply needs reliable jump-start power or a safe spare tire install.":
    "El frío de Minnesota descarga baterías débiles durante la noche y los baches pueden ponchar una llanta en el peor momento. Muchas veces solo necesitas paso de corriente o instalar tu llanta de repuesto.",
  "Central Towing dispatches roadside assistance 24 hours a day across St. Cloud and neighboring towns. If a lug bolt is seized or a vehicle lacks a usable spare tire, having towing capability in our own fleet means we can transition smoothly to a safe transport option right away.":
    "Central Towing envía asistencia vial las 24 horas en St. Cloud y alrededores. Si un birlo está trabado o falta llanta de repuesto, nuestra propia flotilla puede trasladar tu auto de inmediato.",
  "Commercial-grade battery packs for freezing mornings and highway-safe jacking equipment for curb or shoulder tire swaps.":
    "Equipos de batería de grado comercial para mañanas heladas y gatos seguros para cambio de llantas en carretera.",
  "Battery & Flat Tire Calls We Handle On-Site":
    "Servicios de Batería y Llantas que Atendemos en el Sitio",
  "Fast roadside troubleshooting aimed cleanly at saving you time and getting your vehicle moving safely.":
    "Solución rápida en carretera enfocada en ahorrarte tiempo y poner tu vehículo en marcha de forma segura.",
  "Sub-Zero Dead Battery Boosts": "Arranque de Batería en Frío Extremo",
  "Left-On Lights or Weak Alternators": "Luces Encendidas o Alternador Débil",
  "On-Site Spare Tire Installation": "Instalación de Llanta de Repuesto",
  "Slow Leaks & Curb Pinches": "Fugas Lentas y Golpes en Banqueta",
  "Safe swap onto your vehicle's trunk or under-body spare so you can drive directly to a local tire shop.":
    "Cambio seguro a tu llanta de repuesto para que puedas conducir directo a una llantera local.",
  "On-Site Spare Swap": "Cambio en el Sitio",
  "Light Commercial Van Power": "Corriente para Vans Comerciales",
  "Missing Spare Backup Towing": "Grúa de Respaldo sin Repuesto",
  "Roadside Gear & Safe Service Process": "Equipo Vial y Proceso Seguro",
  "Surge-protected boosting equipment and wide-base floor jacks keep modern vehicle electronics and pinch welds safe.":
    "Equipos con protección contra picos y gatos de base ancha protegen la electrónica y el chasis moderno.",
  "Jump Equipment": "Equipo de Arranque",
  "High-Amperage Commercial Packs": "Bancos Comerciales de Alto Amperaje",
  "Heavy-duty high-amperage jump boxes & reverse-polarity protection":
    "Arrancadores de alto amperaje con protección contra polaridad invertida",
  "Tire Tools": "Herramientas de Llanta",
  "Safety Lighting": "Iluminación de Seguridad",
  "Escalation Option": "Opción de Respaldo",
  "Tell dispatch whether you have a good spare tire in the car or a wheel-lock key so the technician arrives prepared. Whenever conditions allow, dispatch shares an upfront quote and realistic ETA before rolling out.":
    "Indica a despacho si tienes llanta de repuesto en buen estado o llave de birlo de seguridad para llegar preparados, con precio claro y tiempo estimado.",
  "Can you change a flat tire if I don't have a spare tire in the vehicle?":
    "¿Pueden cambiar una llanta si no tengo llanta de repuesto?",
  "Many newer cars ship only with a compressor kit instead of a spare. If the sidewall is torn or you have no spare, let dispatch know so we can tow your car safely to a tire shop.":
    "Muchos autos nuevos solo traen kit compresor. Si la llanta está dañada o no hay repuesto, avisa a despacho para trasladar tu auto seguro a una llantera.",
  "Is it safe to jump-start newer vehicles with start-stop systems or electronics?":
    "¿Es seguro pasar corriente a autos modernos con start-stop o electrónica?",
  "Do I need my wheel-lock key ready for a tire change?":
    "¿Necesito tener lista la llave de birlo de seguridad?",
  "Do you jump-start vehicles inside parking ramps or tight driveways?":
    "¿Pasan corriente dentro de estacionamientos o entradas estrechas?",
  "Call our St. Cloud dispatch line 24/7 or request an upfront estimate online.":
    "Llama a nuestra línea de despacho en St. Cloud 24/7 o solicita una cotización en línea.",
  "DAMAGE-FREE UNLOCKING & EMERGENCY FUEL • ST. CLOUD, MN":
    "APERTURA SIN DAÑOS Y GASOLINA DE EMERGENCIA • ST. CLOUD, MN",
  "Damage-Free Door Unlocking & Emergency Roadside Fuel.":
    "Apertura de Puertas Sin Daños y Gasolina de Emergencia en Carretera.",
  "Locked keys inside the cab or ran dry miles from the nearest exit? Central Towing unlocks your vehicle cleanly or brings gasoline or diesel directly to you.":
    "¿Dejaste las llaves adentro o te quedaste sin combustible lejos de la salida? Central Towing abre tu vehículo sin daños o te lleva gasolina o diésel directo a tu ubicación.",
  "Fast, Non-Destructive Access & Fuel Delivery Day or Night":
    "Acceso Rápido Sin Daños y Entrega de Combustible Día y Noche",
  "Locking keys on the driver's seat at a gas station or realizing the fuel gauge hit empty along I-94 happens to even the most careful drivers. Coat-hangers and improvised wedges quickly bend door frames and ruin weather-seals.":
    "Dejar las llaves en el asiento en una gasolinera o quedarse sin combustible en la I-94 le pasa hasta al conductor más cuidadoso. Los ganchos improvisados doblan los marcos y dañan los sellos.",
  "Our roadside technicians use dedicated non-marring air cushions and protective reach tools to unlock vehicle doors carefully—and deliver clean emergency fuel straight to your roadside stop across Greater St. Cloud.":
    "Nuestros técnicos usan bolsas de aire suaves y herramientas recubiertas para abrir puertas con cuidado—y llevan combustible limpio de emergencia directo a tu parada en todo St. Cloud.",
  "Non-marring paint and seal protection during lockouts, plus prompt unleaded gasoline or diesel delivery.":
    "Protección de pintura y sellos sin rayones en aperturas, además de entrega rápida de gasolina regular o diésel.",
  "Lockout & Fuel Situations Covered 24/7":
    "Situaciones de Apertura y Combustible Cubiertas 24/7",
  "Respectful roadside assistance that respects your vehicle's paint finish, window tint, and door seals.":
    "Asistencia vial cuidadosa que respeta la pintura, el polarizado y los sellos de las puertas de tu vehículo.",
  "Keys Locked Inside Cars & SUVs": "Llaves Adentro en Autos y SUVs",
  "DAMAGE-FREE ENTRY": "APERTURA SIN DAÑOS",
  "Careful door access for modern passenger sedans, crossovers, and minivans without scratching window frames.":
    "Acceso cuidadoso para sedanes, crossovers y minivans modernas sin rayar los marcos de las ventanas.",
  "Non-Marring Wedges": "Cuñas Sin Rayones",
  "Work Trucks & Commercial Vans": "Camionetas de Trabajo y Vans Comerciales",
  "Empty Tank Gasoline Delivery": "Entrega de Gasolina por Tanque Vacío",
  "Highway Diesel Fuel Delivery": "Entrega de Diésel en Autopista",
  "Emergency diesel delivery to help heavy-duty pickups and commercial trucks avoid long walks along highway shoulders.":
    "Entrega de diésel de emergencia para que camionetas pesadas y camiones comerciales eviten caminar por la autopista.",
  "Highway Assistance": "Asistencia en Autopista",
  "Cold-Weather Auto-Lock Glitches": "Fallas de Seguro Automático en Frío",
  "Shopping Centers & Workplace Lots": "Centros Comerciales y Estacionamientos",
  "Safe Entry & Fuel Handling Standards": "Estándares de Apertura Segura y Manejo de Combustible",
  "Purpose-built automotive entry kits and DOT-compliant fuel containers protect both your vehicle and safety.":
    "Kits automotrices especializados y contenedores certificados DOT protegen tu vehículo y tu seguridad.",
  "Unlock Kits": "Kits de Apertura",
  "Non-Marring Entry Tools": "Herramientas de Apertura Sin Daños",
  "Non-marring polymer wedges, soft air cushions & coated reach tools":
    "Cuñas de polímero sin rayones, bolsas de aire suaves y varillas recubiertas",
  "Fuel Containers": "Contenedores de Combustible",
  "Verification": "Verificación",
  "24/7 Reach": "Cobertura 24/7",
  "Will unlocking my car door damage the weatherstripping or paint?":
    "¿Abrir la puerta de mi auto dañará los sellos o la pintura?",
  "No. Our technicians use soft inflatable air bladders and coated non-marring reach tools placed gently to protect window trim, door paint, and weather-seals.":
    "No. Nuestros técnicos usan bolsas inflables suaves y herramientas recubiertas para proteger molduras, pintura y sellos de la puerta.",
  "How much fuel do you bring on a fuel delivery call?":
    "¿Cuánto combustible llevan en una entrega de emergencia?",
  "What if my key fob battery died rather than getting locked inside?":
    "¿Qué pasa si se agotó la batería de mi control en lugar de quedar adentro?",
  "Do I need ID or proof of ownership for a lockout?":
    "¿Necesito identificación o comprobante de propiedad para una apertura?",
  "COLLISION SCENE CLEARANCE & WINCHING • ST. CLOUD, MN":
    "DESPEJE DE ACCIDENTES Y WINCH • ST. CLOUD, MN",
  "Controlled Accident Recovery & Minnesota Winch-Outs.":
    "Recuperación Controlada de Accidentes y Winch-Outs en Minnesota.",
  "Prompt, safety-focused scene recovery and careful winching for collisions, snowbanks, icy shoulders, and rural ditch slide-offs day or night.":
    "Recuperación rápida y segura de escenas y winch cuidadoso para choques, bancos de nieve, acotamientos con hielo y salidas de camino día y noche.",
  "Calm Recovery Support When Minnesota Roads Turn Unforgiving":
    "Apoyo de Recuperación Tranquilo Cuando los Caminos de Minnesota Se Ponen Difíciles",
  "Winter ice, soft rural shoulders, mud, and highway fender-benders can leave your vehicle wedged safely off the roadway in seconds. Yanking carelessly with chains or strap hooks can twist control arms and body panels quickly.":
    "El hielo invernal, los acotamientos blandos, el lodo y los choques en autopista pueden dejar tu vehículo atascado en segundos. Jalar sin cuidado con cadenas puede torcer brazos de control y carrocería.",
  "Central Towing approaches every winch-out and collision recovery deliberately—anchoring the carrier securely, matching pulling angles to safe recovery points, and getting your vehicle back onto firm pavement or loaded safely onto a flatbed deck.":
    "Central Towing realiza cada extracción y recuperación con precisión—anclando la grúa de forma segura, alineando el ángulo de tracción y devolviendo tu vehículo al pavimento o a la plataforma.",
  "Equipped for sub-zero St. Cloud snowbanks, county-road mud, highway slide-offs, and post-collision shop delivery.":
    "Equipados para bancos de nieve bajo cero en St. Cloud, lodo en caminos rurales, salidas de autopista y traslado al taller tras un choque.",
  "Recovery & Winching Scenarios We Resolve Safely":
    "Escenarios de Recuperación y Winch que Resolvemos con Seguridad",
  "Measured pulling force and roadside warning visibility protecting drivers, passing traffic, and your vehicle.":
    "Fuerza de tracción medida y señalización vial que protegen a los conductores, al tráfico y a tu vehículo.",
  "Winter Snowbank & Ice Slide-Offs": "Bancos de Nieve y Salidas por Hielo",
  "WINTER RECOVERY": "RECUPERACIÓN INVERNAL",
  "Controlled extraction from packed plow berms and slippery highway shoulders along I-94, Highway 10, and local county roads.":
    "Extracción controlada de bancos de nieve compactada y acotamientos resbalosos en la I-94, Highway 10 y caminos locales.",
  "Controlled Pulls": "Tracción Controlada",
  "Post-Collision Scene Towing": "Grúa Tras Accidente",
  "Mud & Soft-Shoulder Winching": "Winch en Lodo y Acotamiento Blando",
  "Locked-Wheel & Disabled Axles": "Ruedas Bloqueadas y Ejes Dañados",
  "Ditch & Embankment Extractions": "Extracciones de Zanjas y Taludes",
  "Parking Garage & Barrier Incidents": "Incidentes en Estacionamientos y Barreras",
  "Winching Gear & Controlled Recovery Steps": "Equipo de Winch y Pasos de Recuperación Controlada",
  "Safety cones, strobe warning bars, recovery skates, and calibrated hydraulic winches work together on scene.":
    "Conos de seguridad, torretas estroboscópicas, patines de recuperación y winches hidráulicos calibrados trabajan juntos en la escena.",
  "Winching Systems": "Sistemas de Winch",
  "Disabled Wheel Care": "Cuidado de Ruedas Dañadas",
  "Scene Safety": "Seguridad en Escena",
  "Insurance Alignment": "Respaldo para Seguros",
  "Itemized Scene Receipts": "Recibos Detallados de Escena",
  "Itemized receipts and coordination compatible with major auto insurers":
    "Recibos detallados y coordinación compatible con las principales aseguradoras",
  "Dispatch asks how far off the road your vehicle sits and whether tires still roll so the truck brings proper rigging. Whenever conditions allow, dispatch shares an upfront quote and realistic ETA before rolling out.":
    "Despacho pregunta qué tan lejos del camino está tu vehículo y si las llantas aún ruedan para llevar el equipo adecuado, compartiendo cotización clara y tiempo estimado.",
  "Will winching my car out of a snowbank scratch or damage the bumper?":
    "¿Sacar mi auto de un banco de nieve con winch rayará o dañará la defensa?",
  "Our operators inspect underneath for factory tow eyes or reinforced crossmember attachment points and route cables with soft nylon bridles to avoid crushing plastic fascias.":
    "Nuestros operadores revisan debajo para usar puntos de remolque de fábrica o refuerzos estructurales y colocan eslingas de nailon suave para no dañar las defensas plásticas.",
  "If the car still drives fine after the winch-out, do I need a full tow?":
    "Si el auto aún se maneja bien después de sacarlo, ¿necesito una grúa completa?",
  "Can you tow my car to an auto body shop after an accident?":
    "¿Pueden llevar mi auto a un taller de carrocería después de un choque?",
  "What should I tell dispatch before you arrive for a winch-out?":
    "¿Qué debo decirle a despacho antes de que lleguen para un winch-out?",
  "CLASS 4–6 COMMERCIAL TOWING • UP TO 26,000 LBS GVWR":
    "GRÚA COMERCIAL CLASE 4–6 • HASTA 26,000 LBS GVWR",
  "Commercial Medium-Duty Towing Built for Heavy Workloads.":
    "Grúa Comercial Mediana Diseñada para Cargas Pesadas.",
  "Class 4 through Class 6 recovery equipment rated for 10,000 to 26,000 lbs GVWR—keeping St. Cloud box trucks, loaded pickups, work vans, and RVs moving safely.":
    "Equipo de recuperación Clase 4 a Clase 6 para 10,000 a 26,000 lbs GVWR—manteniendo en movimiento seguro camiones caja, pickups cargadas, vans de trabajo y RVs en St. Cloud.",
  "Higher-Capacity Equipment When Everyday Trucks Fall Short":
    "Equipo de Mayor Capacidad Cuando las Grúas Comunes No Bastan",
  "Larger commercial vehicles and loaded utility rigs exceed light-duty carrier limits quickly. Central Towing Service operates medium-duty Class 4–6 recovery equipment rated clearly from 10,000 to 26,000 pounds Gross Vehicle Weight Rating (GVWR).":
    "Los vehículos comerciales grandes y unidades utilitarias cargadas superan rápido los límites de una grúa ligera. Central Towing Service opera equipo mediano Clase 4–6 para 10,000 a 26,000 libras de peso bruto vehicular (GVWR).",
  "When a box truck breaks down mid-route on I-94 or a service van loses driveability outside Waite Park, our dispatch team confirms gross weight class, wheelbase, and axle load up front so the right underlift rig arrives ready to work.":
    "Cuando un camión caja se descompone en la I-94 o una van de servicio falla en Waite Park, despacho confirma peso, distancia entre ejes y carga por eje para enviar la grúa adecuada.",
  "Class 4–6 commercial capability covering 10,000 to 26,000 lbs GVWR for local businesses, contractors, and fleet managers.":
    "Capacidad comercial Clase 4–6 de 10,000 a 26,000 lbs GVWR para negocios locales, contratistas y flotillas.",
  "Medium-Duty Vehicles & Fleet Units We Transport":
    "Vehículos Medianos y Unidades de Flotilla que Transportamos",
  "Reliable underlift and heavy-boom towing across Greater St. Cloud commercial corridors, industrial parks, and regional highways.":
    "Grúa con underlift y pluma pesada confiable en corredores comerciales, parques industriales y autopistas de St. Cloud.",
  "Box Trucks & Straight Trucks": "Camiones Caja y Camiones Rígidos",
  "CLASS 4–6 FLEET": "FLOTILLA CLASE 4–6",
  "Safe axle-fork and frame lifting for Class 4–6 route box trucks between distribution docks and commercial repair bays.":
    "Elevación segura por eje y chasis para camiones caja Clase 4–6 entre muelles de distribución y talleres comerciales.",
  "Axle & Frame Lifting": "Elevación por Eje y Chasis",
  "High-Roof Delivery & Sprinter Vans": "Vans de Reparto y Sprinter Altas",
  "Heavy-Duty Loaded Pickups": "Pickups Pesadas Cargadas",
  "Mid-Size RVs & Motorhomes": "RVs Medianos y Casas Rodantes",
  "Small Buses & Shuttles": "Autobuses Pequeños y Shuttles",
  "Commercial Yard-to-Shop Moves": "Traslados Comerciales de Patio a Taller",
  "Class 4–6 Weight Handling & Dispatch Protocol":
    "Manejo de Peso Clase 4–6 y Protocolo de Despacho",
  "Every commercial call starts by matching underlift ratings, frame forks, and driveshaft disconnection needs clearly.":
    "Cada servicio comercial comienza verificando capacidad de underlift, horquillas de chasis y desconexión de flecha.",
  "GVWR Range": "Rango GVWR",
  "Lifting Interface": "Interfaz de Elevación",
  "Driveline Protection": "Protección de Transmisión",
  "Highway Corridors": "Corredores de Autopista",
  "Regional Corridor Coverage": "Cobertura Regional en Autopistas",
  "I-94, Highway 10, Highway 15 & Highway 23 across Central Minnesota":
    "I-94, Highway 10, Highway 15 y Highway 23 en todo Minnesota Central",
  "Dispatch verifies GVWR class, loaded vs. empty status, and height/overhang so medium-duty Class 4–6 gear is assigned cleanly. Whenever conditions allow, dispatch shares an upfront quote and realistic ETA before rolling out.":
    "Despacho verifica clase GVWR, carga y altura para asignar equipo Clase 4–6 adecuado, compartiendo cotización clara y tiempo estimado antes de salir.",
  "What vehicles count as medium-duty towing?":
    "¿Qué vehículos califican como grúa mediana?",
  "Central Towing handles Class 4 through Class 6 commercial and larger vehicles rated from 10,000 to 26,000 lbs GVWR—such as box trucks, cargo vans, heavy service pickups, RVs, and small buses.":
    "Central Towing atiende vehículos comerciales y grandes Clase 4 a Clase 6 de 10,000 a 26,000 lbs GVWR—como camiones caja, vans de carga, pickups de servicio pesado, RVs y autobuses pequeños.",
  "Does the truck need to be unloaded before towing?":
    "¿Es necesario descargar el camión antes de remolcarlo?",
  "How does medium-duty pricing work?":
    "¿Cómo funciona el precio de la grúa mediana?",
  "Do you handle commercial fleet breakdowns outside normal hours?":
    "¿Atienden fallas de flotillas comerciales fuera de horario normal?",
  "Dispatched 24/7 from 1136 Kuhn Dr, St. Cloud, MN 56301":
    "Despacho 24/7 desde 1136 Kuhn Dr, St. Cloud, MN 56301",
  "Axle & Driveshaft Prep": "Preparación de Eje y Flecha",
  "Careful axle inspection & driveshaft preparation prior to rear-wheel tow":
    "Inspección cuidadosa del eje y preparación de flecha antes de remolque trasero",
  "Contact Us": "Contáctanos",
  "SEND AN ENQUIRY": "ENVÍA UNA CONSULTA",
  "Request Service Details or Upfront Pricing":
    "Solicita Detalles del Servicio o Cotización Clara",
  "Your full name": "Tu nombre completo",
  "Email Address *": "Correo Electrónico *",
  "Service Required *": "Servicio Requerido *",
  "Select a service...": "Selecciona un servicio...",
  "Vehicle Type (Optional)": "Tipo de Vehículo (Opcional)",
  "e.g., AWD SUV, Pickup, Box Truck": "ej., SUV AWD, Pickup, Camión Caja",
  "Pickup Location *": "Ubicación de Recogida *",
  "Use Current Location": "Usar Ubicación Actual",
  "Street, highway, exit, or city": "Calle, autopista, salida o ciudad",
  "Additional Message (Optional)": "Mensaje Adicional (Opcional)",
  "Share destination detail, vehicle condition (e.g., flat tire, no-start), or scheduling questions...":
    "Comparte destino, estado del vehículo (ej., llanta ponchada, no enciende) o dudas de horario...",
  "Submit Enquiry": "Enviar Consulta",
  "Fields marked * are required.": "Los campos marcados con * son obligatorios.",
  "24/7 Dispatch": "Despacho 24/7",
  "Call ahead before visiting—dispatch operates 24/7 by phone.":
    "Llama antes de visitar—el despacho opera 24/7 por teléfono.",
  "Get directions": "Cómo llegar",
  "Common Questions": "Preguntas Frecuentes",
  "Search questions": "Buscar preguntas",
  "6 questions": "6 preguntas",
  "Is Central Towing available 24/7?": "¿Central Towing está disponible 24/7?",
  "Yes. Central Towing Service dispatches 24/7/365, including nights, weekends, and holidays.":
    "Sí. Central Towing Service atiende 24/7/365, incluyendo noches, fines de semana y días festivos.",
  "Which areas do you serve?": "¿Qué áreas cubren?",
  "What types of vehicles can you tow?": "¿Qué tipos de vehículos pueden remolcar?",
  "How do I request emergency towing?": "¿Cómo solicito una grúa de emergencia?",
  "Do you provide roadside assistance?": "¿Ofrecen asistencia vial?",
  "What information should I provide when requesting a tow?":
    "¿Qué información debo dar al solicitar una grúa?",
  "Vehicle Trouble? Let's Get You Moving.": "¿Problemas con tu Vehículo? Te Ayudamos a Seguir.",
  "Contact Central Towing for professional towing and roadside assistance.":
    "Contacta a Central Towing para servicio profesional de grúa y asistencia vial.",
  "Or send an enquiry": "O envía una consulta",
  "Fast, reliable towing and roadside help across Central Minnesota.":
    "Grúa rápida y confiable y asistencia vial en todo Minnesota Central.",
  "Dispatch is live, 24 hours a day": "Despacho en vivo, las 24 horas del día",
  "Stuck right now?": "¿Varado ahora mismo?",
  "Call and tell us what happened. We’ll send the right truck.":
    "Llama y cuéntanos qué pasó. Enviaremos la grúa adecuada.",
  "Call and tell us what happened. We'll send the right truck.":
    "Llama y cuéntanos qué pasó. Enviaremos la grúa adecuada.",
  "365-Day Emergency Dispatch": "Despacho de Emergencia 365 Días",
  "View": "Ver",
  "Drag": "Arrastrar",
  "Yes. All-wheel-drive and 4WD vehicles should keep all four tires off the pavement unless dolly equipment is used. Tell dispatch your make and model so we send a flatbed carrier.":
    "Sí. Los vehículos AWD y 4WD deben llevar las cuatro llantas fuera del pavimento a menos que se use dolly. Indica a despacho tu marca y modelo para enviar una plataforma.",
  "Yes. Central Towing delivers your vehicle directly to the dealership, repair garage, body shop, or residential address you specify around St. Cloud or surrounding communities.":
    "Sí. Central Towing entrega tu vehículo directamente en el concesionario, taller mecánico, taller de carrocería o domicilio que indiques en St. Cloud y comunidades cercanas.",
  "Cost depends on your exact pickup location, towing distance, vehicle condition, and equipment required. Call (320) 309-3361 for an upfront phone quote whenever possible.":
    "El costo depende de la ubicación exacta de recogida, distancia, estado del vehículo y equipo requerido. Llama al (320) 309-3361 para una cotización clara por teléfono.",
  "Yes. Using commercial regulated jump packs paired with clean terminal hookups helps protect sensitive onboard control modules compared to rough vehicle-to-vehicle cables.":
    "Sí. Usar arrancadores comerciales regulados con conexiones limpias ayuda a proteger los módulos electrónicos sensibles del vehículo frente a cables de auto a auto.",
  "If your wheels have aftermarket or factory locking lug nuts, keep the key socket handy in the glovebox or center console before our technician arrives.":
    "Si tus rines tienen birlos de seguridad de fábrica o aftermarket, ten el dado llave a la mano en la guantera o consola central antes de que llegue nuestro técnico.",
  "Yes. Compact roadside packs allow us to service dead batteries even in tight parking stalls or covered ramps where a full flatbed cannot easily park.":
    "Sí. Nuestros arrancadores portátiles compactos nos permiten atender baterías descargadas incluso en cajones estrechos o estacionamientos techados donde una plataforma no cabe fácilmente.",
  "Prompt unlocking when cab doors auto-lock on pickups, fleet cargo vans, or job-site utility trucks.":
    "Apertura rápida cuando las puertas se bloquean en pickups, vans de carga o camionetas utilitarias.",
  "Pickup & Van Cabs": "Cabinas de Pickup y Van",
  "Direct delivery of clean fuel enough to get your car safely off the highway to the nearest open service station.":
    "Entrega directa de combustible limpio suficiente para llegar con seguridad a la gasolinera más cercana.",
  "Direct Roadside Fill": "Carga Directa en Carretera",
  "Quick roadside response during cold snaps when central locking triggers unexpectedly while engines warm up.":
    "Respuesta rápida en frío extremo cuando el seguro central se activa inesperadamente mientras calienta el motor.",
  "Quick Local Dispatch": "Despacho Local Rápido",
  "Quick local dispatch anywhere across Waite Park retail corridors, downtown St. Cloud, Sartell, and St. Joseph.":
    "Despacho local rápido en corredores comerciales de Waite Park, centro de St. Cloud, Sartell y St. Joseph.",
  "All St. Cloud Lots": "Todos los Estacionamientos de St. Cloud",
  "We deliver enough gasoline or diesel to get your vehicle safely moving off the roadside and to the closest open fuel station. Specify unleaded or diesel when calling dispatch.":
    "Entregamos suficiente gasolina o diésel para mover tu vehículo de la carretera hasta la estación más cercana. Indica si es regular o diésel al llamar.",
  "Once we unlock the door safely, many push-button vehicles still start by pressing the fob directly against the start button or emergency backup slot—we can help check on site.":
    "Al abrir la puerta de forma segura, muchos vehículos de botón aún encienden presionando el control contra el botón de encendido—podemos ayudarte a verificarlo en el sitio.",
  "Yes, a valid driver's license matching vehicle registration or authorization inside the vehicle helps protect vehicle owners from unauthorized access.":
    "Sí, una licencia de conducir vigente que coincida con el registro o autorización dentro del vehículo protege a los propietarios contra accesos no autorizados.",
  "Measured winch-cable pulls when soft springtime gravel or rural ditches trap tires off firm pavement.":
    "Tracción medida con cable de winch cuando la grava blanda o zanjas rurales atrapan las llantas fuera del pavimento.",
  "Measured Winch Force": "Fuerza de Winch Medida",
  "Recovery skates and low-angle winching help load vehicles with damaged wheels, bent tie-rods, or locked brakes.":
    "Patines de recuperación y winch de ángulo bajo para cargar vehículos con ruedas dañadas o frenos bloqueados.",
  "Skate-Assisted Load": "Carga con Patines",
  "Snatch-block rigging allows controlled directional pulls onto flatbed ramps with minimal frame strain.":
    "El aparejo con polea permite tracciones direccionales controladas hacia la plataforma con mínimo esfuerzo al chasis.",
  "Snatch-Block Rigging": "Aparejo con Polea",
  "Careful low-speed repositioning away from curbs, bollards, or tight snow piles.":
    "Reposicionamiento cuidadoso a baja velocidad lejos de banquetas, bolardos o montones de nieve.",
  "Zero Secondary Scrape": "Cero Rayones Secundarios",
  "No. Once safely back on firm ground, if your vehicle drives normally and shows no fluid leaks or steering warnings, you are free to drive away—paying only for the recovery service.":
    "No. Una vez en terreno firme, si tu vehículo se maneja con normalidad y sin fugas ni alertas, puedes continuar tu camino—pagando solo la recuperación.",
  "Yes. Central Towing provides 24/7 post-collision transport directly to the collision repair facility or lot you choose, and we provide clear documentation for insurance claims.":
    "Sí. Central Towing ofrece traslado 24/7 tras un choque directo al taller o corralón que elijas, con documentación clara para tu aseguradora.",
  "Mention your highway/milepost or landmark, whether your vehicle is upright, roughly how many feet off pavement it sits, and whether you are in snow, mud, or standing water.":
    "Indica tu autopista o punto de referencia, si el vehículo está sobre sus llantas, qué tan lejos del pavimento se encuentra y si hay nieve, lodo o agua.",
  "Matched wheel-lift clearances and weight ratings designed for heavily outfitted parcel, plumbing, HVAC, and electrical vans.":
    "Alturas de wheel-lift y capacidades de peso diseñadas para vans equipadas de paquetería, plomería, HVAC y electricidad.",
  "Matched Weight Rating": "Capacidad de Peso Adecuada",
  "Class 4–5 dually chassis cabs, dump inserts, and utility-bed service trucks carrying tools or materials.":
    "Chasis cabina doble rodado Clase 4–5, volteos y camionetas de servicio con herramientas o materiales.",
  "Chassis & Utility Ready": "Listos para Chasis y Utilitarios",
  "Careful overhang protection and rear-driveline preparation before transporting Class C campers and mid-size coaches.":
    "Protección cuidadosa de voladizo y preparación de transmisión trasera antes de trasladar campers Clase C.",
  "Overhang Protection": "Protección de Voladizo",
  "Dependable movement for regional passenger shuttles, church vans, and commercial facility transport units.":
    "Traslado confiable para shuttles regionales de pasajeros, vans de iglesia y unidades de transporte comercial.",
  "Passenger Shuttle Care": "Cuidado de Shuttles de Pasajeros",
  "Scheduled shop transfers helping Central Minnesota businesses minimize route downtime.":
    "Traslados programados a taller que ayudan a empresas de Minnesota Central a reducir tiempos muertos.",
  "Minimized Downtime": "Mínimo Tiempo Muerto",
  "Not always, as long as total loaded weight stays within equipment limits. Let our dispatcher know roughly how heavily loaded the truck is when you call (320) 309-3361.":
    "No siempre, siempre que el peso total cargado esté dentro de los límites del equipo. Indica a despacho qué tan cargado va el camión al llamar al (320) 309-3361.",
  "Rates vary by truck weight class, distance, recovery setup (such as air-line hookups or driveshaft removal), and site access. Dispatch gives transparent pricing over the phone whenever conditions permit.":
    "Las tarifas varían según clase de peso, distancia, preparación (conexión de aire o retiro de flecha) y acceso al sitio. Despacho da precios claros por teléfono.",
  "Yes. Central Towing dispatches 24 hours a day, 365 days a year—including overnights, weekends, and holidays across St. Cloud and nearby communities.":
    "Sí. Central Towing atiende las 24 horas, los 365 días del año—incluyendo madrugadas, fines de semana y días festivos en St. Cloud y alrededores.",
  "Balanced upright wheel-chock stabilization and multi-point tension straps protecting wide saddlebags and chrome trim.":
    "Estabilización vertical con calzo de rueda y correas multipunto que protegen alforjas anchas y cromo.",
  "Front Wheel Chocked": "Rueda Delantera Calzada",
  "Clean strap clearance around delicate lower fairings, handlebars, and brake lines during low-angle deck loading.":
    "Espacio limpio para correas alrededor de carenados, manillares y líneas de freno al cargar en plataforma.",
  "Fleece Soft-Straps": "Correas Suaves de Felpa",
  "Immediate highway pickup along I-94, Highway 10, and scenic Mississippi River routes when a rear tire loses air.":
    "Recogida inmediata en I-94, Highway 10 y rutas del río Mississippi cuando una llanta trasera pierde aire.",
  "Low-Angle Flatbed": "Plataforma de Ángulo Bajo",
  "Scheduled transport cleanly between your St. Cloud garage and regional motorcycle repair specialists.":
    "Traslado programado entre tu cochera en St. Cloud y especialistas regionales en reparación de motos.",
  "Shop-to-Garage Care": "Cuidado de Taller a Cochera",
  "Gentle manual ramp loading and balance stabilization for non-running vintage bikes and custom builds.":
    "Carga manual suave por rampa y estabilización para motos clásicas o personalizadas que no encienden.",
  "Upright Balance Load": "Carga Vertical Balanceada",
  "Prompt dispatch year-round whenever sudden rain or early snow makes riding unsafe.":
    "Despacho rápido todo el año cuando la lluvia repentina o nieve temprana hacen inseguro rodar.",
  "Year-Round Dispatch": "Despacho Todo el Año",
  "No. Motorcycles require stable upright deck support using flatbeds paired with front-wheel stabilization and padded soft-strap loops rather than hook-and-chain setups.":
    "No. Las motocicletas requieren soporte vertical estable en plataforma con calzo delantero y correas acolchadas en lugar de cadenas o ganchos.",
  "We route soft fleece-lined loops carefully around rigid triple-tree or lower frame mounts specifically to clear switch housings, brake cables, fuel tanks, and painted fairings.":
    "Pasamos correas suaves con felpa por puntos rígidos del chasis o tija para librar controles, cables de freno, tanque y carenados pintados.",
  "Yes. Low-angle hydraulic flatbed decks and heavy-rated wheel tie-downs easily support large touring cruisers, baggers, and full-dress bikes.":
    "Sí. Las plataformas hidráulicas de ángulo bajo y amarres de alta capacidad soportan sin problema cruisers grandes, baggers y motos touring.",
  "Ask dispatch when calling (320) 309-3361 about passenger cab space or timing coordination with your St. Cloud motorcycle service shop.":
    "Pregunta a despacho al llamar al (320) 309-3361 sobre espacio en cabina o coordinación de horario con tu taller de motos en St. Cloud.",
  "Full-deck flatbed loading prevents transmission and transfer-case damage on all-wheel-drive cars, utility vehicles, and pickups.":
    "La carga completa en plataforma evita daños a la transmisión y caja de transferencia en autos AWD, utilitarios y pickups.",
  "Zero-Drivetrain Strain": "Cero Esfuerzo en Transmisión",
  "Matched rollback load angles and clean wheel-strap securement built for modern family crossovers and utility vehicles.":
    "Ángulos de carga adecuados y sujeción limpia con correas de llanta para crossovers familiares y utilitarios modernos.",
  "Rollback Loading": "Carga en Plataforma",
  "Gradual ramp extensions and wooden approach cribbing help load sports sedans and low front splitters safely.":
    "Extensiones graduales de rampa y calzas de madera ayudan a cargar sedanes deportivos y vehículos bajos con seguridad.",
  "Specialist Equipment": "Equipo Especializado",
  "Non-emergency daytime transport between homes, body shops, alignment centers, and St. Cloud service bays.":
    "Traslado diurno programado entre domicilios, talleres de carrocería, alineación y centros de servicio en St. Cloud.",
  "Planned Booking": "Reserva Programada",
  "Compact maneuvering and clean extraction from tight apartment parking lots, residential driveways, or business complexes.":
    "Maniobra compacta y extracción limpia en estacionamientos estrechos de departamentos, cocheras o complejos comerciales.",
  "Tight-Space Extraction": "Extracción en Espacios Reducidos",
  "High-cranking commercial jump packs designed to wake stubborn car, SUV, and pickup batteries during harsh winters.":
    "Arrancadores comerciales de alto amperaje diseñados para encender baterías difíciles de autos, SUVs y pickups en inviernos severos.",
  "High-Amperage Packs": "Bancos de Alto Amperaje",
  "Clean polarity-protected jump-starts at office parking lots, grocery centers, campuses, and residential garages.":
    "Paso de corriente limpio con protección de polaridad en oficinas, supermercados, campus y cocheras.",
  "Polarity Protected": "Protección de Polaridad",
  "Floor-jack elevation, clean lug torque, and mounting of your spare or donut wheel safely away from curb traffic.":
    "Elevación con gato de piso, torque limpio de birlos e instalación segura de tu llanta de repuesto lejos del tráfico.",
  "Calibrated Torque": "Torque Calibrado",
  "Heavy-gauge 12V jumper service suited for full-size pickup engines and commercial work vans.":
    "Servicio de corriente 12V de calibre pesado ideal para motores de pickups grandes y vans de trabajo.",
  "12V Heavy-Gauge": "12V Calibre Pesado",
  "If your vehicle has two flats or no usable spare, our dispatch team can arrange safe transport straight to a tire center.":
    "Si tu vehículo tiene dos llantas ponchadas o no tiene repuesto útil, despacho coordina el traslado seguro directo a una llantera.",
  "Direct Tow Ready": "Listo para Grúa Directa",
  "Included": "Incluido",
  "Equipment": "Equipo",
  "Why Us": "Por Qué Nosotros",
  "Coverage": "Cobertura",
  "FAQs": "Preguntas",
  "Get Quote": "Cotizar",
  "What happened?": "¿Qué ocurrió?",
  "View all services": "Ver todos los servicios",
  "My car needs a tow": "Mi auto necesita grúa",
  "Flat tire or dead battery": "Llanta ponchada o batería",
  "Locked out or out of fuel": "Llaves dentro o sin gasolina",
  "Accident or stuck": "Accidente o atascado",
  "Larger vehicle": "Vehículo más grande",
  "Motorcycle": "Motocicleta",
};

const originalTextMap = new WeakMap<Text, string>();
const originalPlaceholderMap = new WeakMap<HTMLInputElement | HTMLTextAreaElement, string>();

function applyLanguageToDom(lang: SiteLang) {
  if (typeof document === "undefined") return;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const textNode = node as Text;
    const parent = textNode.parentElement;
    if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") continue;

    if (!originalTextMap.has(textNode)) {
      originalTextMap.set(textNode, textNode.nodeValue ?? "");
    }
    const orig = originalTextMap.get(textNode) ?? "";
    const trimmed = orig.trim();
    if (!trimmed) continue;

    if (lang === "es") {
      const translated = EN_TO_ES[trimmed];
      if (translated) {
        const leading = orig.slice(0, orig.indexOf(trimmed));
        const trailing = orig.slice(orig.indexOf(trimmed) + trimmed.length);
        textNode.nodeValue = `${leading}${translated}${trailing}`;
      }
    } else if (textNode.nodeValue !== orig) {
      textNode.nodeValue = orig;
    }
  }

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[placeholder], textarea[placeholder]").forEach((el) => {
    if (!originalPlaceholderMap.has(el)) {
      originalPlaceholderMap.set(el, el.placeholder);
    }
    const orig = originalPlaceholderMap.get(el) ?? "";
    if (lang === "es" && EN_TO_ES[orig]) {
      el.placeholder = EN_TO_ES[orig];
    } else if (lang === "en" && el.placeholder !== orig) {
      el.placeholder = orig;
    }
  });
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const scheduleApply = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        applyLanguageToDom(lang);
      }, 50);
    };

    scheduleApply();
    const observer = new MutationObserver(() => {
      if (lang === "es") {
        scheduleApply();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [lang]);

  const setLang = (next: SiteLang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "es" : "en");

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
