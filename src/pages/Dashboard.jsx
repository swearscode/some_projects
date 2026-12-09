import { useContext } from "react"
import { AuthContext } from "../auth/AuthProvider"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  return (
    <div>
      <h2>Your Maps</h2>
      <button onClick={() => navigate("/map/default")}>
        Open Map
      </button>
      <p>{user.email}</p>
    </div>
  )
}
