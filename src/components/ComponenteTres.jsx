import React from 'react'

export default function ComponenteTres({ titulo = 'TÍTULO' }) {
  return (
    <article className="c-tres" aria-label={titulo}>
      <div className="c-tres__top">
        <span className="c-tres__label">COMPONENTE TRES</span>
      </div>
      <div className="c-tres__bottom">
        <h3 className="c-tres__title">{titulo}</h3>
      </div>
    </article>
  )
}