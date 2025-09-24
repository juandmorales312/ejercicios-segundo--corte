import React, { useMemo, useRef, useState } from 'react'
import Queue from './lib/Queue.js'

// Datos de ejemplo con fechas diferentes
const MOCK = [
  { name: 'Ana Gómez', amount: 200000, date: '2025-09-22T08:30' },
  { name: 'Luis Pérez', amount: 150000, date: '2025-09-22T09:10' },
  { name: 'María Rodríguez', amount: 400000, date: '2025-09-22T07:55' },
  { name: 'Carlos Sánchez', amount: 100000, date: '2025-09-22T09:00' },
]

function formatMoney(v){
  try{ return v.toLocaleString('es-CO') } catch { return String(v) }
}

function formatDateLocal(dt){
  try{
    const d = new Date(dt)
    return d.toLocaleString()
  }catch{
    return dt
  }
}

export default function App(){
  const queueRef = useRef(new Queue())
  const [, setVersion] = useState(0)

  // Cargar mock sólo una vez
  useMemo(() => {
    const q = queueRef.current
    if (q.size() === 0){
      MOCK.forEach(p => q.enqueue(p))
    }
  }, [])

  function force(){ setVersion(v => v + 1) }

  function handleAdd(e){
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const person = {
      name: (form.get('name') || '').trim(),
      amount: Number(form.get('amount') || 0),
      date: (form.get('date') || '').trim()
    }
    if (!person.name || !person.amount || !person.date){
      alert('Por favor completa nombre, monto y fecha.')
      return
    }
    if (person.amount <= 0){
      alert('El monto debe ser mayor que 0.')
      return
    }
    // Validar fecha
    const d = new Date(person.date)
    if (isNaN(d.getTime())){
      alert('Fecha no válida. Usa el selector de fecha y hora.')
      return
    }
    queueRef.current.enqueue(person)
    e.currentTarget.reset()
    force()
  }

  function handleDequeue(){
    if (queueRef.current.isEmpty()) return
    queueRef.current.dequeue()
    force()
  }

  const front = queueRef.current.peek()
  const list = queueRef.current.toArrayFrontFirst()

  return (
    <div className="container">
      <div className="card">
        <h1>Cola de personas en cajero</h1>

        <form className="form" onSubmit={handleAdd}>
          <div className="input">
            <label htmlFor="name">Nombre</label>
            <input id="name" name="name" placeholder="Ej: Laura Martínez" />
          </div>
          <div className="input">
            <label htmlFor="amount">Monto a retirar</label>
            <input id="amount" name="amount" type="number" min="1" step="1000" placeholder="Ej: 250000" />
          </div>
          <div className="input">
            <label htmlFor="date">Fecha</label>
            <input id="date" name="date" type="datetime-local" />
          </div>
          <div className="actions full">
            <button className="btn-primary" type="submit">Agregar (enqueue)</button>
            <button className="btn-warn" type="button" onClick={handleDequeue}>Atender primero (dequeue)</button>
          </div>
        </form>

        <div className="queue">
          <div className="queue-header">
            <strong>Frente de la cola →</strong>
            {front ? <span className="tag">Siguiente: {front.name} • ${formatMoney(front.amount)} • {formatDateLocal(front.date)}</span> : <span className="tag">La cola está vacía</span>}
          </div>
          <hr />
          <div className="list" aria-live="polite">
            {list.length === 0 && <p className="tag">No hay personas en la cola.</p>}
            {list.map((p, i) => (
              <div key={(p.name || '') + (p.date || '') + i} className="item">
                <div>
                  <div className="tag">Nombre</div>
                  <div>{p.name}</div>
                </div>
                <div>
                  <div className="tag">Monto</div>
                  <div>${formatMoney(p.amount)}</div>
                </div>
                <div>
                  <div className="tag">Fecha</div>
                  <div>{formatDateLocal(p.date)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
