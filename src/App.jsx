import React from 'react'
import ComponenteUno from './components/ComponenteUno.jsx'
import ComponenteDos from './components/ComponenteDos.jsx'
import ComponenteTres from './components/ComponenteTres.jsx'

export default function App() {
  return (
    <div className="layout">
      {}
      <aside className="layout__sidebar">
        <div className="sidebar__card">
          <ComponenteTres titulo="TÍTULO" />
        </div>
      </aside>

      {}
      <main className="layout__main">
        <header className="main__header">
          <ComponenteUno texto="COMPONENTE UNO" />
        </header>

        <section className="main__grid">
          <ComponenteDos titulo="TÍTULO" texto="COMPONENTE DOS" />
          <ComponenteDos titulo="TÍTULO" texto="COMPONENTE DOS" />
        </section>
      </main>
    </div>
  )
}