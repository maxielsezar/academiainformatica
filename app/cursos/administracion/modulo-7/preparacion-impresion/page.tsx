export default function PreparacionImpresionPage() {
  return (
    <div className="space-y-14">
      {/* Encabezado */}
      <section>
        <h1 className="mb-6 text-3xl font-bold text-blue-900">
          Preparación e impresión de publicaciones
        </h1>

        <p className="text-lg leading-relaxed">
          Una vez finalizado el diseño de una publicación gráfica, es necesario
          preparar el archivo para su impresión o distribución digital.
          Este proceso permite comprobar que los textos, las imágenes, los
          colores y la distribución de los elementos se reproduzcan
          correctamente en el soporte elegido.
        </p>

        <p className="mt-4 leading-relaxed">
          En esta clase aprenderemos a configurar los documentos para imprimir,
          seleccionar tamaños de papel, revisar márgenes, comprender la
          resolución de las imágenes, utilizar la vista previa y exportar
          publicaciones en formatos adecuados para su entrega.
        </p>
      </section>

      {/* Preparación */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          1. ¿Qué significa preparar una publicación para impresión?
        </h2>

        <p className="mb-4 leading-relaxed">
          Preparar una publicación para impresión consiste en revisar y
          configurar el documento para que pueda reproducirse correctamente
          en papel. No alcanza con que el diseño se vea bien en la pantalla:
          también debemos considerar el tamaño final, los márgenes, la calidad
          de las imágenes y las características de la impresora.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Publicación digital
            </h3>

            <p className="mb-3">
              Está destinada a visualizarse en computadoras, celulares
              u otros dispositivos.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Se distribuye mediante Internet o correo electrónico.</li>
              <li>Puede incluir enlaces y elementos interactivos.</li>
              <li>Se utiliza frecuentemente el formato PDF.</li>
              <li>Se busca facilitar la lectura en pantalla.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              Publicación impresa
            </h3>

            <p className="mb-3">
              Está destinada a reproducirse sobre papel u otro soporte físico.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Requiere configurar el tamaño del papel.</li>
              <li>Debe considerar los márgenes de impresión.</li>
              <li>Necesita imágenes con resolución suficiente.</li>
              <li>Debe revisarse antes de enviar a imprimir.</li>
            </ul>
          </div>
        </div>

        <p className="mt-5 leading-relaxed">
          Una misma publicación puede prepararse para ambos destinos. Sin
          embargo, es importante revisar las configuraciones específicas
          antes de generar cada versión.
        </p>
      </section>

      {/* Tamaños */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          2. Tamaños de papel y formatos de impresión
        </h2>

        <p className="mb-4 leading-relaxed">
          El tamaño del papel determina las dimensiones físicas de la
          publicación. Debemos seleccionarlo según el tipo de material que
          estamos diseñando y el equipo de impresión disponible.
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
            <tbody>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A4</td>
                <td className="border border-blue-200 p-3">210 × 297 mm</td>
                <td className="border border-blue-200 p-3">
                  Informes, documentos y volantes.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A5</td>
                <td className="border border-blue-200 p-3">148 × 210 mm</td>
                <td className="border border-blue-200 p-3">
                  Folletos pequeños y publicaciones.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A3</td>
                <td className="border border-blue-200 p-3">297 × 420 mm</td>
                <td className="border border-blue-200 p-3">
                  Afiches y carteles.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A2</td>
                <td className="border border-blue-200 p-3">420 × 594 mm</td>
                <td className="border border-blue-200 p-3">
                  Afiches de gran tamaño.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">A1</td>
                <td className="border border-blue-200 p-3">594 × 841 mm</td>
                <td className="border border-blue-200 p-3">
                  Carteles y publicaciones de gran formato.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Orientación del papel
        </h3>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 p-5">
            <div className="mx-auto flex h-36 w-24 items-center justify-center rounded border-2 border-blue-500 bg-blue-50">
              <span className="text-sm font-semibold text-blue-900">
                A4
              </span>
            </div>
            <h4 className="mt-3 text-center font-bold text-blue-900">
              Vertical
            </h4>
            <p className="mt-2 text-center">
              El alto de la página es mayor que su ancho. Se utiliza
              frecuentemente en informes y documentos.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <div className="mx-auto flex h-24 w-36 items-center justify-center rounded border-2 border-blue-500 bg-blue-50">
              <span className="text-sm font-semibold text-blue-900">
                A4
              </span>
            </div>
            <h4 className="mt-3 text-center font-bold text-blue-900">
              Horizontal
            </h4>
            <p className="mt-2 text-center">
              El ancho de la página es mayor que su alto. Puede utilizarse
              en folletos, presentaciones y tablas extensas.
            </p>
          </div>
        </div>

        <p className="mt-4 leading-relaxed">
          Es importante configurar el tamaño y la orientación antes de
          comenzar el diseño. Si cambiamos estas opciones al finalizar,
          algunos elementos pueden desplazarse o quedar fuera de los límites
          de la página.
        </p>
      </section>

      {/* Márgenes y sangrado */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          3. Márgenes, área de impresión y sangrado
        </h2>

        <p className="mb-4 leading-relaxed">
          Los márgenes son los espacios que se dejan entre el contenido y
          los bordes de la página. Permiten evitar que los textos y otros
          elementos importantes queden demasiado cerca del límite del papel.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Tipos de márgenes
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Superior:</strong> espacio entre el borde superior y
            el contenido.
          </li>
          <li>
            <strong>Inferior:</strong> espacio entre el contenido y el
            borde inferior.
          </li>
          <li>
            <strong>Izquierdo:</strong> espacio entre el borde izquierdo
            y el contenido.
          </li>
          <li>
            <strong>Derecho:</strong> espacio entre el borde derecho y
            el contenido.
          </li>
        </ul>

        <div className="mx-auto mt-6 max-w-sm rounded-xl border border-blue-200 p-5">
          <h3 className="mb-4 text-center font-bold text-blue-900">
            Ejemplo de márgenes
          </h3>

          <div className="relative mx-auto flex h-64 w-48 items-center justify-center border-2 border-blue-500 bg-blue-50">
            <div className="flex h-48 w-32 flex-col items-center justify-center border-2 border-dashed border-blue-700 bg-white p-3 text-center">
              <p className="text-sm font-bold text-blue-900">
                Área de contenido
              </p>
              <p className="mt-2 text-xs">
                Textos e imágenes
              </p>
            </div>
            <span className="absolute -top-5 text-xs font-semibold text-blue-900">
              Margen superior
            </span>
            <span className="absolute -bottom-5 text-xs font-semibold text-blue-900">
              Margen inferior
            </span>
            <span className="absolute -left-3 -translate-x-full text-xs font-semibold text-blue-900">
              Izquierdo
            </span>
            <span className="absolute -right-3 translate-x-full text-xs font-semibold text-blue-900">
              Derecho
            </span>
          </div>

          <p className="mt-8 text-sm">
            Esquema ilustrativo de una página con márgenes y área de contenido.
          </p>
        </div>

        <h3 className="mb-3 mt-8 text-xl font-semibold text-blue-900">
          Área segura de impresión
        </h3>

        <p className="mb-4 leading-relaxed">
          Es la zona interior de la página donde conviene ubicar los textos,
          logotipos y elementos que no deben cortarse. Su tamaño depende
          de las características del equipo de impresión y del tipo de trabajo.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          ¿Qué es el sangrado?
        </h3>

        <p className="mb-4 leading-relaxed">
          El sangrado es una extensión del diseño más allá del borde final
          de corte. Se utiliza cuando una imagen o un fondo debe llegar
          hasta el límite de la publicación sin dejar bordes blancos
          involuntarios.
        </p>

        <div className="rounded-xl border border-blue-200 p-5">
          <h4 className="mb-3 font-bold text-blue-900">
            Ejemplo de uso del sangrado
          </h4>

          <div className="mx-auto max-w-xs border-2 border-dashed border-red-500 bg-blue-700 p-3">
            <div className="border border-white bg-blue-800 p-5 text-center text-white">
              <p className="font-bold">Diseño de publicación</p>
              <p className="mt-2 text-sm">
                El fondo azul continúa hasta el borde de corte.
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm">
            El área exterior al tamaño final permite compensar pequeñas
            variaciones durante el corte. El sangrado se configura según
            las indicaciones de la imprenta.
          </p>
        </div>

        <p className="mt-4 leading-relaxed">
          No todas las impresoras domésticas permiten imprimir hasta el
          borde del papel. Por eso, cuando se necesita una publicación
          sin márgenes blancos, puede ser necesario recurrir a un servicio
          de impresión que realice el corte final.
        </p>
      </section>

      {/* Resolución */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          4. Resolución y calidad de las imágenes
        </h2>

        <p className="mb-4 leading-relaxed">
          La resolución indica el nivel de detalle de una imagen. Cuando
          una fotografía tiene una resolución insuficiente para el tamaño
          en el que se imprimirá, puede verse pixelada o poco definida.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          ¿Qué significa DPI y PPI?
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>PPI (píxeles por pulgada):</strong> describe la cantidad
            de píxeles que se distribuyen en una pulgada de imagen.
          </li>
          <li>
            <strong>DPI (puntos por pulgada):</strong> describe la cantidad
            de puntos que un dispositivo de impresión puede producir
            por pulgada.
          </li>
        </ul>

        <p className="mt-4 leading-relaxed">
          Aunque suelen utilizarse como términos relacionados, no representan
          exactamente lo mismo. La resolución de la imagen y las características
          de la impresora son factores diferentes que influyen en el resultado.
        </p>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Resolución orientativa para imágenes
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-200 p-3">Resolución</th>
                <th className="border border-blue-200 p-3">Uso posible</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  72 PPI
                </td>
                <td className="border border-blue-200 p-3">
                  Referencia habitual para imágenes destinadas a pantalla.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  150 PPI
                </td>
                <td className="border border-blue-200 p-3">
                  Algunos trabajos de impresión de gran formato o visualización
                  a mayor distancia.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  300 PPI
                </td>
                <td className="border border-blue-200 p-3">
                  Referencia habitual para fotografías y publicaciones
                  impresas observadas de cerca.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 leading-relaxed">
          Estos valores son orientativos. La resolución necesaria depende
          del tamaño de impresión, la distancia de observación, el tipo de
          imagen y las indicaciones del servicio de impresión.
        </p>

        <div className="mt-5 rounded-xl border border-blue-200 p-5">
          <h3 className="mb-3 font-bold text-blue-900">
            Recomendaciones para conservar la calidad
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li>Utilizar imágenes originales de buena calidad.</li>
            <li>Evitar ampliar excesivamente imágenes pequeñas.</li>
            <li>Comprobar la nitidez antes de imprimir.</li>
            <li>Conservar las proporciones al cambiar el tamaño.</li>
            <li>Utilizar gráficos vectoriales cuando resulte conveniente.</li>
          </ul>
        </div>
      </section>

      {/* Color */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          5. Modos de color para impresión y pantalla
        </h2>

        <p className="mb-4 leading-relaxed">
          Los colores que vemos en una pantalla se producen de una manera
          diferente a los colores que se reproducen mediante tintas en papel.
          Por eso, una publicación puede presentar pequeñas diferencias
          entre su apariencia digital y el resultado impreso.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              RGB
            </h3>

            <p className="mb-4">
              Es un modelo de color basado en la combinación de luz roja,
              verde y azul. Se utiliza en pantallas y dispositivos digitales.
            </p>

            <div className="grid grid-cols-3 gap-2">
              <div className="flex h-16 items-center justify-center rounded bg-red-600 text-sm font-bold text-white">
                R
              </div>
              <div className="flex h-16 items-center justify-center rounded bg-green-600 text-sm font-bold text-white">
                G
              </div>
              <div className="flex h-16 items-center justify-center rounded bg-blue-600 text-sm font-bold text-white">
                B
              </div>
            </div>
            <p className="mt-3 text-sm">
              Rojo, verde y azul.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 text-xl font-bold text-blue-900">
              CMYK
            </h3>

            <p className="mb-4">
              Es un modelo de color utilizado en impresión mediante la
              combinación de tintas cian, magenta, amarillo y negro.
            </p>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex h-16 items-center justify-center rounded bg-cyan-500 text-sm font-bold text-white">
                C
              </div>
              <div className="flex h-16 items-center justify-center rounded bg-fuchsia-600 text-sm font-bold text-white">
                M
              </div>
              <div className="flex h-16 items-center justify-center rounded bg-yellow-400 text-sm font-bold text-gray-900">
                Y
              </div>
              <div className="flex h-16 items-center justify-center rounded bg-black text-sm font-bold text-white">
                K
              </div>
            </div>
            <p className="mt-3 text-sm">
              Cian, magenta, amarillo y negro.
            </p>
          </div>
        </div>

        <p className="mt-5 leading-relaxed">
          Cuando una publicación se destina a una imprenta, debemos consultar
          qué perfil o modo de color solicita el establecimiento. Algunas
          aplicaciones permiten trabajar directamente en CMYK, mientras que
          otras convierten los colores durante la exportación o el proceso
          de impresión.
        </p>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Recomendaciones
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>Comprobar los colores antes de imprimir.</li>
          <li>Evitar combinaciones con poco contraste.</li>
          <li>Consultar los requisitos de la imprenta.</li>
          <li>Realizar una prueba de impresión cuando sea posible.</li>
          <li>No suponer que los colores de pantalla serán idénticos en papel.</li>
        </ul>
      </section>

      {/* Formatos de archivo */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          6. Formatos de archivo para impresión
        </h2>

        <p className="mb-4 leading-relaxed">
          Al finalizar el diseño, debemos seleccionar un formato de archivo
          adecuado para guardar y compartir la publicación. Algunos formatos
          permiten conservar la edición, mientras que otros facilitan la
          impresión y distribución.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-200 p-3">Formato</th>
                <th className="border border-blue-200 p-3">Características</th>
                <th className="border border-blue-200 p-3">Uso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  PDF
                </td>
                <td className="border border-blue-200 p-3">
                  Conserva la distribución del documento.
                </td>
                <td className="border border-blue-200 p-3">
                  Impresión y distribución digital.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  JPG
                </td>
                <td className="border border-blue-200 p-3">
                  Imagen comprimida que puede perder calidad.
                </td>
                <td className="border border-blue-200 p-3">
                  Fotografías y publicaciones como imagen.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  PNG
                </td>
                <td className="border border-blue-200 p-3">
                  Imagen que admite transparencia.
                </td>
                <td className="border border-blue-200 p-3">
                  Logotipos y gráficos.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  SVG
                </td>
                <td className="border border-blue-200 p-3">
                  Gráfico vectorial escalable.
                </td>
                <td className="border border-blue-200 p-3">
                  Logotipos, íconos e ilustraciones.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  DOCX
                </td>
                <td className="border border-blue-200 p-3">
                  Documento editable de Word.
                </td>
                <td className="border border-blue-200 p-3">
                  Edición y actualización de informes.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          ¿Por qué utilizar PDF?
        </h3>

        <p className="mb-4 leading-relaxed">
          El PDF es uno de los formatos más utilizados para entregar
          publicaciones terminadas porque permite conservar la composición
          de las páginas, las imágenes y la distribución de los elementos.
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>Facilita compartir documentos.</li>
          <li>Permite visualizar el contenido en distintos dispositivos.</li>
          <li>Puede conservar fuentes y recursos incorporados.</li>
          <li>Facilita la impresión de documentos de varias páginas.</li>
          <li>Puede configurarse para trabajos de impresión profesional.</li>
        </ul>

        <p className="mt-4 leading-relaxed">
          Para trabajos profesionales, debemos consultar si la imprenta
          solicita PDF con fuentes incrustadas, sangrado, marcas de corte
          o un perfil de color específico.
        </p>
      </section>

      {/* Vista previa */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          7. Vista previa y revisión antes de imprimir
        </h2>

        <p className="mb-4 leading-relaxed">
          La vista previa de impresión permite observar cómo quedará el
          documento en papel antes de enviarlo a la impresora. Es una etapa
          fundamental para detectar errores de distribución y configuración.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          ¿Qué debemos revisar?
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>Que el tamaño de papel sea el correcto.</li>
          <li>Que la orientación coincida con el diseño.</li>
          <li>Que los márgenes sean adecuados.</li>
          <li>Que ningún texto o imagen quede cortado.</li>
          <li>Que las páginas estén completas y ordenadas.</li>
          <li>Que los colores y las imágenes se visualicen correctamente.</li>
          <li>Que no existan páginas en blanco innecesarias.</li>
          <li>Que la cantidad de copias sea la solicitada.</li>
        </ul>

        <div className="mt-5 rounded-xl border border-blue-200 p-5">
          <h3 className="mb-3 font-bold text-blue-900">
            Ejemplo: configuración de impresión
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3">
              <span className="font-semibold text-blue-900">Impresora</span>
              <span className="text-sm">Impresora disponible</span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3">
              <span className="font-semibold text-blue-900">Papel</span>
              <span className="text-sm">A4</span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3">
              <span className="font-semibold text-blue-900">Orientación</span>
              <span className="text-sm">Vertical</span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3">
              <span className="font-semibold text-blue-900">Páginas</span>
              <span className="text-sm">Todas</span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3">
              <span className="font-semibold text-blue-900">Copias</span>
              <span className="text-sm">1</span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3">
              <span className="font-semibold text-blue-900">Impresión</span>
              <span className="text-sm">Una cara</span>
            </div>
          </div>

          <p className="mt-4 text-sm">
            Ejemplo de opciones habituales que pueden aparecer en el cuadro
            de impresión. Su disponibilidad depende de la impresora y
            de la aplicación utilizada.
          </p>
        </div>
      </section>

      {/* Configuración */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          8. Configuración de impresión en diferentes aplicaciones
        </h2>

        <p className="mb-4 leading-relaxed">
          Las aplicaciones de diseño y edición ofrecen herramientas para
          preparar los documentos. Aunque sus interfaces son diferentes,
          generalmente permiten seleccionar impresora, papel, orientación,
          páginas y cantidad de copias.
        </p>

        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Microsoft Word
            </h3>
            <ol className="mt-2 list-inside list-decimal space-y-2">
              <li>Abrir el documento.</li>
              <li>Ingresar en el menú Archivo.</li>
              <li>Seleccionar Imprimir.</li>
              <li>Elegir la impresora.</li>
              <li>Configurar el papel, la orientación y las páginas.</li>
              <li>Revisar la vista previa.</li>
              <li>Seleccionar Imprimir.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Canva
            </h3>
            <ol className="mt-2 list-inside list-decimal space-y-2">
              <li>Abrir el diseño terminado.</li>
              <li>Seleccionar la opción de compartir o descargar.</li>
              <li>Elegir PDF para impresión cuando esté disponible.</li>
              <li>Configurar las opciones de exportación necesarias.</li>
              <li>Descargar el archivo.</li>
              <li>Revisar el PDF antes de enviarlo a imprimir.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="font-bold text-blue-900">
              Microsoft Publisher
            </h3>
            <ol className="mt-2 list-inside list-decimal space-y-2">
              <li>Abrir la publicación.</li>
              <li>Revisar el tamaño y la orientación de página.</li>
              <li>Ingresar en Archivo e Imprimir para revisar la configuración.</li>
              <li>Seleccionar las opciones de impresión necesarias.</li>
              <li>Utilizar la vista previa.</li>
              <li>Imprimir o exportar la publicación en PDF.</li>
            </ol>
          </div>
        </div>

        <p className="mt-4 leading-relaxed">
          Las opciones y los nombres de los menús pueden variar según la
          versión de la aplicación. Siempre debemos comprobar la configuración
          disponible en el equipo que estamos utilizando.
        </p>
      </section>

      {/* Impresión */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          9. Tipos de impresión y características del papel
        </h2>

        <p className="mb-4 leading-relaxed">
          El resultado final también depende del tipo de impresora, la tinta
          o el tóner y el papel utilizado. Antes de imprimir una publicación,
          debemos considerar dónde se utilizará y qué calidad necesitamos.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Tipos de impresoras
        </h3>

        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">
              Impresoras de inyección de tinta
            </h4>
            <p className="mt-2">
              Utilizan pequeñas gotas de tinta para formar textos e imágenes.
              Son habituales en hogares y oficinas y pueden ofrecer buenos
              resultados en fotografías y publicaciones a color.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">
              Impresoras láser
            </h4>
            <p className="mt-2">
              Utilizan tóner y un proceso de impresión electrofotográfico.
              Son frecuentes en oficinas por su velocidad y rendimiento
              en documentos.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h4 className="font-bold text-blue-900">
              Impresoras de gran formato
            </h4>
            <p className="mt-2">
              Permiten imprimir publicaciones de dimensiones mayores,
              como afiches, carteles, planos y material publicitario.
            </p>
          </div>
        </div>

        <h3 className="mb-3 mt-6 text-xl font-semibold text-blue-900">
          Tipos de papel
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-200 p-3">Papel</th>
                <th className="border border-blue-200 p-3">Características</th>
                <th className="border border-blue-200 p-3">Uso posible</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  Obra
                </td>
                <td className="border border-blue-200 p-3">
                  Superficie sin brillo.
                </td>
                <td className="border border-blue-200 p-3">
                  Informes y documentos.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  Ilustración
                </td>
                <td className="border border-blue-200 p-3">
                  Superficie recubierta, disponible en distintos acabados.
                </td>
                <td className="border border-blue-200 p-3">
                  Folletos y publicaciones gráficas.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  Fotográfico
                </td>
                <td className="border border-blue-200 p-3">
                  Diseñado para reproducir imágenes con detalle.
                </td>
                <td className="border border-blue-200 p-3">
                  Fotografías y piezas visuales.
                </td>
              </tr>
              <tr>
                <td className="border border-blue-200 p-3 font-semibold">
                  Cartulina
                </td>
                <td className="border border-blue-200 p-3">
                  Mayor rigidez y gramaje.
                </td>
                <td className="border border-blue-200 p-3">
                  Tarjetas, tapas y carteles pequeños.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 leading-relaxed">
          El gramaje expresa el peso del papel por metro cuadrado y se
          mide en g/m². En general, un mayor gramaje suele corresponder
          a un papel más pesado y rígido, aunque el acabado y el tipo
          de material también influyen en sus características.
        </p>
      </section>

      {/* Distribución y costos */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          10. Impresión, distribución y control de costos
        </h2>

        <p className="mb-4 leading-relaxed">
          En el ámbito laboral, preparar una publicación también implica
          organizar su reproducción y distribución. Antes de imprimir
          muchas copias, es conveniente revisar los costos y comprobar
          que el resultado sea el esperado.
        </p>

        <h3 className="mb-3 text-xl font-semibold text-blue-900">
          Aspectos que debemos considerar
        </h3>

        <ul className="list-disc space-y-2 pl-6">
          <li>Cantidad de ejemplares necesarios.</li>
          <li>Tamaño y tipo de papel.</li>
          <li>Impresión en color o blanco y negro.</li>
          <li>Impresión de una cara o doble faz.</li>
          <li>Tipo de impresora o servicio de impresión.</li>
          <li>Terminaciones, plegado, encuadernación o corte.</li>
          <li>Costos de materiales y reproducción.</li>
          <li>Forma de distribución de las publicaciones.</li>
        </ul>

        <div className="mt-5 rounded-xl border border-blue-200 p-5">
          <h3 className="mb-3 font-bold text-blue-900">
            Ejemplo: cálculo del costo de impresión
          </h3>

          <p className="mb-3">
            Una institución necesita imprimir 100 volantes. El servicio
            de impresión tiene un costo de $150 por ejemplar.
          </p>

          <div className="space-y-3">
            <div className="flex justify-between rounded-lg bg-blue-100 p-3 text-blue-900">
              <span>Cantidad de volantes</span>
              <strong>100</strong>
            </div>
            <div className="flex justify-between rounded-lg bg-blue-100 p-3 text-blue-900">
              <span>Costo por unidad</span>
              <strong>$150</strong>
            </div>
            <div className="flex justify-between rounded-lg bg-blue-100 p-3 text-blue-900">
              <span className="font-bold">Costo total</span>
              <strong>$15.000</strong>
            </div>
          </div>

          <p className="mt-3 text-sm">
            Ejemplo didáctico con valores hipotéticos. El costo real depende
            del proveedor, el papel y las características del trabajo.
          </p>
        </div>

        <p className="mt-4 leading-relaxed">
          También debemos considerar si resulta conveniente imprimir todos
          los ejemplares en la institución o contratar un servicio externo,
          especialmente cuando se necesitan grandes formatos o terminaciones
          especiales.
        </p>
      </section>

      {/* Aplicación laboral */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          11. Aplicación en el ámbito laboral
        </h2>

        <p className="mb-4 leading-relaxed">
          La preparación e impresión de publicaciones es una tarea habitual
          en oficinas, instituciones educativas, comercios y organizaciones.
          Permite entregar materiales correctamente presentados y adaptados
          a las necesidades de cada actividad.
        </p>

        <ul className="list-disc space-y-3 pl-6">
          <li>Preparar informes institucionales para su distribución.</li>
          <li>Exportar folletos y volantes para campañas de difusión.</li>
          <li>Configurar afiches para imprimir en diferentes tamaños.</li>
          <li>Preparar carteles para señalización de oficinas.</li>
          <li>Controlar la calidad de los documentos antes de imprimir.</li>
          <li>Organizar cantidades, materiales y costos de impresión.</li>
          <li>Guardar archivos editables para futuras actualizaciones.</li>
          <li>Generar archivos PDF para compartir por medios digitales.</li>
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
              Actividad 1: Selección de formatos de impresión
            </h3>

            <p className="mb-3">
              Una institución necesita preparar diferentes publicaciones
              para comunicar sus actividades.
            </p>

            <p className="mb-2">
              Indicá qué tamaño de papel utilizarías en cada caso y justificá
              tu elección:
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Un informe institucional de varias páginas.</li>
              <li>Un volante para promocionar un curso.</li>
              <li>Un afiche para colocar en una pared.</li>
              <li>Un cartel para identificar una oficina.</li>
              <li>Un folleto plegable de difusión.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 2: Configuración de página y márgenes
            </h3>

            <p className="mb-3">
              Abrí un documento de Word y prepará una página destinada
              a un informe institucional.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Configurá el tamaño A4.</li>
              <li>Seleccioná la orientación vertical.</li>
              <li>Establecé márgenes de 2,5 cm.</li>
              <li>Incorporá un título y dos subtítulos.</li>
              <li>Agregá una imagen dentro del área de contenido.</li>
              <li>Revisá que ningún elemento quede fuera de los márgenes.</li>
              <li>Observá el resultado en la vista previa.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 3: Preparación de un afiche para impresión
            </h3>

            <p className="mb-3">
              Utilizá el afiche institucional realizado en las actividades
              anteriores y preparalo para su impresión.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Verificá que el tamaño sea A3.</li>
              <li>Comprobá la orientación de la página.</li>
              <li>Revisá la calidad de las imágenes.</li>
              <li>Comprobá que los textos no estén demasiado cerca de los bordes.</li>
              <li>Verificá los colores y el contraste.</li>
              <li>Exportá el archivo en PDF.</li>
              <li>Abrí el PDF y revisá el resultado final.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 4: Configuración y vista previa de impresión
            </h3>

            <p className="mb-3">
              Abrí un documento de varias páginas y preparalo para imprimir
              utilizando las opciones disponibles en la aplicación.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Seleccioná la impresora disponible.</li>
              <li>Configurá el papel A4.</li>
              <li>Seleccioná la orientación adecuada.</li>
              <li>Indicá qué páginas se imprimirán.</li>
              <li>Configurá la cantidad de copias.</li>
              <li>Verificá la opción de impresión doble faz si está disponible.</li>
              <li>Revisá todas las páginas en la vista previa.</li>
              <li>Identificá posibles errores antes de imprimir.</li>
            </ul>

            <p className="mt-3 text-sm">
              No es necesario realizar una impresión física si no se dispone
              de una impresora. Se evaluará la correcta configuración y
              revisión de las opciones.
            </p>
          </div>

          <div className="rounded-xl border border-blue-200 p-5">
            <h3 className="mb-3 font-bold text-blue-900">
              Actividad 5: Cálculo de costos de impresión
            </h3>

            <p className="mb-3">
              Una institución necesita imprimir 150 folletos. El proveedor
              ofrece un precio de $180 por ejemplar.
            </p>

            <ul className="list-disc space-y-2 pl-6">
              <li>Calculá el costo total de impresión.</li>
              <li>Repetí el cálculo para 200 ejemplares.</li>
              <li>Calculá cuánto costaría imprimir 300 ejemplares.</li>
              <li>Organizá los resultados en una tabla de Excel.</li>
              <li>Aplicá formato de moneda a los valores.</li>
              <li>Explicá por qué es importante conocer el costo antes
                de realizar un pedido.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Integradora */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-blue-800">
          13. Actividad integradora: Preparación de una campaña gráfica para impresión
        </h2>

        <div className="rounded-xl border border-blue-300 p-6">
          <p className="mb-4 leading-relaxed">
            El CFP 655 necesita preparar los materiales gráficos diseñados
            durante el módulo para utilizarlos en la difusión de sus cursos
            y en la comunicación dentro de la institución.
          </p>

          <p className="mb-4 leading-relaxed">
            Deberás revisar, configurar y preparar las publicaciones para
            su impresión y distribución digital, verificando que cada archivo
            cumpla con los requisitos técnicos correspondientes.
          </p>

          <h3 className="mb-3 font-bold text-blue-900">
            Consigna
          </h3>

          <p className="mb-4">
            Prepará los siguientes materiales gráficos:
          </p>

          <div className="mb-5 space-y-4">
            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 1: Volante de difusión
              </h4>
              <p className="mt-2">
                Prepará el volante de inscripción a los cursos en tamaño A5.
                Revisá la distribución, los textos, las imágenes y los márgenes.
                Exportá el archivo en PDF.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 2: Afiche institucional
              </h4>
              <p className="mt-2">
                Prepará el afiche diseñado anteriormente en tamaño A3.
                Comprobá la calidad de las imágenes, los colores y la
                legibilidad de los textos.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 3: Informe institucional
              </h4>
              <p className="mt-2">
                Revisá el informe anual elaborado en la actividad anterior.
                Comprobá la paginación, los márgenes, las tablas, los gráficos
                y la ubicación de las fotografías. Exportá el documento en PDF.
              </p>
            </div>

            <div className="rounded-lg p-4">
              <h4 className="font-bold text-blue-900">
                Producto 4: Carteles informativos
              </h4>
              <p className="mt-2">
                Prepará los carteles de señalización institucional. Verificá
                su tamaño, legibilidad, contraste y calidad de los elementos
                gráficos.
              </p>
            </div>
          </div>

          <h3 className="mb-3 font-bold text-blue-900">
            Requisitos técnicos
          </h3>

          <ul className="mb-5 list-disc space-y-2 pl-6">
            <li>Configurar el tamaño de página correspondiente a cada publicación.</li>
            <li>Verificar la orientación y los márgenes.</li>
            <li>Comprobar la calidad de las imágenes.</li>
            <li>Revisar los colores y la legibilidad.</li>
            <li>Controlar que los elementos no queden cortados.</li>
            <li>Consultar los requisitos de sangrado cuando corresponda.</li>
            <li>Utilizar el formato de archivo adecuado.</li>
            <li>Revisar cada documento mediante la vista previa.</li>
            <li>Exportar las publicaciones terminadas en PDF.</li>
          </ul>

          <h3 className="mb-3 font-bold text-blue-900">
            Entrega
          </h3>

          <p className="mb-5">
            Presentá los cuatro materiales en archivos PDF separados.
            Organizalos dentro de una carpeta llamada
            "Campaña gráfica CFP 655". Conservá también los archivos
            editables para futuras modificaciones.
          </p>

          <h3 className="mb-3 font-bold text-blue-900">
            Criterios de evaluación
          </h3>

          <ul className="list-disc space-y-2 pl-6">
            <li>Selección correcta de tamaños y formatos.</li>
            <li>Configuración adecuada de páginas y márgenes.</li>
            <li>Calidad y resolución de las imágenes.</li>
            <li>Correcta presentación de colores y textos.</li>
            <li>Revisión de la vista previa de impresión.</li>
            <li>Selección adecuada del formato de exportación.</li>
            <li>Organización y presentación de los archivos.</li>
            <li>Conservación de los documentos editables.</li>
          </ul>
        </div>
      </section>

      {/* Cierre */}
      <section className="rounded-xl border border-blue-200 p-6">
        <h2 className="mb-4 text-2xl font-bold text-blue-900">
          Para recordar
        </h2>

        <p className="leading-relaxed">
          Preparar una publicación para impresión implica mucho más que
          seleccionar la opción de imprimir. Es necesario comprobar el tamaño
          del papel, la orientación, los márgenes, la resolución de las
          imágenes, los colores y el formato del archivo. La vista previa
          permite detectar errores antes de realizar la impresión. Una
          publicación correctamente preparada facilita su reproducción
          y garantiza una presentación adecuada tanto en papel como en
          formato digital.
        </p>
      </section>
    </div>
  );
}
