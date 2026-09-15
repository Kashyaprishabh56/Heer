type PetalFieldProps = {
  variant?: 'rose' | 'cream'
}

const petals = [
  ['7%', '7%', '0s', '17deg'],
  ['18%', '35%', '2.4s', '-12deg'],
  ['31%', '12%', '5.1s', '42deg'],
  ['43%', '66%', '1.2s', '-31deg'],
  ['56%', '19%', '6.3s', '23deg'],
  ['68%', '50%', '3.6s', '-42deg'],
  ['82%', '9%', '4.2s', '12deg'],
  ['91%', '58%', '7.1s', '-19deg'],
]

export function PetalField({ variant = 'rose' }: PetalFieldProps) {
  return (
    <div aria-hidden="true" className={`petal-field petal-field--${variant}`}>
      {petals.map(([left, top, delay, rotate], index) => (
        <span
          className="petal"
          key={`${left}-${top}`}
          style={{
            left,
            top,
            animationDelay: delay,
            transform: `rotate(${rotate})`,
            opacity: 0.35 + (index % 3) * 0.16,
          }}
        />
      ))}
    </div>
  )
}
