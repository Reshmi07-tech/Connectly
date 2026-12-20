
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { connectSocket } from "../socket";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5001/api/auth/register",
        { username, email, password }
      );

      const { token, user } = response.data;

      login(user, token);
      connectSocket(token);

      navigate("/feed");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "15px",
    marginBottom: "18px",
    background: "#000000",
    border: "1px solid #26364d",
    borderRadius: "10px",
    color: "white",
    outline: "none",
    fontSize: "15px"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000000",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "25px",
      fontFamily: "Arial, sans-serif",
      color: "white"
    }}>

      <div style={{
        width: "100%",
        maxWidth: "420px",
        padding: "40px",
        background: "#0b0b12",
        border: "1px solid #00A3FE",
        borderRadius: "22px",
        boxShadow: "0 0 30px rgba(0,163,254,0.15)",
        textAlign: "center"
      }}>

        {/* CONNECTLY LOGO */}
        <img
          src="/connectly-logo.png"
          alt="Connectly Logo"
          style={{
            width: "100px",
            height: "100px",
            objectFit: "contain",
            marginBottom: "10px"
          }}
        />

        <h1 style={{
          fontSize: "30px",
          margin: "5px 0"
        }}>
          Join Connectly <span style={{ color: "#00A3FE" }}></span>
        </h1>

        
        <p style={{
          color: "#aab7ca",
          marginBottom: "30px"
        }}>
          Create your account and meet your community.
        </p>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            minLength={3}
            required
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password (minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
            style={inputStyle}
          />

          {error && (
            <p style={{
              color: "#FC1D95",
              fontSize: "14px",
              marginBottom: "15px"
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              background: "linear-gradient(90deg, #00A3FE, #FC1D95)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "5px"
            }}
          >
            {loading ? "Creating Account..." : "Create Account →"}
          </button>

        </form>

        <p style={{
          color: "#aab7ca",
          marginTop: "25px",
          fontSize: "14px"
        }}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#FC1D95",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Log In
          </Link>
        </p>

        <p style={{
          color: "#65758b",
          fontSize: "12px",
          marginTop: "30px"
        }}>
          CONNECT. SHARE. GROW.
        </p>

      </div>
    </div>
  );
}

export default Register;
