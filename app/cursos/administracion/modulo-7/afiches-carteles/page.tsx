
export default function AfichesCartelesPage() {
  return (
    <div className="space-y-14">
      {/* Encabezado */}
      <section>
        <h1 className="mb-6 text-3xl font-bold text-blue-900">
          Diseño de afiches y carteles publicitarios
        </h1>

        <p className="text-lg leading-relaxed ">
          Los afiches y carteles son publicaciones gráficas diseñadas para
          transmitir mensajes de manera rápida y captar la atención del
          público. Se utilizan para anunciar eventos, promocionar productos,
          comunicar servicios, difundir campañas e informar sobre actividades
          institucionales.
        </p>

        <p className="mt-4 leading-relaxed ">
          En esta clase aprenderemos a planificar y diseñar afiches y carteles,
          seleccionar los recursos visuales adecuados, organizar la información
          y aplicar criterios de composición para crear piezas gráficas
          atractivas y fáciles de comprender.
        </p>
      </section>

      {/* Diferencias */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          1. ¿Qué es un afiche y qué es un cartel?
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200  p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Afiche
            </h3>

            <p className="mb-3 leading-relaxed ">
              Es una publicación gráfica que combina textos e imágenes para
              comunicar un mensaje a un público determinado. Generalmente
              se coloca en paredes, instituciones, comercios y espacios
              públicos.
            </p>

            <p className="font-semibold text-blue-900">
              Características:
            </p>

            <ul className="mt-2 list-disc space-y-2 pl-6 ">
              <li>Presenta un mensaje principal destacado.</li>
              <li>Utiliza imágenes llamativas.</li>
              <li>Contiene textos breves y directos.</li>
              <li>Busca captar la atención a cierta distancia.</li>
              <li>Puede tener fines informativos, educativos o publicitarios.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200  p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Cartel
            </h3>

            <p className="mb-3 leading-relaxed ">
              Es una pieza gráfica o señal visual utilizada para comunicar
              información, identificar espacios, orientar a las personas
              o transmitir indicaciones.
            </p>

            <p className="font-semibold text-blue-900">
              Características:
            </p>

            <ul className="mt-2 list-disc space-y-2 pl-6 ">
              <li>Puede tener una función informativa o de orientación.</li>
              <li>Utiliza textos claros y elementos visuales.</li>
              <li>Puede incluir símbolos e íconos.</li>
              <li>Debe ser fácil de interpretar.</li>
              <li>Se utiliza en instituciones, comercios y espacios públicos.</li>
            </ul>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-200 p-3">Aspecto</th>
                <th className="border border-blue-200 p-3">Afiche</th>
                <th className="border border-blue-200 p-3">Cartel</th>
              </tr>
            </thead>
            <tbody className="">
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">Objetivo</td>
                <td className="border border-blue-200 p-3">
                  Comunicar, promocionar o difundir.
                </td>
                <td className="border border-blue-200 p-3">
                  Informar, orientar o identificar.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">Contenido</td>
                <td className="border border-blue-200 p-3">
                  Mensaje principal, imágenes y datos complementarios.
                </td>
                <td className="border border-blue-200 p-3">
                  Indicaciones, símbolos o información concreta.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">Diseño</td>
                <td className="border border-blue-200 p-3">
                  Mayor impacto visual y publicitario.
                </td>
                <td className="border border-blue-200 p-3">
                  Prioriza la claridad y la lectura rápida.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">Ejemplo</td>
                <td className="border border-blue-200 p-3">
                  Anuncio de inscripción a un curso.
                </td>
                <td className="border border-blue-200 p-3">
                  Cartel de horarios o señalización de oficinas.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Tipos de afiches */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          2. Tipos de afiches y carteles
        </h2>

        <p className="mb-5 leading-relaxed ">
          Según su finalidad, podemos encontrar diferentes tipos de
          publicaciones. Cada una requiere un enfoque visual y una organización
          de la información adecuados.
        </p>

        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Afiches publicitarios
            </h3>
            <p className="mt-2 ">
              Se utilizan para promocionar productos, servicios, comercios
              y emprendimientos. Buscan despertar el interés del público
              y motivar una compra o consulta.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Afiches institucionales
            </h3>
            <p className="mt-2 ">
              Comunican actividades, propuestas, servicios y novedades de
              instituciones educativas, organismos y organizaciones.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Afiches educativos
            </h3>
            <p className="mt-2 ">
              Presentan contenidos de aprendizaje, recomendaciones,
              procedimientos y campañas de concientización.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Afiches de eventos
            </h3>
            <p className="mt-2 ">
              Anuncian jornadas, exposiciones, espectáculos, capacitaciones,
              reuniones y actividades culturales.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Carteles informativos y de señalización
            </h3>
            <p className="mt-2 ">
              Orientan a las personas dentro de un establecimiento o
              transmiten indicaciones, advertencias y normas.
            </p>
          </div>
        </div>
      </section>

      {/* Planificación */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          3. Planificación de un afiche
        </h2>

        <p className="mb-4 leading-relaxed ">
          Antes de comenzar el diseño, es necesario establecer qué se quiere
          comunicar, a quién está dirigido el mensaje y dónde se colocará
          la publicación.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Aspectos que debemos definir
        </h3>

        <ol className="list-inside list-decimal space-y-3 ">
          <li>
            <strong>Objetivo:</strong> determinar si el afiche busca informar,
            promocionar, convocar o concientizar.
          </li>
          <li>
            <strong>Público destinatario:</strong> identificar a quién está
            dirigido el mensaje.
          </li>
          <li>
            <strong>Mensaje principal:</strong> definir qué información debe
            comprenderse primero.
          </li>
          <li>
            <strong>Información complementaria:</strong> reunir fechas,
            horarios, lugares, requisitos y otros datos necesarios.
          </li>
          <li>
            <strong>Identidad visual:</strong> seleccionar colores, logotipo,
            tipografías e imágenes.
          </li>
          <li>
            <strong>Formato y ubicación:</strong> establecer el tamaño de
            página y el lugar donde se exhibirá.
          </li>
        </ol>

        <div className="mt-6 rounded-xl border border-blue-200  p-5">
          <h3 className="mb-3 font-bold text-blue-900">
            Ejemplo: afiche para promocionar un curso
          </h3>

          <ul className="space-y-2 ">
            <li>
              <strong>Objetivo:</strong> comunicar la apertura de inscripciones.
            </li>
            <li>
              <strong>Público:</strong> personas interesadas en capacitarse.
            </li>
            <li>
              <strong>Mensaje:</strong> ¡Inscripciones abiertas!
            </li>
            <li>
              <strong>Información:</strong> nombre del curso, duración y modalidad.
            </li>
            <li>
              <strong>Imagen:</strong> fotografía o ilustración relacionada con
              la informática.
            </li>
            <li>
              <strong>Contacto:</strong> dirección y sitio web institucional.
            </li>
          </ul>
        </div>
      </section>

      {/* Estructura */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          4. Estructura de un afiche publicitario
        </h2>

        <p className="mb-5 leading-relaxed ">
          Un afiche debe permitir que el mensaje principal se identifique
          rápidamente. Para ello, se organiza la información mediante
          diferentes niveles de importancia.
        </p>

        <div className="mx-auto max-w-md overflow-hidden rounded-xl border-2 border-blue-300 bg-white shadow-sm">
          <div className="bg-blue-900 p-4 text-center text-white">
            <p className="text-xs font-semibold uppercase tracking-widest">
              Identidad institucional
            </p>
            <div className="mx-auto mt-2 flex h-12 w-12 items-center justify-center rounded-full border border-white text-xs">
              LOGO
            </div>
          </div>

          <div className=" px-5 py-6 text-center">
            <p className="text-sm font-bold uppercase tracking-wide text-blue-700">
              Mensaje principal
            </p>
            <h3 className="mt-2 text-3xl font-black leading-tight text-blue-950">
              ¡INSCRIPCIONES ABIERTAS!
            </h3>
            <p className="mt-2 text-xl font-bold text-blue-800">
              Cursos de Informática
            </p>
          </div>

          <div className="p-5">
            <div className="flex h-32 items-center justify-center rounded-lg bg-blue-100 text-blue-800">
              Imagen principal
            </div>

            <div className="mt-4 space-y-2 text-center text-sm ">
              <p className="font-bold">Aprendé nuevas herramientas digitales</p>
              <p>Capacitación práctica para el ámbito laboral.</p>
              <p>Distintas propuestas de formación.</p>
            </div>
          </div>

          <div className="bg-blue-800 p-5 text-center text-white">
            <p className="text-lg font-bold">¡CONSULTÁ E INSCRIBITE!</p>
            <p className="mt-2 text-sm">Dirección institucional</p>
            <p className="text-sm">cursoinformatica.digital</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-gray-600">
          Esquema orientativo de un afiche institucional. Los textos y espacios
          se adaptan al objetivo de cada publicación.
        </p>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Elementos principales
        </h3>

        <ul className="list-disc space-y-2 pl-6 ">
          <li>
            <strong>Logotipo:</strong> identifica a la organización responsable.
          </li>
          <li>
            <strong>Título o frase principal:</strong> presenta el mensaje
            más importante.
          </li>
          <li>
            <strong>Imagen central:</strong> atrae la atención y refuerza
            el mensaje.
          </li>
          <li>
            <strong>Texto complementario:</strong> amplía la información
            necesaria.
          </li>
          <li>
            <strong>Llamado a la acción:</strong> invita a realizar una acción,
            como participar, consultar o inscribirse.
          </li>
          <li>
            <strong>Datos de contacto:</strong> permiten obtener más información.
          </li>
        </ul>
      </section>

      {/* Jerarquía visual */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          5. Jerarquía visual y composición
        </h2>

        <p className="mb-4 leading-relaxed ">
          La jerarquía visual consiste en organizar los elementos de acuerdo
          con su importancia. Permite guiar la mirada del lector y facilitar
          la comprensión del mensaje.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Orden de lectura
        </h3>

        <div className="space-y-3">
          <div className="rounded-lg border-l-4 border-blue-900  p-4">
            <p className="font-bold text-blue-900">
              1. Mensaje principal
            </p>
            <p className="mt-1 ">
              Debe ser el elemento más visible y destacado.
            </p>
          </div>

          <div className="rounded-lg border-l-4 border-blue-700  p-4">
            <p className="font-bold text-blue-900">
              2. Imagen principal
            </p>
            <p className="mt-1 ">
              Refuerza el mensaje y atrae la atención.
            </p>
          </div>

          <div className="rounded-lg border-l-4 border-blue-500  p-4">
            <p className="font-bold text-blue-900">
              3. Información complementaria
            </p>
            <p className="mt-1 ">
              Presenta los detalles necesarios para comprender la propuesta.
            </p>
          </div>

          <div className="rounded-lg border-l-4 border-blue-300  p-4">
            <p className="font-bold text-blue-900">
              4. Datos de contacto
            </p>
            <p className="mt-1 ">
              Indican dónde y cómo obtener más información.
            </p>
          </div>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Composición visual
        </h3>

        <p className="mb-4 leading-relaxed ">
          Para lograr un diseño equilibrado, debemos considerar:
        </p>

        <ul className="list-disc space-y-2 pl-6 ">
          <li>
            <strong>Equilibrio:</strong> distribuir los elementos de forma
            armoniosa.
          </li>
          <li>
            <strong>Contraste:</strong> diferenciar los elementos importantes
            mediante colores, tamaños y formas.
          </li>
          <li>
            <strong>Alineación:</strong> mantener una organización visual
            coherente.
          </li>
          <li>
            <strong>Proximidad:</strong> agrupar los elementos relacionados
            entre sí.
          </li>
          <li>
            <strong>Espacio libre:</strong> evitar la saturación y facilitar
            la lectura.
          </li>
          <li>
            <strong>Unidad visual:</strong> mantener coherencia entre colores,
            tipografías e imágenes.
          </li>
        </ul>
      </section>

      {/* Tipografía y color */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          6. Tipografías y colores en afiches y carteles
        </h2>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Uso de tipografías
        </h3>

        <p className="mb-4 leading-relaxed ">
          En un afiche, los textos deben poder leerse con facilidad. El título
          necesita destacarse y la información secundaria debe conservar un
          tamaño suficiente para ser comprendida.
        </p>

        <ul className="list-disc space-y-2 pl-6 ">
          <li>Utilizar tipografías claras y legibles.</li>
          <li>Destacar el título mediante tamaño y peso.</li>
          <li>Evitar utilizar demasiadas fuentes diferentes.</li>
          <li>No utilizar textos extensos cuando se busca una lectura rápida.</li>
          <li>Comprobar la legibilidad a la distancia desde la que se observará el afiche.</li>
        </ul>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Selección de colores
        </h3>

        <p className="mb-4 leading-relaxed ">
          Los colores influyen en la percepción del mensaje y permiten
          destacar información. La elección debe considerar la identidad
          visual de la organización y el público destinatario.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-blue-200 p-4">
            <h4 className="font-bold text-blue-900">Contraste</h4>
            <p className="mt-1 ">
              Utilizar combinaciones que permitan distinguir claramente el
              texto del fondo.
            </p>
          </div>

          <div className="rounded-lg border border-blue-200 p-4">
            <h4 className="font-bold text-blue-900">Coherencia</h4>
            <p className="mt-1 ">
              Mantener una paleta de colores relacionada con la institución
              o la temática.
            </p>
          </div>

          <div className="rounded-lg border border-blue-200 p-4">
            <h4 className="font-bold text-blue-900">Moderación</h4>
            <p className="mt-1 ">
              Evitar utilizar demasiados colores que compitan por la atención.
            </p>
          </div>

          <div className="rounded-lg border border-blue-200 p-4">
            <h4 className="font-bold text-blue-900">Legibilidad</h4>
            <p className="mt-1 ">
              Comprobar que los textos puedan leerse cómodamente en el soporte
              final.
            </p>
          </div>
        </div>
      </section>

      {/* Formatos y tamaños */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          7. Formatos y tamaños de afiches y carteles
        </h2>

        <p className="mb-4 leading-relaxed ">
          El tamaño de la publicación depende de dónde se colocará y de la
          distancia desde la que se observará. No es lo mismo diseñar un
          cartel para una oficina que un afiche para una pared o un espacio
          amplio.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-200 p-3">Formato</th>
                <th className="border border-blue-200 p-3">Dimensiones</th>
                <th className="border border-blue-200 p-3">Uso posible</th>
              </tr>
            </thead>
            <tbody className="">
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A4</td>
                <td className="border border-blue-200 p-3">210 × 297 mm</td>
                <td className="border border-blue-200 p-3">
                  Avisos y carteles pequeños.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A3</td>
                <td className="border border-blue-200 p-3">297 × 420 mm</td>
                <td className="border border-blue-200 p-3">
                  Afiches para paredes y espacios interiores.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A2</td>
                <td className="border border-blue-200 p-3">420 × 594 mm</td>
                <td className="border border-blue-200 p-3">
                  Afiches de mayor tamaño.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A1</td>
                <td className="border border-blue-200 p-3">594 × 841 mm</td>
                <td className="border border-blue-200 p-3">
                  Carteles y comunicaciones de gran formato.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 leading-relaxed ">
          También podemos utilizar otros tamaños personalizados según las
          necesidades de impresión. Es importante configurar correctamente
          las dimensiones antes de comenzar el diseño para evitar problemas
          al adaptar el contenido.
        </p>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Orientación de página
        </h3>

        <ul className="list-disc space-y-2 pl-6 ">
          <li>
            <strong>Vertical:</strong> permite organizar el contenido de arriba
            hacia abajo y es frecuente en afiches.
          </li>
          <li>
            <strong>Horizontal:</strong> permite distribuir elementos a lo
            ancho y puede ser adecuada para carteles informativos.
          </li>
        </ul>
      </section>

      {/* Señalización */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          8. Diseño de carteles informativos y de señalización
        </h2>

        <p className="mb-4 leading-relaxed ">
          Los carteles informativos permiten comunicar indicaciones y orientar
          a las personas dentro de un espacio. En este tipo de publicaciones,
          la prioridad es que el mensaje se comprenda rápidamente.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Ejemplos de carteles institucionales
        </h3>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-blue-200  p-5 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-800 text-3xl text-white">
              i
            </div>
            <h4 className="mt-3 font-bold text-blue-900">
              INFORMACIÓN
            </h4>
            <p className="mt-1 text-sm ">
              Indica dónde consultar información.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200  p-5 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-700 text-3xl text-white">
              ✓
            </div>
            <h4 className="mt-3 font-bold text-blue-900">
              SALIDA
            </h4>
            <p className="mt-1 text-sm ">
              Identifica una vía de salida.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200  p-5 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-3xl font-bold text-gray-900">
              !
            </div>
            <h4 className="mt-3 font-bold text-blue-900">
              PRECAUCIÓN
            </h4>
            <p className="mt-1 text-sm ">
              Advierte sobre una situación que requiere atención.
            </p>
          </div>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Recomendaciones para su diseño
        </h3>

        <ul className="list-disc space-y-2 pl-6 ">
          <li>Utilizar mensajes breves y directos.</li>
          <li>Incorporar símbolos fáciles de reconocer.</li>
          <li>Seleccionar colores con suficiente contraste.</li>
          <li>Utilizar tamaños de letra adecuados a la distancia de lectura.</li>
          <li>Mantener una organización visual sencilla.</li>
        </ul>

        <p className="mt-4 leading-relaxed ">
          Cuando se diseñan carteles de seguridad o señalización reglamentaria,
          deben respetarse las normas y convenciones aplicables. No alcanza
          con elegir colores o símbolos por cuestiones estéticas.
        </p>
      </section>



      {/* Aplicación laboral */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          9. Aplicación en el ámbito laboral
        </h2>

        <p className="mb-4 leading-relaxed ">
          La creación de afiches y carteles forma parte de las tareas de
          comunicación de muchas organizaciones. Permite transmitir mensajes
          importantes sin necesidad de elaborar documentos extensos.
        </p>

        <ul className="list-disc space-y-3 pl-6 ">
          <li>
            Diseñar afiches para promocionar cursos y capacitaciones.
          </li>
          <li>
            Elaborar carteles para comunicar horarios de atención.
          </li>
          <li>
            Crear señalización para identificar oficinas y sectores.
          </li>
          <li>
            Diseñar publicaciones para anunciar reuniones y eventos.
          </li>
          <li>
            Preparar carteles informativos para comunicar procedimientos
            administrativos.
          </li>
          <li>
            Elaborar afiches para campañas institucionales y educativas.
          </li>
        </ul>
      </section>

      {/* Actividades */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          12. Actividades prácticas
        </h2>

        <div className="space-y-6">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 1: Análisis de afiches y carteles
            </h3>

            <p className="mb-3 ">
              Buscá tres ejemplos de afiches y dos ejemplos de carteles
              informativos en Internet o en espacios públicos.
            </p>

            <ul className="list-disc space-y-2 pl-6 ">
              <li>Identificá el objetivo de cada publicación.</li>
              <li>Reconocé el mensaje principal.</li>
              <li>Identificá los elementos gráficos utilizados.</li>
              <li>Indicá cuál es el público destinatario.</li>
              <li>Explicá qué diferencias encontrás entre los afiches y los carteles.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 2: Planificación de un afiche
            </h3>

            <p className="mb-3 ">
              Una institución necesita comunicar la realización de una
              jornada de capacitación.
            </p>

            <ul className="list-disc space-y-2 pl-6 ">
              <li>Definí el objetivo del afiche.</li>
              <li>Identificá el público destinatario.</li>
              <li>Redactá un mensaje principal.</li>
              <li>Organizá la información complementaria.</li>
              <li>Seleccioná una imagen adecuada.</li>
              <li>Proponé una combinación de colores y tipografías.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 3: Diseño de un afiche publicitario
            </h3>

            <p className="mb-3 ">
              Utilizando Canva, Word, Publisher u otra aplicación disponible,
              diseñá un afiche para promocionar un curso de formación profesional.
            </p>

            <ul className="list-disc space-y-2 pl-6 ">
              <li>Configurá una página A3 en orientación vertical.</li>
              <li>Incorporá el logotipo de la institución.</li>
              <li>Agregá un título principal destacado.</li>
              <li>Insertá una imagen relacionada con el curso.</li>
              <li>Incluí una descripción breve y datos de contacto.</li>
              <li>Aplicá criterios de jerarquía visual y contraste.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 4: Diseño de carteles informativos
            </h3>

            <p className="mb-3 ">
              Una oficina necesita señalizar diferentes sectores para
              orientar a las personas que ingresan al establecimiento.
            </p>

            <p className="mb-2 ">
              Diseñá tres carteles diferentes:
            </p>

            <ul className="mb-3 list-disc space-y-2 pl-6 ">
              <li>Recepción.</li>
              <li>Administración.</li>
              <li>Sala de espera.</li>
            </ul>

            <p className="mb-2 ">
              Cada cartel deberá incluir:
            </p>

            <ul className="list-disc space-y-2 pl-6 ">
              <li>Un título claro y visible.</li>
              <li>Un ícono o símbolo relacionado con el sector.</li>
              <li>Colores coherentes entre las tres publicaciones.</li>
              <li>Una distribución sencilla y legible.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 5: Revisión y mejora del diseño
            </h3>

            <p className="mb-3 ">
              Revisá el afiche realizado en la Actividad 3 y analizá su
              presentación.
            </p>

            <ul className="list-disc space-y-2 pl-6 ">
              <li>Comprobá si el mensaje principal se reconoce rápidamente.</li>
              <li>Verificá que los textos puedan leerse a distancia.</li>
              <li>Revisá la calidad de las imágenes.</li>
              <li>Analizá el equilibrio y la distribución de los elementos.</li>
              <li>Corregí los errores detectados.</li>
              <li>Exportá la versión final en PDF.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Integradora */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          13. Actividad integradora: Campaña gráfica institucional
        </h2>

        <div className="rounded-xl border border-blue-300  p-6">
          <p className="mb-4 leading-relaxed ">
            El CFP 655 necesita mejorar la comunicación visual dentro de
            sus instalaciones y promocionar su propuesta de formación
            profesional. Para ello, deberás elaborar una pequeña campaña
            gráfica que incluya un afiche publicitario y carteles informativos.
          </p>

          <h3 className="mb-3 font-bold text-blue-900">
            Consigna
          </h3>

          <p className="mb-4 ">
            Elaborá los siguientes materiales utilizando una aplicación
            de diseño:
          </p>

          <div className="mb-5 space-y-4">
            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 1: Afiche de difusión
              </h4>
              <p className="mt-2 ">
                Diseñá un afiche A3 para promocionar los cursos de formación
                profesional. Debe incluir el nombre de la institución,
                mensaje principal, imagen destacada, información de la
                propuesta educativa y datos de contacto.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 2: Carteles institucionales
              </h4>
              <p className="mt-2 ">
                Diseñá tres carteles informativos para identificar sectores
                de la institución. Cada uno debe tener un título, un símbolo
                o ícono y una identidad visual coherente con el afiche.
              </p>
            </div>
          </div>

          <h3 className="mb-3 font-bold text-blue-900">
            Requisitos técnicos
          </h3>

          <ul className="mb-5 list-disc space-y-2 pl-6 ">
            <li>Configurar correctamente el tamaño de cada publicación.</li>
            <li>Utilizar imágenes de buena calidad.</li>
            <li>Aplicar una jerarquía visual clara.</li>
            <li>Mantener coherencia en colores y tipografías.</li>
            <li>Utilizar textos breves y legibles.</li>
            <li>Incorporar recursos gráficos adecuados.</li>
            <li>Revisar la ortografía y la información presentada.</li>
            <li>Exportar todos los materiales en formato PDF.</li>
          </ul>

          <h3 className="mb-3 font-bold text-blue-900">
            Entrega
          </h3>

          <p className="mb-5 ">
            Presentá el afiche y los tres carteles en archivos PDF separados.
            Conservá también los archivos editables para realizar futuras
            modificaciones.
          </p>

          <h3 className="mb-3 font-bold text-blue-900">
            Criterios de evaluación
          </h3>

          <ul className="list-disc space-y-2 pl-6 ">
            <li>Planificación y claridad del mensaje.</li>
            <li>Selección adecuada del formato y tamaño.</li>
            <li>Jerarquía visual y composición.</li>
            <li>Uso correcto de imágenes, íconos y tipografías.</li>
            <li>Legibilidad de los textos.</li>
            <li>Coherencia visual entre las publicaciones.</li>
            <li>Correcta preparación y exportación de los archivos.</li>
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="rounded-xl border border-blue-200  p-6">
        <h2 className="mb-4 text-2xl font-bold text-blue-900">
          Para recordar
        </h2>

        <p className="leading-relaxed ">
          Los afiches y carteles permiten comunicar información de manera
          directa y visual. Para diseñarlos correctamente es necesario
          definir el objetivo, seleccionar un formato adecuado, destacar
          el mensaje principal y organizar los elementos gráficos. Una buena
          publicación debe captar la atención, facilitar la lectura y
          transmitir información precisa.
        </p>
      </section>
    </div>
  );
}
