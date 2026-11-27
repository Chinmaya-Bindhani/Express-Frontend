import { useRef, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'

// Example entries until transfer history is connected.
const transfers = [
  { name: 'Priya S.', amount: '₹1,250', direction: 'Sent', lastTransfer: 'Today' },
  { name: 'Rent account', amount: '₹8,000', direction: 'Sent', lastTransfer: 'Yesterday' },
  { name: 'Rahul K.', amount: '₹900', direction: 'Received', lastTransfer: '3 days ago' },
  { name: 'Utilities', amount: '₹2,400', direction: 'Sent', lastTransfer: '1 week ago' },
  { name: 'Amit P.', amount: '₹500', direction: 'Received', lastTransfer: '2 weeks ago' },
]

export default function FrequentTransfers() {
  const [selected, setSelected] = useState(0)
  const lastWheel = useRef(0)
  const touchStart = useRef(null)

  function move(step) {
    setSelected(index => index + step)
  }

  function handleWheel(event) {
    if (event.deltaY === 0 || Date.now() - lastWheel.current < 80) return
    lastWheel.current = Date.now()
    move(event.deltaY > 0 ? 1 : -1)
  }

  function row(index) {
    const offset = index - selected
    const transfer = transfers[((index % transfers.length) + transfers.length) % transfers.length]
    const Icon = transfer.direction === 'Sent' ? ArrowUpRight : ArrowDownLeft
    const distance = Math.abs(offset)
    const angle = offset * 30
    const radians = angle * Math.PI / 180
    const radius = 90
    const y = Math.sin(radians) * radius
    const z = (Math.cos(radians) - 1) * radius
    const style = {
      top: 'calc(50% - 18px)',
      transform: `translate3d(0, ${y}px, ${z}px) rotateX(${-angle}deg)`,
    }
    const content = (
      <>
        <Icon size={15} className={transfer.direction === 'Sent' ? 'text-orange-600' : 'text-green-700'} aria-hidden="true" />
        <span className="min-w-0 flex-1 truncate">{transfer.name}</span>
        <span className="flex shrink-0 flex-col items-end leading-tight">
          <span className="text-xs text-gray-700">{transfer.amount}</span>
          <span className="text-[10px] text-gray-500">{transfer.lastTransfer}</span>
        </span>
      </>
    )

    return (
      <button
        key={index}
        type="button"
        role="option"
        aria-selected={offset === 0}
        onClick={() => move(offset)}
        aria-label={`${transfer.name}, ${transfer.amount} ${transfer.direction.toLowerCase()}, ${transfer.lastTransfer}`}
        style={style}
        className={`absolute left-0 flex h-9 w-full items-center gap-1.5 px-1.5 text-left transition-[transform,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
          offset === 0
            ? 'text-sm font-semibold text-gray-900 opacity-100'
            : distance === 1
              ? 'text-xs text-gray-500 opacity-55 hover:opacity-80'
              : distance === 2
                ? 'text-xs text-gray-500 opacity-30 hover:opacity-70'
                : 'text-xs text-gray-500 opacity-0'
        }`}
      >
        {content}
      </button>
    )
  }

  return (
    <section className="mb-3 rounded-3xl px-0.1 py-2" aria-label="Frequent transfers">
      <h2 className="text-sm font-semibold text-gray-900">Frequent transfers</h2>
      <div
        role="listbox"
        tabIndex={0}
        aria-label="Frequent transfers. Scroll or use arrow keys to choose a person."
        onWheel={handleWheel}
        onTouchStart={event => { touchStart.current = event.touches[0].clientY }}
        onTouchEnd={event => {
          if (touchStart.current === null) return
          const distance = touchStart.current - event.changedTouches[0].clientY
          if (Math.abs(distance) > 20) move(distance > 0 ? 1 : -1)
          touchStart.current = null
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            move(event.key === 'ArrowDown' ? 1 : -1)
          }
        }}
        className="relative my-1 h-52 overflow-hidden rounded-2xl outline-none [perspective:400px] [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-gray-500"
      >
        {[-3, -2, -1, 0, 1, 2, 3].map(offset => row(selected + offset))}
      </div>
    </section>
  )
}
