import { Lesson } from '../types';

export const ETICA_ESTUDIANTE_LESSON: Lesson = {
  id: 'etica-estudiante-ch4',
  title: 'El Estudiante: Tres dimensiones Éticas',
  subtitle: 'Lección 4: Ética Cristiana',
  totalSlides: 16,
  slides: [
    {
      id: 'slide-1',
      type: 'intro',
      title: 'El Estudiante: Tres dimensiones Éticas',
      subtitle: 'Lección 4: Ética Cristiana',
      visual: { type: 'image', source: 'https://www.elinconformistadigital.com/wp-content/uploads/2020/03/educacion1-660x381.jpg', position: 'background' },
      content: '“...presentándote tú en todo como ejemplo de buenas obras; en la enseñanza mostrando integridad, seriedad, palabra sana e irreprochable...” – Tito 2:7-8'
    },
    {
      id: 'slide-2',
      type: 'visual-info',
      title: 'Razones para el estudio',
      subtitle: 'Ética Cristiana en la Educación Teológica',
      visual: {type: 'image', source: 'https://i.ytimg.com/vi/XxztyJ74uzk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB6seU7BQzc8AgGKLCFdhsZjHGPwQ', position: 'left' },
      interaction: {
        type: 'drag-drop',
        dragItems: [
          { id: '1', label: 'Relativismo moral', categoryId: 'reason' },
          { id: '2', label: 'Infiltración progresiva', categoryId: 'reason' },
          { id: '3', label: 'Negligencia en el estudio', categoryId: 'reason' }
        ],
        dragCategories: [
          { id: 'reason', title: 'Razones Principales' }
        ]
      }
    },
    {
      id: 'slide-3',
      type: 'visual-info',
      title: 'Definición de Ética',
      subtitle: 'Marco Normativo',
      visual: { type: 'image', source: 'https://www.revistaabogacia.com/wp-content/uploads/2024/06/etica-judicial-1068x601.webp', position: 'left' },
      content: 'Ética cristiana: "Teología como medio para determinar qué personas, hechos y actitudes reciben la bendición de Dios." – John M. Frame'
    },
    {
      id: 'slide-4',
      type: 'interactive-reveal',
      title: 'Perspectiva Fundamental',
      subtitle: 'Orientación Ética',
      visual: { type: 'image', source: 'https://placehold.co/600x400', position: 'background' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          { title: 'Teológica', text: 'Controlada por la revelación de Dios y su Palabra.', image: 'https://bibliasholman.lifeway.com/wp-content/uploads/2018/09/knowledge-1052010_1280-e1536077197181.jpg', icon: 'Book' },
          { title: 'Cristiana', text: 'Cristo como culminación, punto focal y centro.', image: 'https://liderazgo.lifeway.com/wp-content/uploads/2022/07/Captura-de-Pantalla-2022-07-21-a-las-9.49.48-a.m.-750x420.jpg', icon: 'Cross' },
          { title: 'Reformada', text: 'Teocéntrica, cristocéntrica y bibliocéntrica.', image: 'https://placehold.co/600x400', icon: 'Home' },
          { title: 'Sano', text: 'Armonía entre doctrina y vida.', image: 'https://s28461.pcdn.co/wp-content/uploads/2017/07/Tu-corazo%CC%81n-consejos-para-mantenerlo-sano-y-fuerte.jpg', icon: 'HeartPulse' },
          { title: 'Irreprochable', text: 'No dar bases para ser condenado.', image: 'https://groppelibros.com.mx/cdn/shop/files/libro-abierto-movil.jpg?v=1758127516&width=1300', icon: 'ShieldAlert' }
        ]
      }
    },
    {
      id: 'slide-7',
      type: 'visual-info',
      title: 'Dimensiones Éticas:',
      subtitle: 'El Triángulo de la Ética',
      visual: { type: 'image', source: 'https://uvn-brightspot.s3.amazonaws.com/assets/vixes/btg/curiosidades.batanga.com/files/La-teoria-M-puede-explicar-el-Universo-3.jpg', position: 'background' },
      bullets: [
        'Dimensión Dogmática (Doctrina)',
        'Dimensión Práctica (Santidad)',
        'Dimensión Pactal (Comunión)'
      ]
    },
    {
      id: 'slide-8',
      type: 'quiz',
      title: 'Dimensión Dogmática',
      subtitle: 'La Doctrina como base',
      visual: { type: 'image', source: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhHRPPJz2YjgsHAk9_fwMANuipNgghaFKbnQ&s', position: 'background' },
      content: '¿Es posible la ética sin doctrina?',
      interaction: {
        type: 'multiple-choice',
        options: [
            { id: '1', label: 'Sí, son independientes', feedback: 'Incorrecto.', isCorrect: false },
            { id: '2', label: 'No, la ética está sujeta a la revelación', feedback: '¡Correcto!', isCorrect: true }
        ]
      }
    },
    {
      id: 'slide-9',
      type: 'visual-info',
      title: 'Conocimiento y Gloria',
      subtitle: 'Meta Final',
      visual: { type: 'image', source: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO40k-MjDNqu97GiyM_xFjdy036nbRVw4FHg&s', position: 'left' },
      content: 'Juan 17:3. El fin principal del hombre es glorificar a Dios. La ética cristiana responde a esta meta final.'
    },
    {
      id: 'slide-10',
      type: 'visual-info',
      title: 'Dimensión Práctica',
      subtitle: 'Santidad',
      visual: { type: 'image', source: 'https://bigthink.com/wp-content/uploads/2017/05/origin-90.jpg?quality=85&w=1024&h=620&crop=1', position: 'right' },
      content: 'El ideal ético cristiano no es la moralidad, es la santidad. Elegidos por Dios para santidad.'
    },
    {
      id: 'slide-11',
      type: 'interactive-reveal',
      title: 'Instancias de Santidad',
      subtitle: 'Aplicación Práctica',
      visual: { type: 'icon', source: 'Heart', position: 'background' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          { title: 'Hacia Dios', text: 'Entender el propósito del perfeccionamiento.', image: 'https://www.holyart.es/blog/wp-content/uploads/sites/13/2025/01/cuales-son-los-nombres.jpeg', icon: 'ArrowUpCircle' },
          { title: 'Hacia Sí mismo', text: 'Valorar motivaciones (Servir vs Graduarse).', image: 'https://blogs.unitec.mx/hs-fs/hubfs/Cu%C3%A1ntos%20egresados%20tiene%20UNITEC.jpg?width=810&height=486&name=Cu%C3%A1ntos%20egresados%20tiene%20UNITEC.jpg', icon: 'User' },
          { title: 'Hacia el Entorno', text: 'Testimonio ético en la institución.', image: 'https://www.abogadosdeconfianza.com/wp-content/uploads/2021/08/5-tips-para-dar-un-buen-testimonio-en-tu-proceso-legal-.jpeg', icon: 'Users' }
        ]
      }
    },
    {
      id: 'slide-12',
      type: 'visual-info',
      title: 'Dimensión Pactal',
      subtitle: 'Comunión',
      visual: { type: 'image', source: 'https://d2cxctkhfj5y1y.cloudfront.net/images/el-nuevo-pacto_833_460_80_c1.jpg', position: 'background' },
      content: '1 Pedro 1:23. El nuevo nacimiento nos constituye como comunidad santa y comunidad del pacto.'
    },
    {
      id: 'slide-13',
      type: 'interactive-reveal',
      title: 'Armonización',
      subtitle: 'Dogma + Práctica',
      visual: { type: 'icon', source: 'Users', position: 'background' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          { title: 'Solus Doxa (Solo conocimiento)', text: 'Peligro: Joven Rico (Incompleto).', image: 'https://concepto.de/wp-content/uploads/2019/08/conocimiento-e1566868855902.jpg', icon: 'BookOpenText' },
          { title: 'Solus Praxis (Solo práctica)', text: 'Peligro: Samaritana (Adoración sin conocimiento).', image: 'https://blog.wika.com/es/files/2018/12/wika_inspeccion-838x471.jpg', icon: 'HandHeart' }
        ]
      }
    },
    {
      id: 'slide-14',
      type: 'quiz',
      title: 'Trivia Final de Capítulo',
      subtitle: 'Repaso',
      visual: { type: 'image', source: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop', position: 'background' },
      interaction: {
        type: 'multiple-choice',
        options: [
             { id: 'v1', label: 'Ética y moral son idénticas.', feedback: 'Falso!', isCorrect: false },
            { id: 'v2', label: 'La ética cristiana es esencialmente teología.', feedback: 'Verdadero!', isCorrect: true },
             { id: 'f1', label: 'Elegidos para santidad.', feedback: 'Verdadero!', isCorrect: true }
        ]
      }
    },
    {
        id: 'slide-15',
        type: 'visual-info',
        title: 'Conclusión y Reflexión Final',
        visual: { type: 'image', source: 'https://adipa.cl/content/uploads/2025/01/etica-glosario-scaled.webp', position: 'background' },
        content: 'La educación teológica es una relación ética con Dios, centrada en la santidad, la doctrina y la comunión. ¿Cómo aplicarás estos principios de integridad en tu vida diaria y servicio?'
    }
  ]
};

