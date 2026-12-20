
import { useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5001/api/posts",
        { caption, image },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/feed");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create post"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "15px",
    marginTop: "15px",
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
    marginTop: "18px",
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
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "25px 15px",
      fontFamily: "Arial, sans-serif"
    }}>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#0b0b12",
          padding: "35px",
          borderRadius: "20px",
          width: "100%",
          maxWidth: "480px",
          border: "1px solid #00A3FE",
          boxShadow: "0 0 30px rgba(0,163,254,0.12)"
        }}
      >

        <div style={{ textAlign: "center" }}>

          <img
            src="/connectly-logo.png"
            alt="Connectly Logo"
            style={{
              width: "85px",
              height: "85px",
              objectFit: "contain"
            }}
          />

          <h1 style={{
            color: "#00A3FE",
            fontSize: "30px",
            margin: "12px 0"
          }}>
            Create Post 
          </h1>

          <p style={{
            color: "#aab7ca",
            fontSize: "14px",
            marginBottom: "25px"
          }}>
            Share your moments with the Connectly community.
          </p>

        </div>

        <label style={{
          color: "#00A3FE",
          fontWeight: "bold"
        }}>
          Your Caption
        </label>

        <textarea
          placeholder="What's on your mind?"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          rows="5"
          style={{
            ...inputStyle,
            resize: "vertical",
            lineHeight: "1.6"
          }}
        />

        <label style={{
          color: "#00A3FE",
          fontWeight: "bold",
          display: "block",
          marginTop: "15px"
        }}>
          Image URL (Optional)
        </label>

        <input
          type="text"
          placeholder="Paste your image URL here..."
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={inputStyle}
        />

        {image.trim() && (
          <div style={{
            marginTop: "18px",
            padding: "12px",
            background: "#000000",
            border: "1px solid #26364d",
            borderRadius: "12px"
          }}>
            <p style={{
              color: "#FC1D95",
              fontSize: "13px",
              fontWeight: "bold"
            }}>
              Image Preview
            </p>

            <img
              src={image}
              alt="Post Preview"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              onLoad={(e) => {
                e.currentTarget.style.display = "block";
              }}
              style={{
                width: "100%",
                maxHeight: "230px",
                objectFit: "cover",
                borderRadius: "9px"
              }}
            />
          </div>
        )}

        {error && (
          <p style={{
            color: "#FC1D95",
            marginTop: "15px",
            fontSize: "14px"
          }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || (!caption.trim() && !image.trim())}
          style={{
            ...buttonStyle,
            opacity: loading || (!caption.trim() && !image.trim())
              ? 0.6
              : 1
          }}
        >
          {loading ? "Posting..." : "Share Post 🚀"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/feed")}
          style={{
            width: "100%",
            padding: "13px",
            marginTop: "12px",
            background: "#15151f",
            color: "#FC1D95",
            border: "1px solid #FC1D95",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          ← Back to Feed
        </button>

        <p style={{
          textAlign: "center",
          color: "#65758b",
          fontSize: "11px",
          marginTop: "25px",
          letterSpacing: "2px"
        }}>
          CONNECT. SHARE. GROW.
        </p>

      </form>
    </div>
  );
}

export default CreatePost;
