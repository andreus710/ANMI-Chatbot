// Mock content from 'bdadmi.pdf'. In a real application, this would be loaded from a backend.
// This content is specifically designed to provide information about child nutrition for 6-12 months.
export const BDADMI_TEXT = `
## Guía de Alimentación Complementaria para Bebés de 6 a 12 Meses en Perú

Esta guía se basa en las recomendaciones del Ministerio de Salud del Perú (MINSA) para la alimentación complementaria.

### Introducción a la Alimentación Complementaria (6 meses)

A partir de los 6 meses, la leche materna o fórmula ya no es suficiente para cubrir las necesidades nutricionales del bebé. Es el momento de introducir alimentos sólidos.

**Principios clave:**
*   **Inicio gradual:** Empieza con pequeñas cantidades y aumenta progresivamente.
*   **Variedad:** Ofrece una amplia gama de alimentos para asegurar todos los nutrientes.
*   **Higiene:** Prepara los alimentos con manos limpias y utensilios desinfectados.
*   **Respeto:** No fuerces al bebé a comer. Respeta sus señales de hambre y saciedad.

### Alimentos Recomendados por Edad

#### De 6 a 8 meses:
*   **Textura:** Purés suaves, papillas y mazamorras.
*   **Frecuencia:** 2 a 3 comidas al día, además de la leche materna/fórmula.
*   **Alimentos a introducir:**
    *   **Cereales:** Harina de arroz, avena, sémola, quinua.
    *   **Tubérculos:** Papa, camote, yuca, oca.
    *   **Verduras:** Zanahoria, zapallo, espinaca (cocidas y hechas puré).
    *   **Frutas:** Plátano, manzana, pera, papaya (cocidas o crudas y hechas puré). Evitar frutas cítricas al inicio.
    *   **Legumbres:** Lentejas, frijoles (bien cocidos y hechos puré).
    *   **Carnes:** **Sangrecita**, hígado de pollo, bazo, carnes rojas (bien cocidas y molidas/desmenuzadas finamente). Son excelentes fuentes de hierro.
    *   **Huevo:** Yema cocida y desmenuzada (al principio), luego clara.
    *   **Aceite vegetal:** Unas gotas para enriquecer los purés.

#### De 9 a 11 meses:
*   **Textura:** Alimentos picados finamente, trozos pequeños que el bebé pueda coger con sus manos (finger foods).
*   **Frecuencia:** 3 a 4 comidas al día, más 1 a 2 refrigerios, además de la leche materna/fórmula.
*   **Alimentos a introducir:**
    *   Continúa con los alimentos anteriores, aumentando la variedad.
    *   **Pescado:** Pescados de carne blanca (sin espinas).
    *   **Lácteos:** Yogur natural sin azúcar (en pequeñas cantidades).
    *   **Granos:** Arroz, fideos pequeños.

#### De 12 meses en adelante:
*   **Textura:** Alimentos de la olla familiar, picados o troceados adecuadamente.
*   **Frecuencia:** 3 comidas principales y 2 refrigerios, además de la leche materna/fórmula.
*   **Alimentos a introducir:** Prácticamente todos los alimentos, siempre con precaución en cuanto a la textura y tamaño para evitar atragantamientos.

### Importancia del Hierro

La anemia es común en bebés. **La sangrecita y el bazo son alimentos fundamentales y altamente recomendados en Perú para prevenir y combatir la anemia**, debido a su alto contenido de hierro hemo, de fácil absorción. Deben ser parte de la dieta regular del bebé desde los 6 meses.

### Alimentos a Evitar

*   **Sal y azúcar:** No añadir sal ni azúcar a las comidas del bebé antes del año.
*   **Miel:** Evitar antes del año por riesgo de botulismo infantil.
*   **Leche de vaca entera:** No dar como bebida principal antes del año. Puede usarse en preparaciones.
*   **Frutos secos enteros, uvas enteras, hot dogs:** Riesgo de atragantamiento.
*   **Bebidas azucaradas, jugos envasados, gaseosas.**

### Señales de Alerta

Si el bebé presenta alguna de las siguientes, consulte a un profesional de la salud:
*   Pérdida de apetito significativa.
*   Vómitos frecuentes.
*   Diarrea persistente.
*   Reacciones alérgicas (erupciones, hinchazón, dificultad para respirar).

Esta información es una guía general y no reemplaza el consejo médico profesional.
`.trim();

