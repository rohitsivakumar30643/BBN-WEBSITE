import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="bbn-home">
      <section className="bbn-hero" id="home">
        <div className="bbn-hero-grid" aria-hidden="true" />
        <div className="bbn-hero-ambient" aria-hidden="true" />

        <div className="bbn-container">
          <div className="bbn-hero-layout">
            <div className="bbn-hero-copy">
              <p className="bbn-kicker">
                <span className="bbn-status-dot" />
                BROAD BAND NETWORKS · STUDENT COMMUNITY
              </p>

              <h1>
                Ideas connect.
                <br />
                <span className="bbn-nowrap">Innovation begins.</span>
              </h1>

              <p className="bbn-hero-description">
                A student community to explore technology, share creativity, and
                turn curious ideas into meaningful work.
              </p>

              <div className="bbn-actions">
                <Link className="bbn-button bbn-button-primary" to="/register">
                  Join BBN <span>↗</span>
                </Link>

                <Link className="bbn-button bbn-button-secondary" to="/about">
                  Explore BBN <span>→</span>
                </Link>
              </div>

              <div className="bbn-hero-caption">
                <span>CONNECT</span>
                <i aria-hidden="true" />
                <span>CREATE</span>
                <i aria-hidden="true" />
                <span>CONTRIBUTE</span>
              </div>
            </div>

            <div className="bbn-visual-stage">
              <div
                className="bbn-network-art"
                role="img"
                aria-label="Abstract illustration of a connected BBN network"
              >
                <div className="bbn-orbit bbn-orbit-one" />
                <div className="bbn-orbit bbn-orbit-two" />
                <div className="bbn-orbit bbn-orbit-three" />

                <div className="bbn-network-core">
                  <img src="/images/bbn-logo.png" alt="Broad Band Networks logo" />
                </div>

                <span className="bbn-node bbn-node-one" />
                <span className="bbn-node bbn-node-two" />
                <span className="bbn-node bbn-node-three" />
                <span className="bbn-node bbn-node-four" />
                <span className="bbn-node bbn-node-five" />

                <span className="bbn-art-label bbn-art-label-top">
                  COLLABORATE / 01
                </span>
                <span className="bbn-art-label bbn-art-label-bottom">
                  A NETWORK OF POSSIBILITIES
                </span>
              </div>

              <div className="bbn-floating-pills" aria-hidden="true">
                <div className="bbn-pill-card">
                  <strong>06 WINGS</strong>
                  <span>Tech · Design · Media · PR · Draft · Events</span>
                </div>
                <div className="bbn-pill-card">
                  <strong>NATIONAL MILESTONE</strong>
                  <span>1st Prize · Juniper Challenge 2026</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bbn-hero-bottom">
            <span>01 — SINGLE-SCREEN COMMUNITY HUB</span>
            <Link to="/projects">EXPLORE PROJECTS →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}