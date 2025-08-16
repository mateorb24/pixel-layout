import React from 'react'

export default function ComponenteDos({ texto = 'COMPONENTE DOS', titulo = 'TÍTULO' }) {
  return (
    <article className="c-dos" aria-label={titulo}>
      <div className="c-dos__top">
        <span className="c-dos__label">{texto}</span>
      </div>
      <div className="c-dos__bottom">
        <h3 className="c-dos__title">{titulo}</h3>
      </div>
    </article>
  )
}