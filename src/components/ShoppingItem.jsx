export default function ShoppingItem({ item, onUpdateAmount, onTogglePurchased }) {
  return (
    <li>
      <section>
        <input
          type="checkbox"
          checked={item.isPurchased}
          onChange={() => onTogglePurchased(item.id)}
        />

        <label className={item.isPurchased ? 'checked' : ''}>
          {item.title}
        </label>

        <label className='amount-label-display-none' htmlFor={`amount-${item.id}`}>
          Antall:
        </label>
        <input
          id={`amount-${item.id}`}
          type="number"
          className='shop-item-amount'
          value={item.amount}
          onChange={(e) => onUpdateAmount(item.id, e.target.value)}
          min="1"
        />
      </section>
    </li>
  )
}
