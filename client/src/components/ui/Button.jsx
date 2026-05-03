
function Button ({onClick, className, text, icon}){
  return (
    <button
      className={`flex items-center gap-2 ${className || ""}`}
      onClick={onClick}
      type="button"
    >
      {text}
      {icon && <span>{icon}</span>}
    </button>
  )
}

export default Button;
