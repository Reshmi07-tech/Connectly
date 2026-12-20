
import React from "react";
import {
  Users,
  MessageCircle,
  ImagePlus,
  Heart,
  Search,
  Bell,
  ArrowRight,
  Zap,
  Globe,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import UsersPage from "./pages/Users";
import Notifications from "./pages/Notification";

import "./App.css";

function Home() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <img src="/connectly-logo.png" alt="Connectly" />
          <span>connectly<span className="blue">.</span></span>
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">
            Log In
          </Link>

          <Link to="/register" className="signup-btn">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hero-tag">
            <Zap size={15} />
            YOUR WORLD. YOUR PEOPLE.
          </div>

          <h1>
            Your world.
            <br />
            Your people.
            <br />
            <span>Your Connectly.</span>
          </h1>

          <p>
            Discover people, share your moments and build
            meaningful connections. Your community is just
            one click away.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Join Connectly <ArrowRight size={18} />
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-trust">
            <ShieldCheck size={20} />
            <span>Connect. Share. Chat. Together.</span>
          </div>

        </div>

        {/* SOCIAL PREVIEW */}
        <div className="hero-preview">

          <div className="preview-glow"></div>

          <div className="preview-card">

            <div className="preview-header">
              <div className="preview-brand">
                <img src="/connectly-logo.png" alt="Logo" />
                <span>connectly<span className="blue">.</span></span>
              </div>
              <span className="online-status">● ONLINE</span>
            </div>

            <div className="preview-welcome">
              <span>YOUR COMMUNITY</span>
              <h2>What's happening today?</h2>
              <p>Share your thoughts with the world.</p>
            </div>

            <div className="preview-post">

              <div className="post-user">
                <div className="avatar avatar-one">A</div>
                <div>
                  <h4>Alex Morgan</h4>
                  <span>2 hours ago</span>
                </div>
              </div>

              <p className="post-caption">
                Every connection starts with a simple hello.
                Let's make today meaningful! 
              </p>

              <div className="post-art">
                <div className="art-circle">
                  <Globe size={58} />
                </div>
                <h3>Stay Connected.</h3>
                <span>Share your world with Connectly.</span>
              </div>

              <div className="post-actions">
                <span><Heart size={17} /> 248</span>
                <span><MessageCircle size={17} /> 32</span>
                <span><Users size={17} /> Connect</span>
              </div>

            </div>

            <div className="preview-bottom">
              <Search size={19} />
              <Heart size={19} />
              <ImagePlus size={19} className="active-nav" />
              <MessageCircle size={19} />
              <Bell size={19} />
            </div>

          </div>

          <div className="floating-card floating-one">
            <Heart size={18} />
            <span>Spread some love 💗</span>
          </div>

          <div className="floating-card floating-two">
            <MessageCircle size={18} />
            <span>New connections!</span>
          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="features" id="features">

        <div className="section-heading">
          <span>✦ WHAT MAKES US DIFFERENT</span>
          <h2>
            Everything you need to
            <br />
            <span>connect.</span>
          </h2>
          <p>One platform. Endless possibilities.</p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon"><Users /></div>
            <h3>Find Your People</h3>
            <p>
              Discover new people, build friendships
              and grow your community.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><ImagePlus /></div>
            <h3>Share Moments</h3>
            <p>
              Post photos, share thoughts and let
              everyone see your story.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><MessageCircle /></div>
            <h3>Instant Messaging</h3>
            <p>
              Chat in real time and stay close to
              the people you care about.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><Heart /></div>
            <h3>Meaningful Interactions</h3>
            <p>
              Like, comment and engage with posts
              from your community.
            </p>
          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section className="about" id="about">

        <div className="about-icon">
          <Sparkles size={30} />
        </div>

        <span>THE CONNECTLY EXPERIENCE</span>

        <h2>
          Real people. Real moments.
          <br />
          <span>Real connections.</span>
        </h2>

        <p>
          Your voice matters. Your moments matter.
          Your community starts here.
        </p>

        <Link to="/register" className="primary-btn">
          Become a Member <ArrowRight size={18} />
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <Link to="/" className="logo">
          <img src="/connectly-logo.png" alt="Connectly" />
          <span>connectly<span className="blue">.</span></span>
        </Link>

        <p>© 2026 Connectly. Connect. Share. Chat. Together.</p>

        <a href="#home">Back to top ↑</a>

      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/notifications" element={<Notifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
