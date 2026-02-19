import { useState } from 'react'
import './App.css'
import AddForm from './components/AddForm'
import ShoppingList from './components/ShoppingList'

function App() {
  const items = [
    { id: 1, title: 'Brød', amount: 1, isPurchased: true },
    { id: 2, title: 'Melk', amount: 2, isPurchased: false }
  ]

  const [itemList, setItemList] = useState(items)

  const addItem = (title, amount) => {

    const newId = itemList.length > 0 ? Math.max(...itemList.map(item => item.id)) + 1 : 1;

    const newItem = {
      id: newId,
      title: title,
      amount: parseInt(amount),
      isPurchased: false
    }
    console.log(newItem)
    setItemList([newItem, ...itemList])
  }

  const updateAmount = (id, newAmount) => {
    setItemList(itemList.map(item =>
      item.id === id ? { ...item, amount: Math.max(1, newAmount) } : item
    ))
  }

  const togglePurchased = (id) => {
    setItemList(itemList.map(item =>
      item.id === id ? { ...item, isPurchased: !item.isPurchased } : item
    ))
  }

  return (
    <>
      <section className='shoppinglist-app'>
        <h1>Handleliste</h1>
        <AddForm onAddItem={addItem} />

        <ShoppingList
          items={itemList}
          onUpdateAmount={updateAmount}
          onTogglePurchased={togglePurchased} ß
        />
      </section>
    </>
  )
}

export default App
