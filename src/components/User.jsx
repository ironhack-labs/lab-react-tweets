
export default function user({ name, handle}) {
  return (
    <span className="user">
        <span className= "name">{name}</span>
        <span className="handle">@{handle}</span>
    </span>
  )
}
