import { useState } from "react";

const areasProtegidas = [
  {
    id: 1,
    nombre: "Parque Nacional Amboró",
    ubicacion: "Oeste de Santa Cruz, entre los valles y los yungas",
    extension: "636.000 hectáreas",
    atractivos: [
      "Bosques nublados, cascadas, ríos y una megadiversidad de flora y fauna",
      "Avistamiento de aves (una de las mayores riquezas ornitológicas de Bolivia)",
      "Formaciones rocosas y paisajes montañosos",
    ],
    accesos: "Desde Samaipata (sector sur) o desde Buena Vista (sector norte)",
    recomendaciones: [
      "Visitar con guía autorizado",
      "Sectores norte y sur tienen niveles de dificultad distintos (norte más selvático y húmedo)",
    ],
    color: "from-green-600 to-emerald-700",
    icon: (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M2 8V6L8 0L14 6V8H11L14 11V13H9V16H7V13H2V11L5 8H2Z"
            fill="#000000"
          ></path>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 2,
    nombre: "Parque Nacional Kaa-Iya del Gran Chaco",
    ubicacion: "Sudeste de Santa Cruz, territorio del Gran Chaco",
    extension: "3,4 millones de hectáreas (el parque más grande del país)",
    atractivos: [
      "Hábitat del jaguar, puma y especies del chaco seco",
      "Paisajes chaqueños, dunas, bosques secos y fauna única",
      "Turismo especializado en naturaleza y fotografía de fauna salvaje",
    ],
    accesos: "Desde San José de Chiquitos o desde Boyuibe, vía rutas de tierra",
    recomendaciones: [
      "Viajar solo con operadores autorizados; zona poco poblada y remota",
      "Llevar agua y provisiones",
    ],
    color: "from-amber-600 to-orange-700",
    icon: (
      <svg
        fill="#000000"
        version="1.1"
        id="Layer_1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        width="64px"
        height="64px"
        viewBox="0 0 256 115"
        enable-background="new 0 0 256 115"
        xml:space="preserve"
        className="w-10 h-10"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path d="M252.358,44.991l-6.622,5.943c-1.104,0.991-2.516,1.511-3.946,1.511c-0.786,0-1.578-0.157-2.328-0.479l-16.975-7.283 l-18.702-1.969l-18.702,22.721v35.354h4.922c3.262,0,5.906,2.644,5.906,5.906c0,3.262-2.644,5.906-5.906,5.906h-14.765 l-10.335-47.247h-32.975c-6.546,0-12.698-1.408-18.259-4.833l-17.314-9.666L74.315,74.189c-1.133,1.2-2.375,2.293-3.709,3.264 l-21.358,15.56l2.796,7.805l5.497,0.019c3.24,0.012,5.862,2.642,5.862,5.882c0,3.249-2.634,5.882-5.882,5.882H43.717l-9.44-26.567 c-0.679-1.988-0.335-4.183,0.925-5.876l17.462-21.36l-3.402-22.994L32.753,49.602c-3.501,2.927-7.765,4.365-12.011,4.365 c-5.048,0-10.071-2.033-13.757-6.016c-3.528-3.813-5.283-8.767-4.943-13.949c0.34-5.183,2.727-9.865,6.722-13.184 c2.089-1.737,5.193-1.451,6.931,0.64c1.737,2.09,1.451,5.193-0.64,6.931c-1.896,1.575-3.029,3.797-3.19,6.257 c-0.161,2.46,0.672,4.812,2.346,6.621c3.22,3.479,8.593,3.826,12.23,0.784c0,0,19.471-16.309,25.984-21.718 c8.49-7.051,19.586-10.218,30.301-10.218h66.942c4.683,0,9.285-1.225,13.348-3.553c3.997-2.283,8.02-4.162,12.492-4.162 c5.27,0,28.52,5.077,40.735,7.399c0.9-2.91,2.772-5.132,4.404-6.605c1.383-1.249,3.571-0.838,4.405,0.829l4.201,8.402l15.383,10.919 c1.299,0.915,2.057,2.402,2.057,3.987v2.038l6.406,9.099C254.541,40.514,254.223,43.318,252.358,44.991z M228.965,75.996 L228.965,75.996l-26.09-22.882L191.03,67.505l28.074,15.046l8.282,11.656c1.81,2.724,5.486,3.463,8.208,1.653 c2.723-1.81,3.463-5.485,1.653-8.208L228.965,75.996z M114.875,67.8c-1.441-0.643-2.843-1.36-4.187-2.182l-13.194-7.366 L77.799,79.063l10.822,33.538h13.78c3.262,0,5.906-2.644,5.906-5.906c0-3.262-2.644-5.906-5.906-5.906h-4.82l-4.277-13.168 L114.875,67.8z"></path>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 3,
    nombre: "Parque Nacional Noel Kempff Mercado",
    ubicacion: "Frontera noreste, colindante con Brasil",
    extension: "1,5 millones de hectáreas",
    atractivos: [
      "Mesetas, cataratas imponentes (como Arco Iris y El Encanto)",
      "Ríos cristalinos, selva virgen y una de las mejores experiencias de naturaleza prístina del país",
      "Gran biodiversidad de mamíferos, aves y flora amazónica",
    ],
    accesos: "Desde Santa Cruz por vía aérea a Los Fierros o Flor de Oro",
    recomendaciones: [
      "Es un destino remoto. Ideal para expediciones organizadas",
      "Temporada seca facilita los accesos",
    ],
    color: "from-blue-600 to-cyan-700",
    icon: (
      <svg
        height="200px"
        width="200px"
        version="1.1"
        id="_x32_"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 512 512"
        xml:space="preserve"
        fill="#000000"
        className="w-8 h-10"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <g>
            {" "}
            <path
              class="st0"
              d="M256.001,0h-0.002c0,0-211.205,134.961-211.205,300.793c0,58.324,23.64,111.125,61.859,149.346 c26.277,26.277,59.445,45.662,96.562,55.212c16.871,4.341,34.559,6.65,52.783,6.65h0.002c18.225,0,35.912-2.308,52.783-6.65 c37.115-9.55,70.283-28.934,96.561-55.212c38.22-38.221,61.861-91.022,61.861-149.346C467.206,134.961,256.001,0,256.001,0z M395.708,353.274c-13-2.578-21.449-15.207-18.871-28.211c1.574-7.922,2.371-16.086,2.371-24.27c0-17.207-4.262-35.82-12.66-55.32 c-7.769-18.02-19.117-36.934-33.73-56.215c-5.508-7.27-11.547-14.672-17.941-22c-8.715-9.988-7.684-25.149,2.301-33.864 c10-8.711,25.156-7.676,33.863,2.301c7.117,8.156,13.859,16.422,20.031,24.57c16.949,22.363,30.258,44.637,39.555,66.211 c11.004,25.535,16.582,50.539,16.582,74.316c0,11.313-1.106,22.621-3.285,33.614c-2.27,11.422-12.297,19.332-23.516,19.332 C398.856,353.738,397.286,353.59,395.708,353.274z"
            ></path>{" "}
          </g>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 4,
    nombre: "Área Natural de Manejo Integrado (ANMI) San Matías",
    ubicacion: "Frontera este con Brasil, cerca a Puerto Suárez",
    extension: "2,9 millones de hectáreas",
    atractivos: [
      "Humedales, bosques secos, lagunas y fauna chaqueña",
      "Avistamiento de aves y paisajes impresionantes en la región del Pantanal boliviano",
    ],
    accesos: "Desde Puerto Suárez, Puerto Quijarro o San Matías",
    recomendaciones: [
      "Ideal para turismo ecológico y observación de fauna",
      "Mejor visitar en época seca",
    ],
    color: "from-teal-600 to-green-700",
    icon: (
      <svg
        height="200px"
        width="200px"
        version="1.1"
        id="_x32_"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 512 512"
        xml:space="preserve"
        fill="#000000"
        className="w-8 h-10"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <g>
            {" "}
            <path
              class="st0"
              d="M464.718,54.963c-9.196-9.196-10.582-26.744-40.718-28.899c-36.776-2.631-61.733,5.253-81.436,43.349 c-19.704,38.087-31.522,52.537-31.522,52.537s-66.257-14.745-113.081,54.774C154.619,241.088,86.534,350.506,94.419,364.947 c65.667,9.196,127.359-37.538,136.555-48.046c9.196-10.508,19.678,0.549,11.794,8.434 c-70.921,69.617-142.079,59.118-142.079,59.118L0,442.498l77.551,30.35l190.141-109.213c0,0-3,18.171-1.312,40.096 c1.508,19.687,45.521,26.965,56.479,5.868c5.754-11.048,31.522-70.929,31.522-70.929c110.336-72.24,85.182-191.952,82.559-218.228 c-2.623-26.268,17.08-24.958,27.58-24.958c10.508,0,25.162-6.368,31.719-5.056C502.804,91.739,512,98.304,512,98.304 C512,86.486,509.377,54.963,464.718,54.963z"
            ></path>{" "}
            <path
              class="st0"
              d="M345.612,462.825h-52.267l4.836-27.146c-8.458-0.582-17.023-3.524-23.957-7.77l-7.844,34.916h-5.057 c-16.868,0-17.704,21.048-17.704,21.048s10.958-4.262,16.015-4.262c5.057,0,60.692,0,74.175,0c13.49,0,20.236,6.786,21.916,6.786 C359.094,465.317,345.612,462.825,345.612,462.825z"
            ></path>{" "}
          </g>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 5,
    nombre: "Parque Nacional y ANMI Otuquis (Pantanal Boliviano)",
    ubicacion: "Provincia Germán Busch, frontera con Brasil y Paraguay",
    extension: "Parte del Pantanal: uno de los humedales más grandes del mundo",
    atractivos: [
      "Parte del Pantanal: uno de los humedales más grandes del mundo",
      "Gran riqueza de aves, caimanes y mamíferos",
      "Fotografía de fauna y safaris ecológicos",
    ],
    accesos: "Desde Puerto Suárez y Santiago de Chiquitos",
    recomendaciones: [
      "Temporada seca (mayo–septiembre) es la mejor",
      "Es ideal para birdwatching",
    ],
    color: "from-indigo-600 to-purple-700",
    icon: (
      <svg
        height="200px"
        width="200px"
        version="1.1"
        id="_x32_"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 512 512"
        xml:space="preserve"
        fill="#000000"
        className="w-8 h-10"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <g>
            {" "}
            <path
              className
              d="M432.418,173.569c-74.564-23.921-87.878-29.468-114.427-40.798c-27.654-11.817-23.874-34.315-15.746-43.692 c-38.148,0-70.07,47.909-16.599,78.862c45.072,26.1,48.601,28.032,68.934,39.394c40.557,22.665,19.409,41.28-9.384,44.708 c-2.848-2.593-6.51-5.334-11.403-5.854c-5.28-0.555-12.993,5.092-19.383,4.377c-5.588-0.621-9.638-7.579-15.734-8.281 c-4.799-0.548-11.814,4.17-17.468,5.334c-1.925-0.214-3.85-0.428-5.762-0.649c-4.237-2.292-7.045-8.201-11.937-8.776 c-5.026-0.594-12.178,4.144-17.712,5.28c-1.938-0.234-3.85-0.468-5.721-0.695c-4.385-2.34-7.098-8.221-11.697-8.769 c-5.307-0.642-12.272,3.716-17.418,5.08c-10.347-1.344-16.776-2.213-16.776-2.213c-8.555,0-44.835-31.487-58.898-7.105 c-10.908,18.902-37.523,15.012-37.523,15.012l-62.56-13.528c0,0-14.063-14.076-28.059-0.013 c-15.159,15.232-1.484,32.296-1.484,32.296l12.872,4.064c0.522,5.534,1.778,13.234,4.879,18.915c1.11,3.769,8.141,9.477,8.956-0.2 c0.454-5.227,2.112-9.966,3.543-13.228l12.673,3.997c0.694,4.872,1.992,10.474,4.397,14.858c1.11,3.77,8.141,9.478,8.956-0.2 c0.307-3.582,1.19-6.938,2.166-9.759l14.41,4.552c0.762,4.23,1.992,8.762,4.01,12.445c1.11,3.77,8.141,9.478,8.956-0.201 c0.241-2.746,0.816-5.34,1.51-7.679l20.733,6.55c0.749,2.874,1.752,5.708,3.088,8.168c1.11,3.769,8.141,9.477,8.956-0.2 c0.12-1.37,0.334-2.701,0.588-3.984l66.397,20.954l-69.779,7.706c-0.348-1.584-0.615-3.261-0.762-5.006 c-0.762-9.511-7.071-3.656-8.074,0.094c-0.909,1.885-1.645,3.983-2.233,6.142l-19.262,2.126c-0.602-2.213-1.097-4.666-1.311-7.259 c-0.762-9.511-7.072-3.656-8.074,0.094c-1.244,2.567-2.165,5.534-2.82,8.515l-13.849,1.524c-0.842-2.66-1.591-5.802-1.858-9.177 c-0.775-9.511-7.084-3.656-8.074,0.1c-1.537,3.142-2.566,6.891-3.248,10.541l-12.792,1.41c-1.096-3.008-2.179-6.878-2.513-11.095 c-0.775-9.518-7.085-3.662-8.074,0.094c-1.832,3.736-2.927,8.314-3.609,12.565l-12.967,1.438l6.043,14.818 c3.261,8.014,11.055,13.254,19.704,13.254c0,0,97.209,0,208.467,0l-0.494,9.083c0,0-14.986-0.047-18.928,10.193 c-0.014,2.567,14.944,5.18,14.944,5.18s-9.491,8.569-7.406,14.578c1.283,3.736,20.158-4.184,20.158-4.184 s-7.967,16.756-1.43,16.341c4.719-0.294,16.764-8.414,16.764-8.414s0.708,9.624,5.841,9.671c6.55,0.06,12.285-24.489,12.285-24.489 s1.764-13.28,3.766-27.958c36.146,0,72.586,0,106.634,0c13.742,0,26.28-1.718,37.59-4.819l-0.736,13.902 c0,0-14.998-0.047-18.941,10.193c-0.014,2.567,14.945,5.18,14.945,5.18s-9.492,8.569-7.406,14.578 c1.297,3.736,20.158-4.184,20.158-4.184s-7.966,16.756-1.43,16.341c4.718-0.294,16.776-8.414,16.776-8.414s0.695,9.624,5.828,9.671 c6.55,0.06,12.285-24.489,12.285-24.489s6.483-48.471,8.569-62.607C532.02,286.973,517.196,200.759,432.418,173.569z"
            ></path>{" "}
          </g>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 6,
    nombre: "Parque Nacional Serranía de Chochís",
    ubicacion: "Chiquitanía, cerca de San José de Chiquitos",
    extension: "Área del Santuario Mariano de Chochís",
    atractivos: [
      "Formación rocosa de Chochís, un ícono geológico natural",
      "Senderos, cascadas, miradores y paisajes de la serranía chiquitana",
      "Historia y arquitectura del santuario construido por Hans Roth",
    ],
    accesos: "Por carretera asfaltada hasta San José de Chiquitos",
    recomendaciones: [
      "Caminatas de dificultad media",
      "Ideal para turismo cultural y naturaleza",
    ],
    color: "from-stone-600 to-gray-700",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-10"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M3.18596 18.1957C3.10451 18.329 3.20043 18.5 3.35661 18.5H20.1935C20.3379 18.5 20.4347 18.3516 20.3766 18.2195L15.1918 6.43601C15.1205 6.27377 14.8889 6.2777 14.8231 6.44228L12.5803 12.0492C12.5538 12.1155 12.5646 12.1909 12.6087 12.2471L14.2863 14.3822C14.6275 14.8165 14.5521 15.4451 14.1178 15.7863C13.6835 16.1275 13.0549 16.0521 12.7137 15.6178L8.41831 10.151C8.33217 10.0414 8.1631 10.0513 8.09039 10.1703L3.18596 18.1957Z"
            fill="#000000"
          ></path>{" "}
          <path
            d="M14.2863 14.3822L14.6795 14.0733L14.6795 14.0733L14.2863 14.3822ZM14.1178 15.7863L13.8089 15.3932L13.8089 15.3932L14.1178 15.7863ZM12.7137 15.6178L13.1068 15.3089L13.1068 15.3089L12.7137 15.6178ZM12.5803 12.0492L12.1161 11.8635L12.5803 12.0492ZM12.6087 12.2471L12.2156 12.556L12.6087 12.2471ZM8.41831 10.151L8.81147 9.84208L8.41831 10.151ZM8.09039 10.1703L7.66375 9.90954L8.09039 10.1703ZM15.1918 6.43601L15.6495 6.23464L15.1918 6.43601ZM14.8231 6.44228L15.2873 6.62798L14.8231 6.44228ZM3.18596 18.1957L2.75931 17.935L3.18596 18.1957ZM20.3766 18.2195L19.9189 18.4208L20.3766 18.2195ZM20.1935 19H3.35661V18H20.1935V19ZM15.6495 6.23464L20.8342 18.0181L19.9189 18.4208L14.7342 6.63738L15.6495 6.23464ZM12.1161 11.8635L14.3588 6.25659L15.2873 6.62798L13.0445 12.2349L12.1161 11.8635ZM13.0019 11.9382L14.6795 14.0733L13.8932 14.6911L12.2156 12.556L13.0019 11.9382ZM14.6795 14.0733C15.1913 14.7247 15.0781 15.6677 14.4267 16.1795L13.8089 15.3932C14.026 15.2226 14.0638 14.9082 13.8932 14.6911L14.6795 14.0733ZM14.4267 16.1795C13.7753 16.6913 12.8323 16.5781 12.3205 15.9267L13.1068 15.3089C13.2774 15.526 13.5918 15.5638 13.8089 15.3932L14.4267 16.1795ZM12.3205 15.9267L8.02516 10.4599L8.81147 9.84208L13.1068 15.3089L12.3205 15.9267ZM2.75931 17.935L7.66375 9.90954L8.51704 10.431L3.6126 18.4564L2.75931 17.935ZM13.0445 12.2349C13.0843 12.1355 13.0681 12.0224 13.0019 11.9382L12.2156 12.556C12.0612 12.3595 12.0233 12.0956 12.1161 11.8635L13.0445 12.2349ZM8.02516 10.4599C8.15437 10.6244 8.40798 10.6094 8.51704 10.431L7.66375 9.90954C7.91822 9.49313 8.50997 9.45835 8.81147 9.84208L8.02516 10.4599ZM14.7342 6.63738C14.8413 6.88075 15.1886 6.87485 15.2873 6.62798L14.3588 6.25659C14.5893 5.68056 15.3996 5.66679 15.6495 6.23464L14.7342 6.63738ZM3.35661 19C2.80996 19 2.47426 18.4014 2.75931 17.935L3.6126 18.4564C3.73476 18.2565 3.59089 18 3.35661 18V19ZM20.1935 18C19.9769 18 19.8317 18.2225 19.9189 18.4208L20.8342 18.0181C21.0378 18.4807 20.6989 19 20.1935 19V18Z"
            fill="#000000"
          ></path>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 7,
    nombre: "Parque Regional Lomas de Arena",
    ubicacion: "17 km al sur de la ciudad de Santa Cruz",
    extension: "Dunas gigantes de arena fina y lagunas estacionales",
    atractivos: [
      "Dunas gigantes de arena fina y lagunas estacionales",
      "Actividades: sandboarding, caminatas y fotografía",
    ],
    accesos: "Vía carretera hacia La Guardia, luego caminos de tierra",
    recomendaciones: [
      "Acceso puede ser difícil en época de lluvia",
      "Ideal para visitas cortas y excursiones de día",
    ],
    color: "from-yellow-600 to-amber-700",
    icon: (
      <svg
        height="200px"
        width="200px"
        version="1.1"
        id="_x32_"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 512 512"
        xml:space="preserve"
        fill="#000000"
        className="w-8 h-10"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <g>
            {" "}
            <path
              class="st0"
              d="M408.243,128.683c-25.53,0-46.22,20.69-46.22,46.22v70.376c0,2.056-0.382,3.766-1.073,5.401 c-1.02,2.431-2.843,4.652-5.086,6.152c-2.273,1.5-4.688,2.326-7.726,2.341h-22.364V73.4c0-40.542-32.858-73.4-73.4-73.4 c-40.541,0-73.4,32.859-73.4,73.4v216.584h-13.563c-2.258,0-4.171-0.428-5.994-1.193c-2.708-1.133-5.161-3.159-6.834-5.642 c-1.666-2.52-2.58-5.244-2.604-8.597v-36.22c0-25.522-20.69-46.22-46.22-46.22c-25.522,0-46.213,20.699-46.213,46.22v36.22 c-0.008,14.763,3.016,29.07,8.493,41.996c8.222,19.423,21.846,35.799,39.026,47.42c17.164,11.628,38.17,18.462,60.346,18.448 h13.563V512h146.8V351.606h22.364c14.554,0.008,28.65-2.978,41.396-8.372c19.146-8.11,35.282-21.524,46.738-38.47 c11.456-16.918,18.207-37.623,18.185-59.484v-70.376C454.456,149.373,433.765,128.683,408.243,128.683z"
            ></path>{" "}
          </g>{" "}
        </g>
      </svg>
    ),
  },
  {
    id: 8,
    nombre: "Reserva Nacional de Vida Silvestre Ríos Blanco y Negro",
    ubicacion: "Norte del departamento, cerca de Guarayos",
    extension: "Alta diversidad biológica",
    atractivos: [
      "Bosques amazónicos, ríos y lagunas",
      "Alta diversidad biológica",
      "Comunidades con actividades de turismo comunitario",
    ],
    accesos: "Desde Ascensión de Guarayos",
    recomendaciones: ["Ideal para ecoturismo de bajo impacto"],
    color: "from-emerald-600 to-teal-700",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-10">
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M4.72715 1.58846L4 0.818237L3.27285 1.58846C2.45433 2.45547 1.29864 2.99577 0.0151175 2.99998H0V7.50002C1.28956 7.50002 2.45112 6.95889 3.27285 6.08848L4 5.31826L4.72715 6.08848C5.54888 6.95889 6.71044 7.50002 8 7.50002C9.28956 7.50002 10.4511 6.95889 11.2729 6.08848L12 5.31826L12.7271 6.08848C13.5489 6.95889 14.7104 7.50002 16 7.50002V3L15.9849 2.99998C14.7014 2.99577 13.5457 2.45547 12.7271 1.58846L12 0.818237L11.2729 1.58846C10.4543 2.45547 9.29864 2.99577 8.01512 2.99998H7.98488C6.70136 2.99577 5.54567 2.45547 4.72715 1.58846Z"
            fill="#000000"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 9.50002C14.4917 9.50002 13.1025 8.98544 12 8.12376C10.8975 8.98544 9.5083 9.50002 8 9.50002C6.4917 9.50002 5.10254 8.98544 4 8.12376C2.89746 8.98544 1.5083 9.50002 0 9.50002V12V14C1.5083 14 2.89746 13.4854 4 12.6237C5.10254 13.4854 6.4917 14 8 14C9.5083 14 10.8975 13.4854 12 12.6237C13.1025 13.4854 14.4917 14 16 14V9.50002ZM8 12L7.98488 12H8.01512L8 12Z"
            fill="#000000"
          ></path>{" "}
        </g>
      </svg>
    ),
  },
];

function App() {
  const [areaSeleccionada, setAreaSeleccionada] = useState(areasProtegidas[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 text-white shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-6 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              🌿 Áreas Protegidas de Santa Cruz
            </h1>
            <p className="text-xl md:text-2xl text-green-100 font-light">
              Descubre la riqueza natural de Bolivia
            </p>
          </div>
        </div>
      </header>

      {/* Selector de Parques */}
      <section className="container mx-auto px-6 py-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Selecciona un Área Protegida
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
            {areasProtegidas.map((area) => (
              <button
                key={area.id}
                onClick={() => setAreaSeleccionada(area)}
                className={`relative overflow-hidden rounded-xl p-4 md:p-5 transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  areaSeleccionada.id === area.id
                    ? `bg-gradient-to-br ${area.color} text-white shadow-xl scale-105 ring-4 ring-offset-2 ring-green-300`
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <div className="text-3xl md:text-4xl mb-2 flex justify-center items-center">
                  {area.icon}
                </div>
                <div className="text-xs md:text-sm font-semibold leading-tight text-center">
                  {area.nombre.split(" ").slice(0, 3).join(" ")}
                  {area.nombre.split(" ").length > 3 && "..."}
                </div>
                {areaSeleccionada.id === area.id && (
                  <div className="absolute top-2 right-2">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Información del Parque Seleccionado */}
      <section className="container mx-auto px-6 py-8 pb-16">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500">
          {/* Header de la tarjeta */}
          <div
            className={`bg-gradient-to-r ${areaSeleccionada.color} text-white p-8 md:p-12`}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl md:text-6xl">
                {areaSeleccionada.icon}
              </span>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  {areaSeleccionada.nombre}
                </h2>
                <p className="text-lg md:text-xl text-white/90 font-light">
                  {areaSeleccionada.ubicacion}
                </p>
              </div>
            </div>
          </div>

          {/* Contenido */}
          <div className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Columna Izquierda */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-l-4 border-green-500">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="text-2xl">📏</span> Extensión
                  </h3>
                  <p className="text-gray-700 text-lg">
                    {areaSeleccionada.extension}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-l-4 border-blue-500">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="text-2xl">⭐</span> Atractivos Principales
                  </h3>
                  <ul className="space-y-3">
                    {areaSeleccionada.atractivos.map((atractivo, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-green-600 mt-1">✓</span>
                        <span className="text-gray-700">{atractivo}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Columna Derecha */}
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-l-4 border-amber-500">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="text-2xl">🗺️</span> Accesos
                  </h3>
                  <p className="text-gray-700 text-lg">
                    {areaSeleccionada.accesos}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-l-4 border-purple-500">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="text-2xl">💡</span> Recomendaciones
                  </h3>
                  <ul className="space-y-3">
                    {areaSeleccionada.recomendaciones.map(
                      (recomendacion, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-purple-600 mt-1">→</span>
                          <span className="text-gray-700">{recomendacion}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-300">
            © 2024 Áreas Protegidas de Santa Cruz, Bolivia | Conservando la
            biodiversidad
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
