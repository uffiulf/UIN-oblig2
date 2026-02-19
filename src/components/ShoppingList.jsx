import ShoppingItem from './ShoppingItem'

export default function ShoppingList({ items, onUpdateAmount, onTogglePurchased }) {
  return (
    <ul className='shoppinglist'>
      {items.map(item => (
        <ShoppingItem
          key={item.id}
          item={item}
          onUpdateAmount={onUpdateAmount}
          onTogglePurchased={onTogglePurchased}
        />
      ))}
    </ul>
  )
}
