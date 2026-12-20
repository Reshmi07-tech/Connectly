
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import { disconnectSocket } from "../socket";

function Feed() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState({});

  const fetchPosts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5001/api/posts"
      );
      setPosts(response.data.posts || response.data.data || []);
    } catch (error) {
      console.log("Error loading posts:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLike = async (postId) => {
    try {
      await axios.put(
        `http://localhost:5001/api/posts/${postId}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      fetchPosts();
    } catch (error) {
      alert("Unable to like post");
    }
  };

  const handleComment = async (postId) => {
    const text = comments[postId];

    if (!text || !text.trim()) return;

    try {
      await axios.post(
        `http://localhost:5001/api/posts/${postId}/comment`,
        { text },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setComments((previous) => ({
        ...previous,
        [postId]: ""
      }));

      fetchPosts();
    } catch (error) {
      alert("Unable to add comment");
    }
  };

  const handleLogout = () => {
    disconnectSocket();
    logout();
    navigate("/login");
  };

  const navButton = {
    background: "#111820",
    color: "white",
    border: "1px solid #00A3FE",
    padding: "11px 16px",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000000",
      color: "white",
      padding: "25px 5%",
      fontFamily: "Arial, sans-serif"
    }}>

      {/* HEADER */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        borderBottom: "1px solid #00A3FE",
        paddingBottom: "20px"
      }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          <img
            src="/connectly-logo.png"
            alt="Connectly Logo"
            style={{
              width: "55px",
              height: "55px",
              objectFit: "contain"
            }}
          />

          <h1 style={{
            margin: 0,
            fontSize: "30px",
            fontWeight: "bold",
            color: "#ffffff"
          }}>
            Connectly<span style={{ color: "#FC1D95" }}>.</span>
          </h1>
        </div>

        <div style={{
          display: "flex",
          gap: "9px",
          flexWrap: "wrap"
        }}>

          <button
            style={navButton}
            onClick={() => navigate("/profile")}
          >
            👤 Profile
          </button>

          <button
            style={navButton}
            onClick={() => navigate("/users")}
          >
            👥 Discover
          </button>

          <button
            style={navButton}
            onClick={() => navigate("/notifications")}
          >
            🔔 Notifications
          </button>

          <button
            style={navButton}
            onClick={() => navigate("/chat")}
          >
            💬 Chat
          </button>

          <button
            style={{
              ...navButton,
              background: "#FC1D95",
              border: "none"
            }}
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      </header>

      {/* WELCOME SECTION */}
      <section style={{
        marginTop: "35px",
        padding: "35px",
        background: "linear-gradient(120deg, #00182b, #080b12, #000000)",
        border: "1px solid #00A3FE",
        borderRadius: "18px"
      }}>

        <p style={{
          color: "#00A3FE",
          letterSpacing: "3px",
          fontSize: "12px",
          fontWeight: "bold"
        }}>
          YOUR SOCIAL COMMUNITY
        </p>

        <h1 style={{ fontSize: "32px" }}>
          Welcome, {user?.username || "User"}! 
        </h1>

        <p style={{ color: "#aab7ca" }}>
          Share your moments. Connect with people. Build your community.
        </p>

        <button
          onClick={() => navigate("/create-post")}
          style={{
            background: "#00A3FE",
            color: "white",
            border: "none",
            padding: "13px 23px",
            borderRadius: "9px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "12px"
          }}
        >
          + Create New Post
        </button>

      </section>

      {/* COMMUNITY FEED */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        marginTop: "40px",
        marginBottom: "20px"
      }}>

        <div>
          <h2 style={{ marginBottom: "5px" }}>
            Community Feed
          </h2>

          <p style={{ color: "#8796aa", marginTop: 0 }}>
            Explore what's happening in Connectly.
          </p>
        </div>

        <button onClick={fetchPosts} style={navButton}>
          ↻ Refresh
        </button>

      </div>

      {/* POSTS */}
      {loading ? (
        <p>Loading posts...</p>
      ) : posts.length === 0 ? (
        <div style={{
          background: "#111820",
          padding: "35px",
          borderRadius: "15px",
          textAlign: "center"
        }}>
          <h2>Nothing here yet! </h2>

          <p style={{ color: "#aab7ca" }}>
            Be the first to share something with your community.
          </p>
        </div>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            style={{
              background: "#111820",
              padding: "22px",
              marginBottom: "22px",
              borderRadius: "15px",
              border: "1px solid #26364d",
              maxWidth: "700px"
            }}
          >

            <h3 style={{ color: "#00A3FE" }}>
              👤 {post.user?.username || "Connectly User"}
            </h3>

            <p style={{ lineHeight: "1.6" }}>
              {post.caption}
            </p>

            {post.image && (
              <img
                src={post.image}
                alt="Post"
                style={{
                  width: "100%",
                  maxHeight: "500px",
                  objectFit: "cover",
                  borderRadius: "12px"
                }}
              />
            )}

            {/* LIKE AND COMMENTS COUNT */}
            <div style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              marginTop: "18px",
              flexWrap: "wrap"
            }}>

              <button
                onClick={() => handleLike(post._id)}
                style={{
                  ...navButton,
                  background: "#00A3FE",
                  border: "none"
                }}
              >
                ❤️ Like ({post.likes?.length || 0})
              </button>

              <span style={{ color: "#aab7ca" }}>
                💬 {post.comments?.length || 0} Comments
              </span>

            </div>

            {/* ADD COMMENT */}
            <div style={{
              display: "flex",
              gap: "8px",
              marginTop: "20px"
            }}>

              <input
                type="text"
                placeholder="Write a comment..."
                value={comments[post._id] || ""}
                onChange={(e) =>
                  setComments((previous) => ({
                    ...previous,
                    [post._id]: e.target.value
                  }))
                }
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: "12px",
                  background: "#000000",
                  color: "white",
                  border: "1px solid #00A3FE",
                  borderRadius: "8px"
                }}
              />

              <button
                onClick={() => handleComment(post._id)}
                style={{
                  background: "#FC1D95",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 15px",
                  cursor: "pointer"
                }}
              >
                Comment
              </button>

            </div>

            {/* DISPLAY COMMENTS */}
            {post.comments?.map((comment, index) => (
              <p key={comment._id || index}>
                <strong style={{ color: "#FC1D95" }}>
                  {comment.user?.username || "User"}:
                </strong>{" "}
                {comment.text}
              </p>
            ))}

          </div>
        ))
      )}

      {/* FOOTER */}
      <footer style={{
        textAlign: "center",
        color: "#65758b",
        padding: "35px 0"
      }}>
        Made with 💙 by Connectly
      </footer>

    </div>
  );
}

export default Feed;
