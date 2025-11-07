// App.jsx
import React, { useState } from "react";
import {
  Search,
  Filter,
  ShieldAlert,
  Database,
  MessageCircle,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

const MOCK_RESULTS = [
  {
    id: 1,
    name: "Juan Pérez López",
    alias: "Juan Pérez",
    risk: "Alto",
    lists: ["UIF", "OFAC"],
    country: "México",
    lastUpdate: "2025-10-01",
  },
  {
    id: 2,
    name: "Global Trading Corp",
    alias: "Global Trading",
    risk: "Medio",
    lists: ["ONU"],
    country: "Estados Unidos",
    lastUpdate: "2025-09-15",
  },
];

const RISK_COLORS = {
  Alto: "bg-red-500/20 text-red-300 border-red-500/50",
  Medio: "bg-amber-500/20 text-amber-300 border-amber-500/50",
  Bajo: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50",
};

function App() {
  const [query, setQuery] = useState("");
  const [selectedEntity, setSelectedEntity] = useState(MOCK_RESULTS[0]);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "system",
      text: "Bienvenido. Selecciona una entidad en la tabla para ver su resumen y hacer consultas al asistente.",
    },
  ]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Aquí conectarías con tu backend / API de búsqueda
    console.log("Buscar:", query);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { from: "user", text: chatInput.trim() };

    // En producción aquí llamarías al backend/LLM
    const mockReply = {
      from: "system",
      text:
        "Este es un ejemplo de respuesta del asistente. " +
        "En la implementación real, el modelo generará un resumen con base en las listas consolidadas.",
    };

    setChatMessages((prev) => [...prev, userMsg, mockReply]);
    setChatInput("");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Top bar */}
      <header className="border-b border-slate-800 px-6 py-3 flex items-center justify-between bg-slate-950/80 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-slate-900">
            PL
          </div>
          <div>
            <h1 className="text-lg font-semibold">
              Prototipo PLD/FT – Intelligence Hub
            </h1>
            <p className="text-xs text-slate-400">
              Consulta de listas + LLM para apoyo a analistas
            </p>
          </div>
          <span className="ml-3 text-[11px] px-2 py-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300">
            Prototipo académico
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-400">
          <div className="hidden sm:flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>Datos sintéticos / fuentes públicas únicamente</span>
          </div>
          <div className="w-px h-6 bg-slate-700" />
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs">
              BV
            </div>
            <div className="text-right">
              <p className="text-xs font-medium">Brandon</p>
              <p className="text-[11px] text-slate-400">Analista (rol demo)</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left panel: búsqueda y filtros */}
        <section className="w-full md:w-80 border-r border-slate-800 p-4 space-y-4 overflow-y-auto bg-slate-950/60">
          {/* Búsqueda */}
          <form onSubmit={handleSearch} className="space-y-3">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
              Búsqueda de personas / entidades
            </p>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nombre, alias, RFC, identificador…"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700/70 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-500/70"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <select className="bg-slate-900 border border-slate-700/70 rounded-xl px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500/70">
                <option>Persona / entidad</option>
                <option>Persona</option>
                <option>Entidad</option>
              </select>
              <select className="bg-slate-900 border border-slate-700/70 rounded-xl px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500/70">
                <option>Alcance: todos</option>
                <option>Nacional</option>
                <option>Internacional</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 text-sm font-medium rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2 transition"
            >
              <Database className="w-4 h-4" />
              Buscar en listas
            </button>
          </form>

          {/* Filtros rápidos */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 uppercase tracking-wide">
                Filtros rápidos
              </span>
              <button className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200">
                <Filter className="w-3 h-3" />
                Limpiar
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-slate-400">Nivel de riesgo</p>
              <div className="flex flex-wrap gap-2">
                {["Alto", "Medio", "Bajo"].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="px-2 py-1 rounded-full border border-slate-700 bg-slate-900/60 hover:border-emerald-500/50 text-[11px]"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-slate-400">Listas</p>
              <div className="flex flex-wrap gap-2">
                {["UIF", "OFAC", "ONU", "Otras"].map((l) => (
                  <button
                    key={l}
                    type="button"
                    className="px-2 py-1 rounded-full border border-slate-700 bg-slate-900/60 hover:border-emerald-500/50 text-[11px]"
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Consultas recientes */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
              Consultas recientes
            </p>
            <div className="space-y-1 text-xs">
              {MOCK_RESULTS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedEntity(r)}
                  className="w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 bg-slate-900/60 hover:bg-slate-800/70 border border-slate-800/80 text-left"
                >
                  <div className="flex flex-col">
                    <span className="font-medium truncate max-w-[140px]">
                      {r.name}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {r.lastUpdate} · {r.country}
                    </span>
                  </div>
                  <span
                    className={
                      "text-[10px] px-2 py-0.5 rounded-full border " +
                      (RISK_COLORS[r.risk] || "")
                    }
                  >
                    {r.risk}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Center + right panels (responsive grid) */}
        <section className="flex-1 grid grid-rows-2 md:grid-rows-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-4 p-4 overflow-hidden">
          {/* Resultados */}
          <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/70 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold">
                    Resultados de la búsqueda
                  </p>
                  <p className="text-xs text-slate-400">
                    {MOCK_RESULTS.length} coincidencias en listas integradas
                  </p>
                </div>
              </div>
              <button className="hidden sm:inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full border border-slate-700 text-slate-300 hover:border-emerald-500/60">
                Ver filtros avanzados
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-900/80 sticky top-0 z-10">
                  <tr className="text-slate-400 text-[11px] uppercase tracking-wide">
                    <th className="text-left px-4 py-2 font-medium">Nombre</th>
                    <th className="text-left px-4 py-2 font-medium">
                      Nivel de riesgo
                    </th>
                    <th className="text-left px-4 py-2 font-medium">
                      Listas
                    </th>
                    <th className="text-left px-4 py-2 font-medium">
                      País
                    </th>
                    <th className="text-left px-4 py-2 font-medium">
                      Última actualización
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_RESULTS.map((r) => {
                    const isSelected = selectedEntity?.id === r.id;
                    return (
                      <tr
                        key={r.id}
                        onClick={() => setSelectedEntity(r)}
                        className={
                          "cursor-pointer border-t border-slate-900/80 hover:bg-slate-900/70 " +
                          (isSelected ? "bg-slate-900/80" : "")
                        }
                      >
                        <td className="px-4 py-2 align-top">
                          <div className="flex flex-col">
                            <span className="text-xs font-medium">
                              {r.name}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {r.alias}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-2 align-top">
                          <span
                            className={
                              "inline-flex px-2 py-0.5 rounded-full border text-[11px] " +
                              (RISK_COLORS[r.risk] || "")
                            }
                          >
                            {r.risk}
                          </span>
                        </td>
                        <td className="px-4 py-2 align-top text-[11px] text-slate-300">
                          {r.lists.join(", ")}
                        </td>
                        <td className="px-4 py-2 align-top text-[11px] text-slate-300">
                          {r.country}
                        </td>
                        <td className="px-4 py-2 align-top text-[11px] text-slate-400">
                          {r.lastUpdate}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
              <span>Mostrando 1–{MOCK_RESULTS.length} de {MOCK_RESULTS.length}</span>
              <div className="flex gap-1">
                <button className="px-2 py-1 rounded-md border border-slate-700/70 hover:border-emerald-500/60">
                  Anterior
                </button>
                <button className="px-2 py-1 rounded-md border border-slate-700/70 hover:border-emerald-500/60">
                  Siguiente
                </button>
              </div>
            </div>
          </div>

          {/* Detalle + Chat LLM */}
          <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/70 overflow-hidden">
            {/* Perfil entidad */}
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-sm font-semibold">
                  {selectedEntity ? selectedEntity.name : "Selecciona una entidad"}
                </p>
                {selectedEntity && (
                  <p className="text-[11px] text-slate-400">
                    {selectedEntity.alias} · {selectedEntity.country}
                  </p>
                )}
              </div>
              {selectedEntity && (
                <span
                  className={
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] " +
                    (RISK_COLORS[selectedEntity.risk] || "")
                  }
                >
                  <ShieldAlert className="w-3 h-3" />
                  Riesgo {selectedEntity.risk}
                </span>
              )}
            </div>

            {/* Resumen + Chat */}
            <div className="flex-1 grid grid-rows-[auto_minmax(0,1fr)] gap-3 p-3">
              {/* Resumen automático (placeholder) */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-xs space-y-1.5">
                <p className="flex items-center gap-1.5 text-slate-300 font-medium">
                  <Database className="w-3 h-3 text-emerald-400" />
                  Resumen automático basado en listas
                </p>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Aquí se mostrará un resumen generado por el LLM con base en los registros
                  consolidados (UIF, OFAC, ONU, etc.), destacando fechas de inclusión,
                  países involucrados y notas relevantes. El texto debe referenciar siempre
                  información presente en la base de datos para mitigar alucinaciones.
                </p>
              </div>

              {/* Chat con asistente */}
              <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
                <div className="px-3 py-2 border-b border-slate-800 flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <p className="text-xs font-medium">
                    Asistente IA sobre la entidad seleccionada
                  </p>
                </div>

                <div className="flex-1 overflow-auto px-3 py-2 space-y-2 text-xs">
                  {chatMessages.map((m, idx) => (
                    <div
                      key={idx}
                      className={
                        "flex " +
                        (m.from === "user" ? "justify-end" : "justify-start")
                      }
                    >
                      <div
                        className={
                          "max-w-[80%] rounded-2xl px-3 py-2 leading-relaxed " +
                          (m.from === "user"
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-slate-800 text-slate-100")
                        }
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="border-t border-slate-800 px-3 py-2 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Haz una pregunta al asistente sobre esta entidad…"
                    className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/70"
                  />
                  <button
                    type="submit"
                    className="text-xs px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-medium flex items-center gap-1"
                  >
                    Enviar
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </form>

                <p className="text-[10px] text-slate-500 px-3 pb-2">
                  El asistente debe responder únicamente con base en los datos consolidados en el
                  sistema y no sustituye procedimientos formales de cumplimiento.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
