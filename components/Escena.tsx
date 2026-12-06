import Avatar from "@/components/Avatar";
import Logo from "@/components/Logo";

// La escena de la portada: las fichas de la app moviendose solas, en bucle.
//
// No es un video ni una captura, son las propias tarjetas en HTML con los colores y las
// medidas de verdad. Pesa cero, se ve nitida en cualquier pantalla, se adapta sola al
// modo oscuro y, si manana cambia un color de la app, cambia con ella. Lo que se pierde
// frente a un video es que esto es una reconstruccion: la prueba de que la app existe
// son las capturas reales de los tres bloques de abajo.
//
// El ciclo dura 9s y cuenta lo unico que una hoja de calculo no hace:
//   0-3s   tres candidaturas, quietas
//   3-5s   el cursor llega al estado de la segunda y lo cambia a "Me contactaron"
//   5-8s   la tercera se enciende en ambar: toca dar el toque
//   8-9s   se apaga todo y vuelve a empezar
// Con "reducir movimiento" no se mueve nada: lo apaga la regla global de globals.css.

const FICHAS = [
  { puesto: "Data Analyst", empresa: "Telefónica", cuando: "hace 12 días", estado: "2ª entrevista", tono: "bg-warn/20 text-warn" },
  { puesto: "BI Analyst", empresa: "Glovo", cuando: "hace 16 días", estado: "Sin respuesta", tono: "bg-brand-soft text-brand" },
  { puesto: "Analista de datos", empresa: "Cabify", cuando: "hace 8 días", estado: "Sin respuesta", tono: "bg-brand-soft text-brand" },
];

export default function Escena() {
  return (
    <div aria-hidden="true" className="relative select-none p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-lg sm:text-xl">
            <Logo />
          </p>
          <p className="text-xs text-muted sm:text-sm">7 candidaturas</p>
        </div>
        <span className="block h-8 w-8 overflow-hidden rounded-full ring-1 ring-border sm:h-9 sm:w-9">
          <Avatar id={2} className="h-full w-full" />
        </span>
      </div>

      <div className="mt-5 grid gap-2.5 sm:mt-7 sm:gap-3">
        {FICHAS.map((f, i) => (
          <article
            key={f.puesto}
            className={`rounded-2xl border bg-surface px-4 py-3 sm:px-5 sm:py-4 ${
              i === 2 ? "escena-ambar" : "border-border"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium sm:text-base">{f.puesto}</p>
                <p className="truncate text-xs text-muted sm:text-sm">
                  {f.empresa} · {f.cuando}
                </p>
                {i === 2 && (
                  <p className="escena-aviso mt-1.5 text-xs text-warn sm:text-sm">
                    Deberías haber contactado hace 1 día
                  </p>
                )}
              </div>

              {/* La segunda cambia de estado a mitad del ciclo: las dos etiquetas estan
                  puestas y se turnan, que es mas barato que montar un estado en React. */}
              {i === 1 ? (
                <span className="relative shrink-0 whitespace-nowrap text-xs sm:text-sm">
                  <span className={`escena-antes block rounded-full px-2.5 py-1 ${f.tono}`}>
                    {f.estado}
                  </span>
                  <span className="escena-despues absolute inset-0 block rounded-full bg-brand/20 px-2.5 py-1 text-brand-strong">
                    Me contactaron
                  </span>
                </span>
              ) : (
                <span className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs sm:text-sm ${f.tono}`}>
                  {f.estado}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* El cursor, que es lo que explica por que cambia la etiqueta sola */}
      <span className="escena-cursor absolute left-0 top-0 block h-5 w-5 rounded-full border-2 border-brand bg-brand/20 sm:h-6 sm:w-6" />
    </div>
  );
}
