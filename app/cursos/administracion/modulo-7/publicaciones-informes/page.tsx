
export default function PublicacionesInformesPage() {
  return (
    <div className="space-y-14">
      {/* Encabezado */}
      <section>
        <h1 className="mb-6 text-3xl font-bold text-blue-900">
          Publicaciones para informes institucionales
        </h1>

        <p className="text-lg leading-relaxed">
          Los informes institucionales son documentos que permiten presentar
          información sobre las actividades, los resultados y el funcionamiento
          de una organización. Para comunicar estos datos de manera clara y
          ordenada, podemos utilizar recursos de diseño gráfico que mejoren
          su presentación.
        </p>

        <p className="mt-4 leading-relaxed">
          En esta clase aprenderemos a organizar y diseñar publicaciones para
          informes institucionales, incorporando textos, imágenes, tablas,
          gráficos y otros elementos visuales. También conoceremos cómo aplicar
          una identidad visual coherente y preparar documentos para su
          distribución digital o impresión.
        </p>
      </section>

      {/* Concepto */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          1. ¿Qué es una publicación para un informe institucional?
        </h2>

        <p className="mb-4 leading-relaxed">
          Es un documento diseñado para presentar información de una institución
          mediante una organización visual clara. Puede incluir textos
          explicativos, fotografías, tablas, gráficos, títulos y otros recursos
          que faciliten la comprensión de los datos.
        </p>

        <p className="mb-4 leading-relaxed">
          A diferencia de un documento administrativo sencillo, una publicación
          institucional busca combinar el contenido escrito con una presentación
          visual cuidada, manteniendo la formalidad y la identidad de la
          organización.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Informe administrativo
            </h3>

            <p className="mb-3 leading-relaxed">
              Prioriza el contenido escrito y la presentación ordenada de la
              información.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Textos y párrafos.</li>
              <li>Tablas de datos.</li>
              <li>Encabezados y numeración.</li>
              <li>Formato formal y uniforme.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Publicación institucional
            </h3>

            <p className="mb-3 leading-relaxed">
              Combina información escrita y recursos gráficos para mejorar
              la comunicación visual.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Portadas diseñadas.</li>
              <li>Fotografías e ilustraciones.</li>
              <li>Gráficos e infografías.</li>
              <li>Composición visual e identidad institucional.</li>
            </ul>
          </div>
        </div>

        <p className="mt-5 leading-relaxed">
          Ambos formatos pueden utilizarse de manera complementaria. La elección
          depende del objetivo del documento, del público destinatario y del
          tipo de información que se necesita comunicar.
        </p>
      </section>

      {/* Tipos */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          2. Tipos de informes institucionales
        </h2>

        <p className="mb-5 leading-relaxed">
          Las instituciones elaboran diferentes informes para registrar,
          comunicar y evaluar sus actividades. Cada uno requiere organizar
          la información de acuerdo con su finalidad.
        </p>

        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Informes de actividades
            </h3>
            <p className="mt-2">
              Presentan las acciones realizadas durante un período determinado,
              incluyendo eventos, capacitaciones, reuniones y proyectos.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Informes de resultados
            </h3>
            <p className="mt-2">
              Comunican los resultados obtenidos en una actividad o proyecto.
              Pueden incorporar estadísticas, porcentajes y gráficos.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Informes de gestión
            </h3>
            <p className="mt-2">
              Describen el funcionamiento de una organización, sus objetivos,
              recursos utilizados, avances y dificultades.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Memorias institucionales
            </h3>
            <p className="mt-2">
              Recopilan las principales actividades y logros de una institución
              durante un período, generalmente un año.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Informes estadísticos
            </h3>
            <p className="mt-2">
              Presentan datos cuantitativos mediante tablas, gráficos y
              explicaciones que permiten interpretar la información.
            </p>
          </div>
        </div>
      </section>

      {/* Planificación */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          3. Planificación de un informe institucional
        </h2>

        <p className="mb-4 leading-relaxed">
          Antes de comenzar el diseño, debemos definir qué información
          queremos comunicar y cómo se organizará. Una planificación adecuada
          permite evitar documentos desordenados, repetitivos o con información
          innecesaria.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Aspectos que debemos definir
        </h3>

        <ol className="list-inside list-decimal space-y-3">
          <li>
            <strong>Objetivo:</strong> determinar qué se busca comunicar o
            informar.
          </li>
          <li>
            <strong>Destinatarios:</strong> identificar quiénes leerán el
            documento.
          </li>
          <li>
            <strong>Información:</strong> recopilar los datos, textos,
            fotografías y documentos necesarios.
          </li>
          <li>
            <strong>Organización:</strong> establecer las secciones y el orden
            en que se presentará el contenido.
          </li>
          <li>
            <strong>Recursos visuales:</strong> seleccionar tablas, gráficos,
            imágenes y elementos de diseño.
          </li>
          <li>
            <strong>Identidad institucional:</strong> definir el uso del
            logotipo, los colores y las tipografías.
          </li>
          <li>
            <strong>Formato de entrega:</strong> determinar si el informe
            se distribuirá en PDF, impreso o en ambos formatos.
          </li>
        </ol>

        <div className="mt-6 rounded-xl border border-blue-200 p-5">
          <h3 className="mb-3 font-bold text-blue-900">
            Ejemplo: informe anual de actividades del CFP 655
          </h3>

          <ul className="space-y-2">
            <li>
              <strong>Objetivo:</strong> comunicar las actividades realizadas
              durante el año.
            </li>
            <li>
              <strong>Destinatarios:</strong> autoridades, docentes y comunidad.
            </li>
            <li>
              <strong>Información:</strong> cursos dictados, cantidad de
              estudiantes, actividades y resultados.
            </li>
            <li>
              <strong>Recursos visuales:</strong> fotografías de actividades,
              tablas de inscripción y gráficos de resultados.
            </li>
            <li>
              <strong>Identidad:</strong> logotipo y colores institucionales.
            </li>
            <li>
              <strong>Entrega:</strong> documento digital en formato PDF.
            </li>
          </ul>
        </div>
      </section>

      {/* Estructura */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          4. Estructura de un informe institucional
        </h2>

        <p className="mb-5 leading-relaxed">
          Un informe debe presentar la información de manera ordenada. Aunque
          su estructura puede variar según el tipo de documento, existen
          elementos que se utilizan habitualmente.
        </p>

        <div className="mx-auto max-w-md overflow-hidden rounded-xl border-2 border-blue-300 bg-white shadow-sm">
          <div className="bg-blue-900 p-5 text-center text-white">
            <p className="text-xs font-semibold uppercase tracking-widest">
              Identidad institucional
            </p>
            <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-full border border-white text-xs">
              LOGO
            </div>
            <h3 className="mt-4 text-xl font-bold">
              INFORME ANUAL
            </h3>
            <p className="mt-2 text-sm">
              Actividades institucionales
            </p>
            <p className="mt-4 text-sm">
              Período: 2026
            </p>
          </div>

          <div className="space-y-4 p-5 text-sm text-blue-950">
            <div className="rounded-lg bg-blue-50 p-3">
              <p className="font-bold text-blue-900">1. Introducción</p>
              <p className="mt-1">
                Presentación del objetivo y alcance del informe.
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-3">
              <p className="font-bold text-blue-900">2. Desarrollo</p>
              <p className="mt-1">
                Descripción de las actividades realizadas.
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-3">
              <p className="font-bold text-blue-900">3. Resultados</p>
              <div className="mt-2 flex h-16 items-end gap-2 border-b border-blue-300 px-3">
                <div className="h-8 w-1/5 rounded-t bg-blue-400"></div>
                <div className="h-12 w-1/5 rounded-t bg-blue-600"></div>
                <div className="h-10 w-1/5 rounded-t bg-blue-500"></div>
                <div className="h-14 w-1/5 rounded-t bg-blue-800"></div>
              </div>
              <p className="mt-2">
                Tablas y gráficos para presentar datos.
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-3">
              <p className="font-bold text-blue-900">4. Conclusiones</p>
              <p className="mt-1">
                Síntesis de los principales resultados.
              </p>
            </div>
          </div>

          <div className="bg-blue-800 p-4 text-center text-white">
            <p className="text-sm font-semibold">
              CFP 655 - Esquel
            </p>
            <p className="mt-1 text-xs">
              Cursos de Informática
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          Esquema orientativo de un informe institucional. La estructura
          se adapta al contenido y a las necesidades de cada organización.
        </p>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Elementos principales
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Portada:</strong> presenta el título, el logotipo, la
            institución y el período al que corresponde.
          </li>
          <li>
            <strong>Índice:</strong> permite localizar las secciones del
            documento cuando su extensión lo requiere.
          </li>
          <li>
            <strong>Introducción:</strong> explica el propósito y el contenido
            del informe.
          </li>
          <li>
            <strong>Desarrollo:</strong> presenta la información organizada
            por temas o secciones.
          </li>
          <li>
            <strong>Tablas y gráficos:</strong> permiten visualizar y comparar
            datos.
          </li>
          <li>
            <strong>Conclusiones:</strong> resumen los principales resultados
            o aspectos destacados.
          </li>
          <li>
            <strong>Fuentes y anexos:</strong> incorporan referencias y
            documentación complementaria cuando corresponde.
          </li>
          <li>
            <strong>Encabezado y pie de página:</strong> pueden incluir el
            nombre institucional, la fecha y la numeración.
          </li>
        </ul>
      </section>

      {/* Organización visual */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          5. Organización visual y presentación del contenido
        </h2>

        <p className="mb-4 leading-relaxed">
          La presentación visual permite que el lector identifique rápidamente
          las secciones y comprenda cómo se relacionan los contenidos. Para
          lograrlo, debemos mantener criterios de diseño uniformes en todas
          las páginas.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Jerarquía de títulos
        </h3>

        <div className="space-y-3">
          <div className="rounded-lg border-l-4 border-blue-900 p-4">
            <p className="text-lg font-bold text-blue-900">
              Título principal
            </p>
            <p className="mt-1">
              Identifica el informe o la sección más importante.
            </p>
          </div>

          <div className="rounded-lg border-l-4 border-blue-700 p-4">
            <p className="text-base font-bold text-blue-900">
              Título secundario
            </p>
            <p className="mt-1">
              Divide el contenido en temas o apartados.
            </p>
          </div>

          <div className="rounded-lg border-l-4 border-blue-500 p-4">
            <p className="font-semibold text-blue-900">
              Subtítulo
            </p>
            <p className="mt-1">
              Organiza la información dentro de cada apartado.
            </p>
          </div>

          <div className="rounded-lg border-l-4 border-blue-300 p-4">
            <p className="text-sm font-semibold text-blue-900">
              Texto del cuerpo
            </p>
            <p className="mt-1">
              Desarrolla las explicaciones y los datos del informe.
            </p>
          </div>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Criterios de organización
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            Mantener los mismos estilos de títulos y subtítulos en todo el
            documento.
          </li>
          <li>
            Utilizar márgenes y espaciados uniformes.
          </li>
          <li>
            Evitar párrafos demasiado extensos.
          </li>
          <li>
            Alinear correctamente los textos y elementos gráficos.
          </li>
          <li>
            Mantener una cantidad equilibrada de texto e imágenes.
          </li>
          <li>
            Incorporar numeración de páginas para facilitar la lectura.
          </li>
          <li>
            Evitar utilizar demasiados colores y tipografías diferentes.
          </li>
        </ul>
      </section>

      {/* Tablas y gráficos */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          6. Incorporación de tablas y gráficos
        </h2>

        <p className="mb-4 leading-relaxed">
          Los informes institucionales suelen incluir datos numéricos que
          necesitan organizarse y presentarse de manera comprensible. Las
          tablas y los gráficos permiten resumir información, realizar
          comparaciones e identificar resultados.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Uso de tablas
        </h3>

        <p className="mb-4 leading-relaxed">
          Las tablas organizan los datos en filas y columnas. Son útiles
          cuando necesitamos presentar información precisa y consultar
          valores específicos.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-200 p-3">Curso</th>
                <th className="border border-blue-200 p-3">Inscritos</th>
                <th className="border border-blue-200 p-3">Finalizaron</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-blue-200 p-3">Informática</td>
                <td className="border border-blue-200 p-3">25</td>
                <td className="border border-blue-200 p-3">20</td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3">Administración</td>
                <td className="border border-blue-200 p-3">30</td>
                <td className="border border-blue-200 p-3">24</td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3">Bases de datos</td>
                <td className="border border-blue-200 p-3">18</td>
                <td className="border border-blue-200 p-3">15</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-sm text-gray-600">
          Ejemplo ilustrativo de una tabla de inscripción y finalización
          de cursos.
        </p>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Uso de gráficos
        </h3>

        <p className="mb-4 leading-relaxed">
          Los gráficos permiten representar visualmente los datos y facilitar
          su interpretación. Deben tener un título claro, categorías
          identificables y valores que representen correctamente la información.
        </p>

        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">
              Gráfico de columnas
            </h4>
            <p className="mt-1">
              Permite comparar cantidades entre diferentes categorías,
              como la cantidad de estudiantes de cada curso.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">
              Gráfico circular
            </h4>
            <p className="mt-1">
              Representa proporciones o porcentajes de un total, como la
              distribución de estudiantes por modalidad.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">
              Gráfico de líneas
            </h4>
            <p className="mt-1">
              Permite observar cambios a lo largo del tiempo, como la
              evolución mensual de las inscripciones.
            </p>
          </div>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Recomendaciones para presentar datos
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>Incluir un título que explique qué información se representa.</li>
          <li>Utilizar datos correctos y actualizados.</li>
          <li>Identificar claramente las categorías y los valores.</li>
          <li>Seleccionar el tipo de gráfico adecuado.</li>
          <li>Evitar efectos visuales que dificulten la interpretación.</li>
          <li>Indicar la fuente de los datos cuando corresponda.</li>
        </ul>
      </section>

      {/* Imágenes */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          7. Uso de imágenes y recursos gráficos
        </h2>

        <p className="mb-4 leading-relaxed">
          Las fotografías, ilustraciones, íconos y otros elementos gráficos
          permiten complementar la información de un informe. Su utilización
          debe responder a una finalidad comunicativa y no solamente decorativa.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Recursos que podemos incorporar
        </h3>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">Fotografías</h4>
            <p className="mt-2">
              Documentan actividades, eventos, instalaciones y trabajos
              realizados.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">Logotipos</h4>
            <p className="mt-2">
              Identifican a la institución responsable de la publicación.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">Íconos e ilustraciones</h4>
            <p className="mt-2">
              Representan conceptos y ayudan a identificar secciones o
              categorías.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">Infografías</h4>
            <p className="mt-2">
              Combinan textos breves, imágenes y datos para explicar
              información de manera visual.
            </p>
          </div>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Recomendaciones para incorporar imágenes
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>Seleccionar imágenes relacionadas con el contenido.</li>
          <li>Utilizar archivos de buena calidad y resolución suficiente.</li>
          <li>Evitar imágenes deformadas o estiradas.</li>
          <li>Mantener proporciones y tamaños adecuados.</li>
          <li>Agregar epígrafes cuando sea necesario explicar una fotografía.</li>
          <li>Respetar los derechos de uso y la privacidad de las personas.</li>
          <li>Evitar sobrecargar las páginas con elementos decorativos.</li>
        </ul>
      </section>

      {/* Identidad */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          8. Identidad visual y diseño institucional
        </h2>

        <p className="mb-4 leading-relaxed">
          La identidad visual permite reconocer a una institución y mantener
          una imagen coherente en sus publicaciones. Por eso, los informes
          deben utilizar de manera uniforme los elementos gráficos que
          representan a la organización.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Elementos de identidad visual
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Logotipo:</strong> representa visualmente a la institución.
          </li>
          <li>
            <strong>Colores institucionales:</strong> permiten mantener una
            apariencia reconocible.
          </li>
          <li>
            <strong>Tipografías:</strong> establecen un estilo uniforme para
            títulos y textos.
          </li>
          <li>
            <strong>Encabezados y pies:</strong> identifican las páginas y
            presentan información complementaria.
          </li>
          <li>
            <strong>Estilo gráfico:</strong> define la manera de utilizar
            imágenes, líneas, formas y otros recursos.
          </li>
        </ul>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Aplicación de la identidad visual
        </h3>

        <div className="rounded-xl border border-blue-200 p-5">
          <div className="mb-4 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              LOGO
            </div>
            <div>
              <h4 className="font-bold text-blue-900">CFP 655</h4>
              <p className="text-sm">Cursos de Informática</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="h-12 rounded bg-blue-950"></div>
            <div className="h-12 rounded bg-blue-700"></div>
            <div className="h-12 rounded bg-blue-200"></div>
          </div>

          <p className="mt-4 text-sm">
            Ejemplo de aplicación de una identidad institucional mediante
            logotipo, colores y elementos gráficos coherentes.
          </p>
        </div>

        <p className="mt-4 leading-relaxed">
          La identidad visual debe mantenerse en todas las páginas del informe.
          Esto permite que el documento tenga una presentación profesional
          y que sus diferentes secciones formen parte de una misma publicación.
        </p>
      </section>

      {/* Revisión */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          9. Revisión y preparación del informe
        </h2>

        <p className="mb-4 leading-relaxed">
          Antes de distribuir o imprimir un informe, es necesario revisar
          tanto su contenido como su presentación. Una publicación puede
          tener un buen diseño, pero si contiene errores o datos incorrectos
          puede transmitir información equivocada.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Aspectos que debemos verificar
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>Revisar la ortografía y la redacción.</li>
          <li>Comprobar que los datos y resultados sean correctos.</li>
          <li>Verificar que los títulos y subtítulos estén organizados.</li>
          <li>Controlar la numeración y el orden de las páginas.</li>
          <li>Comprobar que las imágenes y los gráficos se visualicen correctamente.</li>
          <li>Verificar que no existan textos cortados o elementos fuera de página.</li>
          <li>Revisar la identidad visual y la uniformidad del diseño.</li>
          <li>Comprobar que las fuentes y referencias estén incluidas cuando corresponda.</li>
        </ul>

      </section>

      {/* Aplicación laboral */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          10. Aplicación en el ámbito laboral
        </h2>

        <p className="mb-4 leading-relaxed">
          La elaboración de informes institucionales es una tarea habitual
          en oficinas, organismos públicos, instituciones educativas y
          organizaciones privadas. Una buena presentación permite comunicar
          resultados y documentar las actividades realizadas.
        </p>

        <ul className="list-disc space-y-3 pl-6">
          <li>
            Elaborar informes anuales de actividades de una institución.
          </li>
          <li>
            Diseñar publicaciones para presentar resultados de proyectos.
          </li>
          <li>
            Preparar informes estadísticos con tablas y gráficos.
          </li>
          <li>
            Crear memorias institucionales con fotografías y descripciones.
          </li>
          <li>
            Organizar información administrativa para presentar a las autoridades.
          </li>
          <li>
            Preparar documentos visuales para reuniones y exposiciones.
          </li>
          <li>
            Elaborar informes de seguimiento de cursos y capacitaciones.
          </li>
        </ul>
      </section>

      {/* Actividades */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          11. Actividades prácticas
        </h2>

        <div className="space-y-6">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 1: Análisis de informes institucionales
            </h3>

            <p className="mb-3">
              Buscá dos ejemplos de informes institucionales en Internet,
              preferentemente de instituciones educativas u organismos públicos.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Identificá el objetivo de cada informe.</li>
              <li>Reconocé las partes que componen su estructura.</li>
              <li>Identificá los recursos gráficos utilizados.</li>
              <li>Observá cómo se presentan las tablas y los gráficos.</li>
              <li>Explicá qué aspectos del diseño facilitan la lectura.</li>
              <li>Proponé una mejora para cada publicación.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 2: Organización de la información
            </h3>

            <p className="mb-3">
              El CFP 655 necesita elaborar un informe sobre las actividades
              realizadas durante un período de formación.
            </p>

            <p className="mb-2">
              Elaborá un esquema que incluya:
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Título del informe.</li>
              <li>Objetivo y destinatarios.</li>
              <li>Introducción.</li>
              <li>Actividades realizadas.</li>
              <li>Resultados obtenidos.</li>
              <li>Conclusiones.</li>
              <li>Fotografías y datos que sería necesario recopilar.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 3: Diseño de una portada institucional
            </h3>

            <p className="mb-3">
              Utilizando Word, Publisher, Canva u otra aplicación disponible,
              diseñá la portada de un informe anual del CFP 655.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Configurá una página A4.</li>
              <li>Incorporá el logotipo institucional.</li>
              <li>Agregá el título del informe.</li>
              <li>Incluí el período al que corresponde.</li>
              <li>Incorporá una imagen relacionada con las actividades.</li>
              <li>Utilizá colores y tipografías coherentes.</li>
              <li>Organizá los elementos con una composición equilibrada.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 4: Presentación de datos mediante tablas y gráficos
            </h3>

            <p className="mb-3">
              Una institución necesita presentar los resultados de tres cursos
              de formación profesional.
            </p>

            <p className="mb-2">
              Utilizá los siguientes datos:
            </p>

            <div className="mb-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-blue-100 text-blue-900">
                    <th className="border border-blue-200 p-3">Curso</th>
                    <th className="border border-blue-200 p-3">Inscritos</th>
                    <th className="border border-blue-200 p-3">Finalizaron</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-blue-200 p-3">Informática</td>
                    <td className="border border-blue-200 p-3">25</td>
                    <td className="border border-blue-200 p-3">20</td>
                  </tr>
                  <tr>
                    <td className="border border-blue-200 p-3">Administración</td>
                    <td className="border border-blue-200 p-3">30</td>
                    <td className="border border-blue-200 p-3">24</td>
                  </tr>
                  <tr>
                    <td className="border border-blue-200 p-3">Bases de datos</td>
                    <td className="border border-blue-200 p-3">18</td>
                    <td className="border border-blue-200 p-3">15</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ul className="list-disc space-y-2 pl-6">
              <li>Ingresá los datos en una planilla de Excel.</li>
              <li>Creá una tabla con los resultados.</li>
              <li>Elaborá un gráfico de columnas para comparar los cursos.</li>
              <li>Agregá un título y las etiquetas correspondientes.</li>
              <li>Copiá la tabla y el gráfico en un documento de Word.</li>
              <li>Escribí una breve explicación de los resultados.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 5: Revisión y mejora de un informe
            </h3>

            <p className="mb-3">
              Revisá un informe elaborado anteriormente o utilizá el documento
              de la Actividad 3 y la Actividad 4 para crear una publicación
              de dos páginas.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Organizá los títulos y subtítulos.</li>
              <li>Comprobá la uniformidad de los márgenes y espaciados.</li>
              <li>Verificá la legibilidad de los textos.</li>
              <li>Revisá la ubicación de las tablas y los gráficos.</li>
              <li>Corregí errores de ortografía y presentación.</li>
              <li>Agregá numeración de páginas si corresponde.</li>
              <li>Exportá el documento final en formato PDF.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Integradora */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          13. Actividad integradora: Informe anual de actividades institucionales
        </h2>

        <div className="rounded-xl border border-blue-300 p-6">
          <p className="mb-4 leading-relaxed">
            El CFP 655 necesita elaborar un informe para comunicar las
            actividades realizadas durante un período de formación profesional.
            El documento será presentado a las autoridades y compartido con
            la comunidad.
          </p>

          <p className="mb-4 leading-relaxed">
            Deberás diseñar una publicación institucional que organice la
            información, incorpore recursos gráficos y presente los resultados
            de manera clara y profesional.
          </p>

          <h3 className="mb-3 font-bold text-blue-900">
            Consigna
          </h3>

          <p className="mb-4">
            Elaborá un informe institucional utilizando Word, Publisher,
            Canva u otra aplicación disponible. El documento deberá incluir:
          </p>

          <div className="mb-5 space-y-4">
            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 1: Portada institucional
              </h4>
              <p className="mt-2">
                Diseñá una portada A4 que incluya el logotipo, el nombre de
                la institución, el título del informe, el período informado
                y una imagen relacionada con las actividades.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 2: Desarrollo del informe
              </h4>
              <p className="mt-2">
                Elaborá las secciones de introducción, actividades realizadas,
                descripción de los cursos y principales resultados. Organizá
                el contenido mediante títulos, subtítulos y párrafos.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 3: Presentación de resultados
              </h4>
              <p className="mt-2">
                Incorporá una tabla con datos de inscripción y finalización
                de cursos, además de un gráfico que permita comparar los
                resultados.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 4: Recursos gráficos y conclusiones
              </h4>
              <p className="mt-2">
                Agregá fotografías con sus epígrafes, elementos gráficos
                institucionales y una sección final con las conclusiones
                del informe.
              </p>
            </div>
          </div>

          <h3 className="mb-3 font-bold text-blue-900">
            Requisitos técnicos
          </h3>

          <ul className="mb-5 list-disc space-y-2 pl-6">
            <li>Configurar las páginas en tamaño A4.</li>
            <li>Incorporar el logotipo y los datos institucionales.</li>
            <li>Utilizar títulos y subtítulos con estilos uniformes.</li>
            <li>Aplicar márgenes y espaciados adecuados.</li>
            <li>Incorporar tablas y gráficos correctamente identificados.</li>
            <li>Utilizar fotografías e imágenes relacionadas con el contenido.</li>
            <li>Mantener coherencia en colores y tipografías.</li>
            <li>Revisar la ortografía y la precisión de los datos.</li>
            <li>Incluir numeración de páginas cuando corresponda.</li>
            <li>Exportar el documento final en formato PDF.</li>
          </ul>

          <h3 className="mb-3 font-bold text-blue-900">
            Entrega
          </h3>

          <p className="mb-5">
            Presentá el informe institucional completo en formato PDF.
            Conservá también el archivo editable para realizar futuras
            modificaciones. El documento deberá tener una portada y las
            secciones necesarias para comunicar las actividades y los resultados.
          </p>

          <h3 className="mb-3 font-bold text-blue-900">
            Criterios de evaluación
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li>Organización y claridad de la información.</li>
            <li>Correcta estructura del informe.</li>
            <li>Diseño y presentación de la portada.</li>
            <li>Uso adecuado de títulos y subtítulos.</li>
            <li>Incorporación correcta de tablas y gráficos.</li>
            <li>Selección y ubicación de imágenes.</li>
            <li>Coherencia de la identidad visual.</li>
            <li>Legibilidad y calidad de la presentación.</li>
            <li>Revisión y exportación correcta del documento.</li>
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="rounded-xl border border-blue-200 p-6">
        <h2 className="mb-4 text-2xl font-bold text-blue-900">
          Para recordar
        </h2>

        <p className="leading-relaxed">
          Los informes institucionales permiten comunicar actividades,
          resultados y datos de una organización. Para diseñarlos correctamente
          es necesario planificar su contenido, organizar la información,
          utilizar tablas y gráficos cuando corresponda y mantener una
          identidad visual coherente. Una buena publicación debe ser clara,
          ordenada, legible y adecuada a sus destinatarios.
        </p>
      </section>
    </div>
  );
}
