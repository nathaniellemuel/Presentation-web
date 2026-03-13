type DeckLogoProps = {
  className?: string
}

function DeckLogo({ className }: DeckLogoProps) {
  return (
    <svg
      width="129"
      height="40"
      viewBox="0 0 129 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Grapho logo"
      role="img"
    >
      <path
        d="M10 30V10H24.6C29.2 10 32.4 12.8 32.4 17C32.4 20.2 30.5 22.5 27.5 23.2L33 30H27.7L23 24H15.6V30H10ZM15.6 19.7H23.5C25.6 19.7 26.9 18.7 26.9 17C26.9 15.2 25.6 14.3 23.5 14.3H15.6V19.7Z"
        fill="white"
      />
      <path d="M36.4 30V10H42V30H36.4Z" fill="white" />
      <path
        d="M46.4 30V10H59C63.7 10 67 12.9 67 17.1C67 21.4 63.7 24.2 59 24.2H52V30H46.4ZM52 19.9H57.9C60.1 19.9 61.5 18.9 61.5 17.1C61.5 15.3 60.1 14.3 57.9 14.3H52V19.9Z"
        fill="white"
      />
      <path
        d="M70.1 30V10H75.7V17.7H85V10H90.6V30H85V22.3H75.7V30H70.1Z"
        fill="white"
      />
      <path
        d="M103 30.5C96.7 30.5 92.2 26.1 92.2 20C92.2 13.9 96.7 9.5 103 9.5C109.4 9.5 113.9 13.9 113.9 20C113.9 26.1 109.4 30.5 103 30.5ZM103 25.8C106.1 25.8 108.3 23.4 108.3 20C108.3 16.6 106.1 14.2 103 14.2C100 14.2 97.8 16.6 97.8 20C97.8 23.4 100 25.8 103 25.8Z"
        fill="white"
      />
      <path d="M116.6 30V10H122.2V25.3H129V30H116.6Z" fill="white" />
    </svg>
  )
}

export default DeckLogo