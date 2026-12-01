
"use client";

import Quiz, { Pregunta } from "@/app/components/Quiz";

const preguntas: Pregunta[] = [
  // Introducción a las publicaciones gráficas

  {
    texto: "Las publicaciones gráficas permiten comunicar información mediante la combinación de textos, imágenes y elementos visuales.",
    respuesta: true,
  },
  {
    texto: "Las publicaciones gráficas solamente se utilizan para realizar publicidad comercial.",
    respuesta: false,
  },
  {
    texto: "Los folletos, volantes, afiches y carteles son publicaciones gráficas.",
    respuesta: true,
  },
  {
    texto: "El diseño de una publicación no necesita tener en cuenta el público al que está dirigida.",
    respuesta: false,
  },
  {
    texto: "Una publicación gráfica debe organizar la información de manera clara para facilitar su lectura.",
    respuesta: true,
  },

  // Herramientas y aplicaciones de diseño gráfico

  {
    texto: "Microsoft Word permite crear publicaciones gráficas incorporando textos, imágenes, formas y tablas.",
    respuesta: true,
  },
  {
    texto: "Canva es una aplicación destinada exclusivamente a realizar cálculos matemáticos.",
    respuesta: false,
  },
  {
    texto: "GIMP es una aplicación que permite editar imágenes digitales.",
    respuesta: true,
  },
  {
    texto: "Inkscape se utiliza principalmente para administrar bases de datos.",
    respuesta: false,
  },
  {
    texto: "Las aplicaciones de diseño gráfico pueden ofrecer herramientas para insertar, modificar y organizar elementos visuales.",
    respuesta: true,
  },

  // Configuración de página y composición
  
  {
    texto: "La orientación horizontal permite disponer la página con mayor ancho que alto.",
    respuesta: true,
  },
  {
    texto: "Los márgenes establecen el espacio entre el contenido y los bordes de la página.",
    respuesta: true,
  },
  {
    texto: "La configuración de página no influye en la distribución de los elementos de una publicación.",
    respuesta: false,
  },

  // Textos y tipografías

  {
    texto: "La tipografía influye en la apariencia y legibilidad de los textos de una publicación.",
    respuesta: true,
  },
  {
    texto: "Las tipografías sans serif se caracterizan por tener remates decorativos en los extremos de las letras.",
    respuesta: false,
  },
  {
    texto: "Los títulos y subtítulos permiten organizar la información y establecer una jerarquía visual.",
    respuesta: true,
  },
  {
    texto: "Utilizar muchas tipografías diferentes en una misma publicación siempre mejora su presentación.",
    respuesta: false,
  },
  {
    texto: "El tamaño, el color y el estilo de la letra pueden utilizarse para destacar información importante.",
    respuesta: true,
  },

  // Imágenes y elementos gráficos

  {
    texto: "El formato JPG se utiliza habitualmente para almacenar fotografías e imágenes digitales.",
    respuesta: true,
  },
  {
    texto: "El formato PNG no permite trabajar con imágenes que tengan transparencias.",
    respuesta: false,
  },
  {
    texto: "Las herramientas de recorte permiten eliminar partes de una imagen.",
    respuesta: true,
  },
  {
    texto: "Modificar el tamaño de una imagen sin conservar sus proporciones nunca puede deformarla.",
    respuesta: false,
  },
  {
    texto: "Las formas, líneas, íconos y logotipos pueden utilizarse como elementos gráficos de una publicación.",
    respuesta: true,
  },

  // Diseño de folletos y volantes

  {
    texto: "Un volante suele transmitir información breve sobre una actividad, producto, servicio o evento.",
    respuesta: true,
  },
  {
    texto: "Un folleto tríptico se organiza mediante tres paneles en total, sin importar la cantidad de caras.",
    respuesta: false,
  },
  {
    texto: "Antes de diseñar un folleto es conveniente definir su objetivo y el público destinatario.",
    respuesta: true,
  },
  {
    texto: "Los datos de contacto, horarios y direcciones nunca deben incluirse en un volante institucional.",
    respuesta: false,
  },
  {
    texto: "Un folleto puede distribuir información en diferentes secciones o paneles.",
    respuesta: true,
  },

  // Diseño de afiches y carteles publicitarios

  {
    texto: "Un afiche busca captar la atención del público y comunicar un mensaje de manera visual.",
    respuesta: true,
  },
  {
    texto: "Los carteles solamente pueden utilizarse con fines decorativos y no sirven para señalizar espacios.",
    respuesta: false,
  },
  {
    texto: "En un afiche es conveniente destacar el mensaje principal mediante el tamaño y la ubicación de los elementos.",
    respuesta: true,
  },
  {
    texto: "Un afiche debe contener siempre párrafos extensos para que el mensaje pueda comprenderse.",
    respuesta: false,
  },
  {
    texto: "Los formatos A3, A2 y A1 pueden utilizarse para crear afiches de diferentes dimensiones.",
    respuesta: true,
  },

  // Publicaciones para informes institucionales

  {
    texto: "Un informe institucional puede incorporar tablas, gráficos e imágenes para complementar la información.",
    respuesta: true,
  },
  {
    texto: "Los gráficos no permiten representar visualmente datos ni facilitar su interpretación.",
    respuesta: false,
  },
  {
    texto: "Mantener una tipografía y una combinación de colores coherentes contribuye a la presentación del informe.",
    respuesta: true,
  },
  {
    texto: "La información de un informe debe organizarse sin títulos ni subtítulos para evitar divisiones.",
    respuesta: false,
  },
  {
    texto: "La portada y los elementos gráficos pueden contribuir a la identidad visual de un informe institucional.",
    respuesta: true,
  },

  // Preparación de publicaciones para impresión

  {
    texto: "Antes de imprimir una publicación es conveniente revisar el tamaño de página, la orientación y los márgenes.",
    respuesta: true,
  },
  {
    texto: "El sangrado permite extender imágenes o fondos más allá del borde final de corte.",
    respuesta: true,
  },
  {
    texto: "Una resolución de 72 ppp es siempre suficiente para obtener impresiones convencionales de alta calidad.",
    respuesta: false,
  },
  {
    texto: "Una resolución de 300 ppp es una referencia habitual para imágenes destinadas a impresión convencional observada de cerca.",
    respuesta: true,
  },

  // Formatos, color e impresión

  {
    texto: "El modelo RGB se utiliza habitualmente en pantallas y trabaja con luz roja, verde y azul.",
    respuesta: true,
  },
  {
    texto: "El modelo CMYK utiliza los colores rojo, verde y azul para realizar impresiones.",
    respuesta: false,
  },

  {
    texto: "El tipo de papel y su gramaje no influyen en el resultado final de una impresión.",
    respuesta: false,
  },
  {
    texto: "La vista previa de impresión permite revisar la distribución del contenido antes de imprimir.",
    respuesta: true,
  },

  // Aplicación laboral e integración de contenidos

  {
    texto: "La calidad de una publicación depende exclusivamente de la aplicación utilizada para diseñarla.",
    respuesta: false,
  },
  {
    texto: "Una campaña gráfica institucional puede combinar diferentes publicaciones manteniendo una identidad visual coherente.",
    respuesta: true,
  },
  {
    texto: "No es necesario revisar la ortografía ni los datos de una publicación antes de distribuirla.",
    respuesta: false,
  },
  {
    texto: "Preparar correctamente los archivos para impresión ayuda a reducir errores y gastos innecesarios.",
    respuesta: true,
  },
];

export default function Page() {
  return (
    <Quiz
      titulo="Cuestionario Módulo 7 - Creación de publicaciones gráficas impresas para informes o publicidad"
      preguntas={preguntas}
    />
  );
}
