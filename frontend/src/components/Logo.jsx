import { Link } from 'react-router-dom'

const Logo = ({ className = "", size = "default" }) => {
  const sizes = {
    small: "h-8",
    default: "h-10", 
    large: "h-12"
  }

  return (
    <Link to="/" className={`inline-flex items-center ${className}`}>
      <img 
        src="/fluxo-logo.png" 
        alt="Fluxo - Creative Agency & Design Studio" 
        className={`${sizes[size]} w-auto object-contain`}
      />
    </Link>
  )
}

export default Logo