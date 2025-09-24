export default class Queue {
  constructor(){
    this._items = []
  }
  // Inserta y ordena por fecha ascendente (más antigua primero)
  enqueue(value){
    this._items.push(value)
    this._items.sort((a, b) => new Date(a.date) - new Date(b.date))
  }
  // Atiende al primero (frente)
  dequeue(){ return this._items.shift() }
  // Revisa el primero sin eliminar
  peek(){ return this._items[0] }
  // ¿Está vacía?
  isEmpty(){ return this._items.length === 0 }
  // Tamaño
  size(){ return this._items.length }
  // Snapshot desde el frente -> final
  toArrayFrontFirst(){ return [...this._items] }
  // Debug
  print(){ console.table(this.toArrayFrontFirst()) }
}