export const DOCENTE_VIVENCIA_LESSON: Lesson = {
  id: 'docente-vivencia-ch5',
  title: 'El Docente: Vivencia para la Enseñanza',
  subtitle: 'Lección 5: Impacto a través del ejemplo',
  totalSlides: 11,
  slides: [
    {
      id: 'slide-1',
      type: 'intro',
      title: 'El Docente: Vivencia para la Enseñanza',
      subtitle: 'Impacto a través del ejemplo',
      visual: { type: 'image', source: 'https://www.elinconformistadigital.com/wp-content/uploads/2020/03/educacion1-660x381.jpg', position: 'background' },
      content: '“Ten cuidado de ti mismo y de la doctrina; persiste en ello, pues haciendo esto, te salvarás a ti mismo y a los que te oyeren.” – 1 Timoteo 4:16'
    },
    {
      id: 'slide-2',
      type: 'video-embed',
      title: 'El Docente: Vivencia para la Enseñanza',
      subtitle: 'Video de Introducción',
      videoContent: '<iframe width="560" height="315" src="https://www.youtube.com/embed/94YqRwkDgI0?si=ev9B8Hv4Gs9wmwC1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
      id: 'slide-3',
      type: 'survey-slider',
      title: 'El Termómetro de Consistencia',
      subtitle: 'Evaluación Personal',
      visual: { type: 'icon', source: 'Thermometer', position: 'background' },
      content: 'En una escala del 1 al 10, ¿qué tan alineada está tu vida devocional privada con los temas teológicos más profundos que enseñas o estudias? Sé honesto, nadie está mirando.'
    },
    {
      id: 'slide-4',
      type: 'hotspot-reveal',
      title: 'El Contexto de Éfeso',
      subtitle: 'El Doble Eje: Ministerio y Profesión',
      visual: { type: 'image', source: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/0326a530-039a-4962-b280-f2b56e2a98f3_rw_1920.jpeg?h=515b3dc73d547acc6d8a5ef036a24613', position: 'background' },
      content: 'Por eso Pablo le dice a Timoteo: ÉPECHE (ἔπεχε): Observa, vigila, controla.',
      interaction: {
        type: 'revealItems',
        revealItems: [
          { title: 'Sinagoga', x: 20, y: 30, icon: 'Users', text: 'Rechazo judío', longContent: 'Tras tres meses de denuedo, ocurre el rechazo a la enseñanza del evangelio en la sinagoga.' },
          { title: 'Escuela de Tiranno', x: 50, y: 60, icon: 'BookOpen', text: 'Transición a la enseñanza formal', longContent: 'Pablo se muda aquí donde permanece dos años haciendo muchos milagros y enseñando.' },
          { title: 'Libros Quemados', x: 80, y: 40, icon: 'Flame', text: 'Trasfondo de magia y exorcistas', longContent: 'Los exorcistas judíos fracasan y los magos que se convierten queman sus libros.' }
        ]
      }
    },
    {
      id: 'slide-5',
      type: 'split-interactive-cards',
      title: 'Las Dos Caras de la Moneda',
      subtitle: 'Ministerio vs. Profesión',
      visual: { type: 'icon', source: 'BookOpen', position: 'background' },
      interaction: {
        type: 'revealItems',
        revealItems: [
           { 
             title: 'La Docencia como Ministerio', 
             text: 'Origen Divino',
             icon: 'Cross',
             longContent: 'Características:\n- Puestos por voluntad de Dios (1 Cor 12:28).\n- Ejercido en el ámbito de la Iglesia.\n- Propósito: Perfeccionar a los santos.'
           },
           { 
             title: 'La Docencia como Profesión', 
             text: 'Carácter Cristiano',
             icon: 'Briefcase',
             longContent: 'Características:\n- Derivado de Profesar (Voto/Proclama).\n- Requiere la responsabilidad de un horario y ética.\n- Función profética: Anunciar y denunciar.'
           }
        ]
      }
    },
    {
      id: 'slide-6',
      type: 'split-reveal-cards',
      title: 'El Destinatario',
      subtitle: 'Docente y Enseñanza: De Corazón a Corazón.',
      content: 'La esencia de la enseñanza teológica trasciende la mera transmisión de información; es una comunión de vida, convicción y carácter santa. Como bien señalan los maestros, nuestro impacto no es académico, es vital.',
      interaction: {
        revealItems: [
          { 
            title: 'Howard Hendricks',
            icon: 'User',
            image: 'https://maiposalud.cl/site/assets/files/1148/porque-tu-corazon-es-tan-importante-753x300.jpg',
            longContent: '"La enseñanza que impacta no es de cabeza a cabeza, sino de corazón a corazón."'
          },
          { 
            title: 'Juan Calvino',
            icon: 'User',
            image: 'https://i0.wp.com/semperreformandaperu.org/wp-content/uploads/2016/09/p01gp5h5.jpg?fit=1200%2C675&ssl=1',
            longContent: '"La doctrina será de poco valor si no existe la correspondiente santidad de vida."'
          }
        ]
      }
    },
    {
      id: 'slide-7',
      type: 'quiz',
      title: 'Comprobación de Lectura Íntegra',
      subtitle: 'Simulación de Caso: El Profesor X',
      visual: { type: 'icon', source: 'BookOpen', position: 'background' },
      content: 'El Profesor X ha leído 50 libros este año, dicta clases magistrales perfectas sobre la oración, pero confiesa en privado que lleva meses sin orar individualmente por falta de tiempo. ¿Cuál es el peligro principal del "Profesor X" según el texto estudiado?',
      interaction: {
        type: 'multiple-choice',
        options: [
          { id: '1', label: 'Falta de preparación académica.', feedback: 'Incorrecto.', isCorrect: false },
          { id: '2', label: 'Academizar el proceso de perfeccionamiento (Idolatría doctrinal).', feedback: '¡Correcto! Convertir la docencia en una mera transmisión de datos cognitivos nos vuelve "puentes" por los que otros pasan, pero nosotros nos quedamos atrás.', isCorrect: true },
          { id: '3', label: 'Falta de recursos pedagógicos modernos.', feedback: 'Incorrecto.', isCorrect: false }
        ]
      }
    },
    {
      id: 'slide-8',
      type: 'quiz',
      title: '¿Coherencia necesaria?',
      subtitle: 'Reflexión Docente',
      visual: { type: 'image', source: 'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?q=80&w=600&auto=format&fit=crop', position: 'background' },
      content: '¿Es posible enseñar "lo que se debe" mientras se vive "lo que no se debe"?',
      interaction: {
        type: 'multiple-choice',
        options: [
            { id: '1', label: 'Sí, la teología es independiente de la vida', feedback: 'Incorrecto. La verdadera enseñanza exige armonía y ejemplo.', isCorrect: false },
            { id: '2', label: 'No, la enseñanza bíblica exige integridad vivencial', feedback: '¡Correcto! Es el mandamiento paulino.', isCorrect: true }
        ]
      }
    },
    {
      id: 'slide-9',
      type: 'interactive-reveal',
      title: 'La Docencia: Un Doble Rol',
      subtitle: 'Ministerio y Profesión',
      visual: { type: 'icon', source: 'BookOpen', position: 'background' },
      interaction: {
        type: 'grid-cards',
        revealItems: [
          { title: 'Como Ministerio', text: 'Labor encomendada por Dios para su gloria (Ef 4:11). Ningún maestro puede considerar su ejercicio como resultado de competencia académica o criterios institucionales; es por voluntad de Dios.', icon: 'Cross', image: 'https://koe.com.mx/wp-content/uploads/2023/05/dia-del-maestro-900x506.jpg?x83548' },
          { title: 'Como Profesión', text: 'Requiere carácter, responsabilidad y votos (profesar). El profesional proclama la verdad de Dios.', icon: 'Briefcase', image: 'https://www.esan.edu.pe/images/blog/2017/03/27/principal-perfil-profesional.jpg' }
        ]
      }
    },
    {
      id: 'slide-10',
      type: 'visual-info',
      title: 'La Docencia como Profesión',
      subtitle: 'Carácter y Responsabilidad',
      visual: { type: 'image', source: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop', position: 'left' },
      content: 'La labor docente exige carácter y responsabilidad profesional. El docente "profesa" (hace voto, reconoce, admite, proclama). El docente profesional es aquel que entiende su relación teórica y funcional con la verdad centrada en Cristo.'
    },
    {
      id: 'slide-11',
      type: 'visual-info',
      title: 'Conclusión',
      subtitle: 'Perseverando en la Integridad',
      visual: { type: 'image', source: 'https://www.unila.edu.mx/wp-content/uploads/2022/02/Cual-es-la-importancia-de-la-docencia1-scaled.jpg', position: 'background' },
      content: 'Hemos recorrido las dimensiones éticas de nuestra docencia. Recuerda: La integridad no es un destino, es un caminar diario persistente en la doctrina y en Cristo.'
    }
  ]
};
