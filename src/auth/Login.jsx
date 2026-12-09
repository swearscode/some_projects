import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "./AuthProvider"

export default function Login() {
  const { login, signup } = useContext(AuthContext)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const doLogin = async () => {
    setErr(null)
    setLoading(true)
    try {
      await login(email, password)
      navigate("/dashboard")
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  const doSignup = async () => {
    setErr(null)
    setLoading(true)
    try {
      await signup(email, password)
      navigate("/dashboard")
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  const disabled = loading || !email.trim() || !password

  return (
    <div className="auth">
      <h3>Sign in / Sign up (local)</h3>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
      />
      <input
        placeholder="Password (min 4 chars)"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={loading}
      />

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={doLogin} disabled={disabled}>Login</button>
        <button onClick={doSignup} disabled={disabled || password.length < 4}>Sign up</button>
      </div>
      {err && <div style={{ color: "red", marginTop: 8 }}>{err}</div>}
    </div>
  )
}
