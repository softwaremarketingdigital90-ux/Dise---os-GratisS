/**
 * ads-config.js — CONFIGURACIÓN DE ANUNCIOS (Adsterra)
 * ---------------------------------------------------------------
 * ÚNICO archivo que tienes que editar para activar los anuncios.
 *
 * Cómo se usa:
 *  1. En Adsterra crea un placement por cada ubicación de la lista de abajo
 *     (Banner 728x90, Banner 300x250, Banner 160x600, Banner 320x50, Native Banner).
 *     Lo ideal es UN placement distinto por ubicación: así ves en las
 *     estadísticas cuál rinde más.
 *  2. Copia el código que te da Adsterra y pégalo ENTERO entre las comillas
 *     invertidas ` ` de "codigo" (con sus <script> y todo).
 *  3. Las ubicaciones que dejes vacías ("") simplemente no aparecen.
 *
 * Para ver dónde quedarán los espacios antes de pegar tus códigos, abre
 * cualquier página del sitio con  ?ads=test  al final de la dirección.
 * ---------------------------------------------------------------
 */
window.ADS_CONFIG = {
  activo: true,

  // Qué ubicaciones usa cada tipo de página (puedes quitar o agregar nombres).
  //   rails = columnas laterales | top = banner superior | grid = entre tarjetas
  //   medio = bajo la ficha del diseño | abajo = antes del pie de página
  paginas: {
    home:   ['rails', 'top', 'grid', 'abajo'],
    modelo: ['rails', 'top', 'grid', 'abajo'],
    diseno: ['rails', 'medio', 'abajo']
  },

  // En listados: un anuncio cada N tarjetas (y máximo M en páginas estáticas)
  cadaTarjetas: 12,
  maxEnGrid: 4,

  zonas: {
    // Banner superior (PC 728x90 / móvil 320x50)
    top: {
      desktop: { w: 728, h: 90,  codigo: `<script>
  atOptions = {
    'key' : 'edc84f2e093bf913b56bdc03d8e33248',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/edc84f2e093bf913b56bdc03d8e33248"></script>` },
      movil:   { w: 320, h: 50,  codigo: `<script>
  atOptions = {
    'key' : '93146cf0bd1d54c871444fc6411f2d16',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/93146cf0bd1d54c871444fc6411f2d16"></script>` }
    },
    // Dentro de los listados, alterna con "nativo" (300x250 en PC y móvil)
    medio: {
      desktop: { w: 300, h: 250, codigo: `<script>
  atOptions = {
    'key' : '7e9d77fc6755868c92c6151abe9c3a98',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/7e9d77fc6755868c92c6151abe9c3a98"></script>` },
      movil:   { w: 300, h: 250, codigo: `<script>
  atOptions = {
    'key' : '7e9d77fc6755868c92c6151abe9c3a98',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/7e9d77fc6755868c92c6151abe9c3a98"></script>` }
    },
    // Native Banner (alto automático) — se alterna con "medio" dentro de los listados
    nativo: {
      desktop: { w: '100%', h: 0, codigo: `<script async fetchpriority="high" data-cfasync="false" src="https://bellnewyork.org/21/a94569b0a82649669b96f9d62a3354f0"></script>
<div id="container-a94569b0a82649669b96f9d62a3354f0"></div>` },
      movil:   { w: '100%', h: 0, codigo: `<script async fetchpriority="high" data-cfasync="false" src="https://bellnewyork.org/21/a94569b0a82649669b96f9d62a3354f0"></script>
<div id="container-a94569b0a82649669b96f9d62a3354f0"></div>` }
    },
    // Antes del pie de página
    abajo: {
      desktop: { w: 728, h: 90,  codigo: `<script>
  atOptions = {
    'key' : 'edc84f2e093bf913b56bdc03d8e33248',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/edc84f2e093bf913b56bdc03d8e33248"></script>` },
      movil:   { w: 300, h: 250, codigo: `<script>
  atOptions = {
    'key' : '7e9d77fc6755868c92c6151abe9c3a98',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/7e9d77fc6755868c92c6151abe9c3a98"></script>` }
    },
    // Pantalla de descarga (ventana emergente de la home)
    ficha: {
      desktop: { w: 300, h: 250, codigo: `<script>
  atOptions = {
    'key' : '7e9d77fc6755868c92c6151abe9c3a98',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/7e9d77fc6755868c92c6151abe9c3a98"></script>` },
      movil:   { w: 300, h: 250, codigo: `<script>
  atOptions = {
    'key' : '7e9d77fc6755868c92c6151abe9c3a98',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/7e9d77fc6755868c92c6151abe9c3a98"></script>` }
    },
    // Columnas laterales 160x600 (solo pantallas de 1300px o más de ancho).
    // Si pegas solo una, se usa la misma en las dos.
    railIzq: { desktop: { w: 160, h: 600, codigo: `<script>
  atOptions = {
    'key' : '3b0e672e0e6dfbef50a113a40e1fbbee',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/3b0e672e0e6dfbef50a113a40e1fbbee"></script>` } },
    railDer: { desktop: { w: 160, h: 600, codigo: `<script>
  atOptions = {
    'key' : '3b0e672e0e6dfbef50a113a40e1fbbee',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bellnewyork.org/22/3b0e672e0e6dfbef50a113a40e1fbbee"></script>` } }
  },

  // Formatos que NO son un recuadro: pega el <script ... src="..."> que da Adsterra
  // (o solo la URL). Se cargan después de que la página termina de cargar.
  socialBar: `<script data-cfasync="false" src="https://bellnewyork.org/14/efb7979e5dd76ccc67b4e5b9f237beaf"></script>`,   // Social Bar (barra flotante)
  popunder:  `<script data-cfasync="false" src="https://accountut.com/1/1b2b9cac060201c91b14788ce0f872c8"></script>`     // Popunder
};
