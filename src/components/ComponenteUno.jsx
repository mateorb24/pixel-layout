import React from 'react'

export default function ComponenteUno({ texto = 'COMPONENTE UNO' }) {
  return (
    <div className="c-uno" role="region" aria-label="Componente uno">
      <span className="c-uno__label">{texto}</span>
    </div>
  )
}