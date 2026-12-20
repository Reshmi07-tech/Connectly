
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { user, token, login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const profile = response.data.user || response.data.data;

        if (profile) {
          setUsername(profile.username || "");
          setBio(profile.bio || "");
          setProfilePicture(profile.profilePicture || "");
        }
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Unable to load profile"
        );
      }
    };

    if (token) fetchProfile();
  }, [token]);

  const updateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.put(
        "http://localhost:5001/api/users/profile",
        {
          username,
          bio,
          profilePicture,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser =
        response.data.user || response.data.data || {
          ...user,
          username,
          bio,
          profilePicture,
        };

      login(updatedUser, token);
      setMessage("Profile updated successfully! 💙");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Profile update failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    marginTop: "9px",
    marginBottom: "22px",
    background: "#000000",
    color: "white",
    border: "1px solid #00A3FE",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none"
  };

  const buttonStyle = {
    width: "100%",
    padding: "15px",
    background: "linear-gradient(90deg, #00A3FE, #FC1D95)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000000",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif"
    }}>

      <div style={{
        maxWidth: "650px",
        margin: "auto",
        background: "#0b0b12",
        padding: "35px",
        borderRadius: "20px",
        border: "1px solid #00A3FE",
        boxShadow: "0 0 30px rgba(0,163,254,0.12)"
      }}>

        <img
          src="/connectly-logo.png"
          alt="Connectly Logo"
          style={{
            width: "75px",
            height: "75px",
            objectFit: "contain",
            display: "block",
            margin: "0 auto 10px"
          }}
        />

        <h1 style={{
          color: "#00A3FE",
          textAlign: "center",
          fontSize: "30px",
          marginBottom: "8px"
        }}>
          My Profile 
        </h1>

        <p style={{
          color: "#aab7ca",
          textAlign: "center",
          marginBottom: "25px"
        }}>
          Manage your Connectly identity.
        </p>

        <div style={{
          width: "115px",
          height: "115px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #00A3FE, #FC1D95)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "25px auto",
          fontSize: "42px",
          fontWeight: "bold",
          overflow: "hidden",
          border: "3px solid #00A3FE",
          boxShadow: "0 0 20px rgba(0,163,254,0.3)"
        }}>
          {profilePicture ? (
            <img
              src={profilePicture}
              alt="Profile"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
          ) : (
            username.charAt(0).toUpperCase()
          )}
        </div>

        <form onSubmit={updateProfile}>

          <label style={{ color: "#00A3FE", fontWeight: "bold" }}>
            Username
          </label>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={inputStyle}
          />

          <label style={{ color: "#00A3FE", fontWeight: "bold" }}>
            Bio
          </label>

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            maxLength={250}
            placeholder="Tell something about yourself..."
            style={{
              ...inputStyle,
              minHeight: "110px",
              resize: "vertical"
            }}
          />

          <label style={{ color: "#00A3FE", fontWeight: "bold" }}>
            Profile Picture URL
          </label>

          <input
            value={profilePicture}
            onChange={(e) => setProfilePicture(e.target.value)}
            placeholder="Paste image URL"
            style={inputStyle}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...buttonStyle,
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Saving..." : "Save Profile "}
          </button>

        </form>

        {message && (
          <p style={{
            color: message.includes("successfully") ? "#00A3FE" : "#FC1D95",
            textAlign: "center",
            marginTop: "20px",
            fontWeight: "bold"
          }}>
            {message}
          </p>
        )}

        <button
          onClick={() => navigate("/feed")}
          style={{
            ...buttonStyle,
            background: "#15151f",
            border: "1px solid #FC1D95",
            marginTop: "15px"
          }}
        >
          ← Back to Feed
        </button>

      </div>
    </div>
  );
}

export default Profile;
