import React from 'react'
import { Primercomponente } from './Primercomponente'

export const Segundocomponente = () => {
  return (
    <div>
      <h1>Segundocomponente</h1>
      <ul>
        <li>Dato 1</li>
        <li>Dato 2</li>
        <li>Dato 3</li>
      </ul>
      <Primercomponente />
    </div>
  )
}







