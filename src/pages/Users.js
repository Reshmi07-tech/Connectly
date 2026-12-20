
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";

function Users() {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5001/api/users",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUsers(response.data.users || response.data.data || []);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          "Unable to load users. API route may not be available yet."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchUsers();
  }, [token]);

  const handleFollow = async (userId) => {
    try {
      const response = await axios.put(
        `http://localhost:5001/api/users/${userId}/follow`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers((previous) =>
        previous.map((item) =>
          item._id === userId
            ? {
                ...item,
                followers: response.data.following
                  ? [...(item.followers || []), user?._id]
                  : (item.followers || []).filter((id) => {
                      const followerId =
                        typeof id === "object" ? id._id : id;
                      return String(followerId) !== String(user?._id || user?.id);
                    }),
              }
            : item
        )
      );

      setMessage(response.data.message || "Follow status updated! 💙");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to follow user"
      );
    }
  };

  const buttonStyle = {
    background: "linear-gradient(90deg, #00A3FE, #FC1D95)",
    color: "white",
    padding: "12px 22px",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px"
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000000",
      color: "white",
      padding: "35px 20px",
      fontFamily: "Arial, sans-serif"
    }}>

      <div style={{
        maxWidth: "900px",
        margin: "auto"
      }}>

        <div style={{ textAlign: "center", marginBottom: "35px" }}>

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
            fontSize: "32px",
            margin: "10px 0"
          }}>
            Discover People 
          </h1>

          <p style={{ color: "#aab7ca" }}>
            Find amazing people and grow your Connectly community.
          </p>

          <button
            onClick={() => navigate("/feed")}
            style={{
              ...buttonStyle,
              background: "#15151f",
              border: "1px solid #00A3FE",
              marginTop: "15px"
            }}
          >
            ← Back to Feed
          </button>

        </div>

        {message && (
          <p style={{
            color: "#FC1D95",
            textAlign: "center",
            marginBottom: "20px"
          }}>
            {message}
          </p>
        )}

        {loading ? (
          <p style={{ textAlign: "center", color: "#00A3FE" }}>
            Loading Connectly community...
          </p>
        ) : users.filter((item) => item._id !== user?._id).length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "35px",
            background: "#0b0b12",
            border: "1px solid #26364d",
            borderRadius: "15px"
          }}>
            <h3 style={{ color: "#00A3FE" }}>
              No other users found.
            </h3>
            <p style={{ color: "#aab7ca" }}>
              Invite your friends to join Connectly!
            </p>
          </div>
        ) : (
          users
            .filter((item) => item._id !== user?._id)
            .map((item) => {

              const isFollowing = (item.followers || []).some((follower) => {
                if (!follower) return false;

                const followerId =
                  typeof follower === "object"
                    ? follower._id
                    : follower;

                return String(followerId) === String(user?._id || user?.id);
              });

              return (
                <div
                  key={item._id}
                  style={{
                    background: "#0b0b12",
                    padding: "22px",
                    borderRadius: "16px",
                    border: "1px solid #26364d",
                    marginTop: "18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "15px",
                    flexWrap: "wrap",
                    boxShadow: "0 5px 20px rgba(0,163,254,0.06)"
                  }}
                >

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "17px",
                    flex: 1,
                    minWidth: "200px"
                  }}>

                    <div style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #00A3FE, #FC1D95)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      overflow: "hidden",
                      fontSize: "25px",
                      fontWeight: "bold",
                      flexShrink: 0
                    }}>
                      {item.profilePicture ? (
                        <img
                          src={item.profilePicture}
                          alt={item.username}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                          }}
                        />
                      ) : (
                        item.username?.charAt(0).toUpperCase()
                      )}
                    </div>

                    <div>
                      <h3 style={{
                        margin: "0 0 8px",
                        color: "#ffffff"
                      }}>
                        {item.username}
                      </h3>

                      <p style={{
                        color: "#aab7ca",
                        margin: 0,
                        fontSize: "14px"
                      }}>
                        {item.bio || "Connect with me on Connectly!"}
                      </p>

                      <p style={{
                        color: "#00A3FE",
                        fontSize: "13px",
                        marginBottom: 0
                      }}>
                        {item.followers?.length || 0} Followers
                      </p>
                    </div>

                  </div>

                  <button
                    onClick={() => handleFollow(item._id)}
                    style={{
                      ...buttonStyle,
                      background: isFollowing
                        ? "#15151f"
                        : "linear-gradient(90deg, #00A3FE, #FC1D95)",
                      border: isFollowing
                        ? "1px solid #FC1D95"
                        : "none"
                    }}
                  >
                    {isFollowing ? "Unfollow" : "Follow +"}
                  </button>

                </div>
              );
            })
        )}

        <p style={{
          textAlign: "center",
          color: "#65758b",
          marginTop: "45px",
          fontSize: "12px",
          letterSpacing: "2px"
        }}>
          CONNECT. SHARE. GROW.
        </p>

      </div>
    </div>
  );
}

export default Users;
