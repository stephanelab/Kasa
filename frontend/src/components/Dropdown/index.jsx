import { useState } from "react"
import Close from "../../assets/icon_close.svg"
import "./styles.scss"

function Dropdown({ title, content, className }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    // Affichage du dropdown
    <div className={`dropdown ${isOpen ? "dropdown--opened" : ""}`}>
      {/* Affichage du titre et de la flèche d'ouverture/fermeture */}
      <button className={`dropdown__button ${className || ""}`}>
        {title}
        <img
          className="dropdown__icon"
          src={Close}
          onClick={() => setIsOpen(!isOpen)}
        ></img>
      </button>
      {/* Affichage du contenu */}
      <div className="dropdown__panel">
        <div className="dropdown__content">{content}</div>
      </div>
    </div>
  )
}

export default Dropdown
