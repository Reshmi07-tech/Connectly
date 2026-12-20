
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";

function Notifications() {
  const { token: authToken } = useAuth();

  const token = authToken || localStorage.getItem("token") || "";

  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5001/api/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNotifications(response.data.notifications || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load notifications"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchNotifications();
    } else {
      setError("Please login to view notifications.");
      setLoading(false);
    }
  }, [token]);

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(
        `http://localhost:5001/api/notifications/${notificationId}/read`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === notificationId
            ? { ...item, isRead: true }
            : item
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update notification"
      );
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000000",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif"
    }}>

      <div style={{
        maxWidth: "800px",
        margin: "auto"
      }}>

        <div style={{
          textAlign: "center",
          marginBottom: "35px"
        }}>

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
            fontSize: "34px",
            margin: "10px 0"
          }}>
            Notifications 
          </h1>

          <p style={{
            color: "#aab7ca",
            marginBottom: "15px"
          }}>
            Stay updated with your Connectly community.
          </p>

          <div style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "#0b0b12",
            border: "1px solid #00A3FE",
            borderRadius: "25px",
            color: "#00A3FE",
            fontWeight: "bold",
            fontSize: "14px"
          }}>
            {unreadCount} Unread Notifications
          </div>

        </div>

        {loading && (
          <p style={{
            color: "#00A3FE",
            textAlign: "center"
          }}>
            Loading notifications...
          </p>
        )}

        {error && (
          <p style={{
            color: "#FC1D95",
            textAlign: "center"
          }}>
            {error}
          </p>
        )}

        {!loading && !error && notifications.length === 0 && (
          <div style={{
            background: "#0b0b12",
            padding: "40px 20px",
            borderRadius: "18px",
            textAlign: "center",
            border: "1px solid #26364d"
          }}>
            <h2 style={{ color: "#00A3FE" }}>
              No notifications yet 
            </h2>

            <p style={{ color: "#aab7ca" }}>
              Your notifications will appear here when someone
              follows, likes or comments on your posts.
            </p>
          </div>
        )}

        {notifications.map((item) => (
          <div
            key={item._id}
            style={{
              background: item.isRead ? "#0b0b12" : "#101b2b",
              border: item.isRead
                ? "1px solid #26364d"
                : "1px solid #00A3FE",
              padding: "20px",
              borderRadius: "15px",
              marginBottom: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
              boxShadow: item.isRead
                ? "none"
                : "0 0 15px rgba(0,163,254,0.08)"
            }}
          >

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              flex: 1
            }}>

              <div style={{
                width: "48px",
                height: "48px",
                minWidth: "48px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #00A3FE, #FC1D95)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "22px"
              }}>
                🔔
              </div>

              <div>
                <strong style={{ color: "#00A3FE" }}>
                  {item.sender?.username || "Someone"}
                </strong>

                <p style={{
                  margin: "8px 0",
                  color: "#ffffff",
                  lineHeight: "1.5"
                }}>
                  {item.message}
                </p>

                <small style={{ color: "#8494aa" }}>
                  {new Date(item.createdAt).toLocaleString()}
                </small>
              </div>

            </div>

            {!item.isRead ? (
              <button
                onClick={() => markAsRead(item._id)}
                style={{
                  background: "linear-gradient(90deg, #00A3FE, #FC1D95)",
                  color: "white",
                  border: "none",
                  padding: "11px 16px",
                  borderRadius: "9px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Mark as Read
              </button>
            ) : (
              <span style={{
                color: "#00A3FE",
                fontSize: "13px",
                fontWeight: "bold"
              }}>
                ✓ Read
              </span>
            )}

          </div>
        ))}

        <button
          onClick={() => window.history.back()}
          style={{
            marginTop: "20px",
            background: "#0b0b12",
            color: "#FC1D95",
            border: "1px solid #FC1D95",
            padding: "13px 22px",
            borderRadius: "9px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          ← Go Back
        </button>

        <p style={{
          textAlign: "center",
          color: "#65758b",
          marginTop: "40px",
          fontSize: "12px",
          letterSpacing: "2px"
        }}>
          CONNECT. SHARE. GROW.
        </p>

      </div>
    </div>
  );
}

export default Notifications;
