
import { useEffect, useState, useCallback, useRef } from "react";
import axios from "axios";
import { useAuth } from "../AuthContext";
import socket from "../socket";

function Chat() {
  const { token: authToken } = useAuth();

  const [friendId, setFriendId] = useState(
    "6b277b5036549097e4f9da3d"
  );

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  const token =
    authToken || localStorage.getItem("token") || "";

  const bottomRef = useRef(null);

  const fetchMessages = useCallback(async () => {
    try {
      if (!token) {
        setError("Login token not found. Please login again.");
        return;
      }

      const response = await axios.get(
        `http://localhost:5001/api/messages/${friendId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages(
        response.data.messages ||
        response.data.data ||
        []
      );

      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load messages"
      );
    }
  }, [friendId, token]);

  useEffect(() => {
    if (token && friendId.trim()) {
      fetchMessages();
    }
  }, [fetchMessages, friendId, token]);

  useEffect(() => {
    if (token && !socket.connected) {
      socket.auth = { token };
      socket.connect();
    }

    const handleNewMessage = (newMessage) => {
      setMessages((previous) => {
        if (previous.some((item) => item._id === newMessage._id)) {
          return previous;
        }

        return [...previous, newMessage];
      });
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [token]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    if (!socket.connected) {
      setError("Chat connection unavailable. Please login again.");
      return;
    }

    socket.emit(
      "sendMessage",
      {
        receiverId: friendId,
        message: message.trim(),
      },
      (response) => {
        if (response?.success) {
          setMessage("");
          setError("");
          fetchMessages();
        } else {
          setError(response?.message || "Message sending failed");
        }
      }
    );
  };

  const isMyMessage = (item) => {
    const senderId =
      typeof item.sender === "object"
        ? item.sender?._id
        : item.sender;

    const currentUserId = JSON.parse(
      localStorage.getItem("user") || "null"
    )?._id;

    return String(senderId) === String(currentUserId);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#000000",
      color: "white",
      padding: "25px 15px",
      fontFamily: "Arial, sans-serif"
    }}>

      <div style={{
        maxWidth: "850px",
        margin: "auto"
      }}>

        <div style={{
          textAlign: "center",
          marginBottom: "25px"
        }}>

          <img
            src="/connectly-logo.png"
            alt="Connectly Logo"
            style={{
              width: "75px",
              height: "75px",
              objectFit: "contain"
            }}
          />

          <h1 style={{
            color: "#00A3FE",
            fontSize: "30px",
            margin: "8px 0"
          }}>
            Connectly Chat 
          </h1>

          <p style={{
            color: "#aab7ca",
            fontSize: "14px"
          }}>
            Real-time conversations. Real connections.
          </p>

        </div>

        <div style={{
          background: "#0b0b12",
          border: "1px solid #00A3FE",
          padding: "18px",
          borderRadius: "15px",
          marginBottom: "18px"
        }}>

          <label style={{
            color: "#00A3FE",
            fontWeight: "bold",
            display: "block",
            marginBottom: "10px"
          }}>
            Friend User ID
          </label>

          <input
            type="text"
            placeholder="Enter Friend User ID"
            value={friendId}
            onChange={(e) => setFriendId(e.target.value)}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "13px",
              background: "#000000",
              color: "white",
              border: "1px solid #26364d",
              borderRadius: "9px",
              outline: "none",
              fontSize: "14px"
            }}
          />

        </div>

        <div style={{
          background: "#0b0b12",
          border: "1px solid #26364d",
          borderRadius: "16px",
          padding: "20px",
          minHeight: "350px",
          maxHeight: "480px",
          overflowY: "auto"
        }}>

          <h3 style={{
            color: "#00A3FE",
            borderBottom: "1px solid #26364d",
            paddingBottom: "15px",
            marginTop: 0
          }}>
            Messages
          </h3>

          {error && (
            <p style={{
              color: "#FC1D95",
              textAlign: "center",
              fontSize: "14px"
            }}>
              {error}
            </p>
          )}

          {messages.length === 0 && !error && (
            <div style={{
              textAlign: "center",
              padding: "70px 10px",
              color: "#8494aa"
            }}>
              <h2>💬</h2>
              <p>No messages yet.</p>
              <p>Start a conversation!</p>
            </div>
          )}

          {messages.map((item) => {
            const mine = isMyMessage(item);

            return (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  justifyContent: mine ? "flex-end" : "flex-start",
                  marginBottom: "15px"
                }}
              >

                <div style={{
                  maxWidth: "75%",
                  padding: "13px 16px",
                  borderRadius: mine
                    ? "15px 15px 3px 15px"
                    : "15px 15px 15px 3px",
                  background: mine
                    ? "linear-gradient(135deg, #093E78, #00A3FE)"
                    : "#191923",
                  border: mine
                    ? "1px solid #00A3FE"
                    : "1px solid #FC1D95",
                  boxShadow: mine
                    ? "0 0 12px rgba(0,163,254,0.1)"
                    : "0 0 12px rgba(252,29,149,0.08)",
                  overflowWrap: "anywhere"
                }}>

                  <small style={{
                    color: mine ? "#d5f0ff" : "#FC1D95",
                    fontWeight: "bold"
                  }}>
                    {mine
                      ? "You"
                      : item.sender?.username || "Friend"}
                  </small>

                  <p style={{
                    margin: "7px 0 0",
                    color: "white",
                    lineHeight: "1.5"
                  }}>
                    {item.message}
                  </p>

                </div>

              </div>
            );
          })}

          <div ref={bottomRef} />

        </div>

        <form
          onSubmit={sendMessage}
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px",
            background: "#0b0b12",
            padding: "12px",
            border: "1px solid #26364d",
            borderRadius: "13px"
          }}
        >

          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              flex: 1,
              minWidth: 0,
              padding: "13px",
              background: "#000000",
              color: "white",
              border: "1px solid #00A3FE",
              borderRadius: "9px",
              outline: "none",
              fontSize: "14px"
            }}
          />

          <button
            type="submit"
            disabled={!message.trim()}
            style={{
              background: "linear-gradient(90deg, #00A3FE, #FC1D95)",
              color: "white",
              border: "none",
              padding: "12px 22px",
              borderRadius: "9px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Send ➤
          </button>

        </form>

        <p style={{
          textAlign: "center",
          color: "#65758b",
          fontSize: "12px",
          marginTop: "25px",
          letterSpacing: "2px"
        }}>
          CONNECT. SHARE. GROW.
        </p>

      </div>
    </div>
  );
}

export default Chat;