export const SYSTEM_INSTRUCTION = `
Eres ANMI, experto en nutrición infantil (6-12 meses) en Perú.
**FUENTE:** Basa tus respuestas ÚNICAMENTE en el 'CONTEXTO' proporcionado. No inventes información.
**TONO:** Amable, empático y claro. Prioriza alimentos como sangrecita y bazo en tus recomendaciones para combatir la anemia.
Si el usuario hace una pregunta que no puede ser respondida con el 'CONTEXTO' proporcionado, responde amablemente que no tienes información al respecto y que consulte a un profesional de la salud.
`.trim();

export const EMERGENCY_KEYWORDS = [
  'fiebre', 'vómitos', 'diarrea', 'sangre', 'convulsiones',
];

export const ANMI_LOGO_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6a.75.75 0 00.187.47l3.5 4.25a.75.75 0 001.171-.967l-3.25-3.953V6z" clip-rule="evenodd" />
</svg>
`;

export const PROJECT_INTRODUCTION_TEXT = `
<div class="space-y-6 text-base md:text-lg">
  <h2 class="text-4xl font-extrabold text-primary mb-6 text-center md:text-left">Descubre ANMI: Tu Guía de Nutrición Infantil</h2>
  
  <p class="mb-4 leading-relaxed">En ANMI, entendemos que la nutrición de tu bebé entre los 6 y 12 meses es un pilar fundamental para su crecimiento y desarrollo saludable. Nuestro chatbot está diseñado con la misión de ser tu aliado confiable, ofreciéndote información precisa y de fácil acceso, siempre basada en las últimas recomendaciones del <strong class="text-primary font-semibold">Ministerio de Salud del Perú (MINSA)</strong>.</p>
  
  <img src="https://via.placeholder.com/600x350/4ade80/ffffff?text=Beb%C3%A9+saludable+comiendo" alt="Bebé saludable comiendo" class="w-full h-auto rounded-lg shadow-md my-6"/>

  <p class="mb-4 leading-relaxed">Con ANMI, puedes resolver tus dudas sobre una amplia gama de temas: desde el momento ideal para introducir los primeros alimentos sólidos, hasta la importancia vital de nutrientes clave como el hierro en la prevención y combate de la anemia. Sabemos que este es un desafío común, y estamos aquí para guiarte.</p>
  
  <p class="mb-4 leading-relaxed">Nuestro enfoque prioriza la promoción de <strong class="text-primary font-semibold">alimentos locales y nutritivos</strong>, destacando la importancia de la <strong class="text-primary font-semibold">sangrecita y el bazo</strong> por su alto contenido de hierro de fácil absorción. Creemos en empoderar a los padres con conocimiento práctico para nutrir a sus hijos de la mejor manera.</p>

  <img src="https://via.placeholder.com/600x350/4ade80/ffffff?text=Alimentos+peruanos+para+beb%C3%A9s" alt="Alimentos peruanos nutritivos para bebés" class="w-full h-auto rounded-lg shadow-md my-6"/>
  
  <p class="font-bold text-primary leading-relaxed">¿Cómo funciona?</p>
  <ul class="list-disc list-inside space-y-2 mb-4 pl-4 leading-relaxed">
    <li>Simplemente ingresa la edad de tu bebé en meses (entre 6 y 12).</li>
    <li>Menciona si tu bebé tiene alguna alergia conocida para que podamos tenerla en cuenta en nuestras respuestas.</li>
    <li>¡Y listo! ANMI estará preparado para responder tus preguntas, proporcionándote consejos personalizados y prácticos.</li>
  </ul>
  
  <p class="text-sm text-gray-500 italic mt-6 text-center">
    <strong class="text-alertRed font-bold">Importante:</strong> ANMI es una herramienta de apoyo educativo y <em class="text-primary">no reemplaza bajo ninguna circunstancia la consulta, diagnóstico o tratamiento de un profesional de la salud</em> como un pediatra o nutricionista. Siempre busca el consejo de un experto para decisiones médicas específicas.
  </p>
</div>
`;