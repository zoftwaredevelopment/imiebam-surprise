
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const [noPosition, setNoPosition] = useState({ x: 25, y: 70 });
  const [noClicks, setNoClicks] = useState(0);

  const messages = [
    "I've been hoping you'd say YES! 💗",
    "Come on, IMIEBAM! 🥺",
    "Imagine how cute we'd be together!",
    "Don't leave me hanging! 😂",
    "The YES button is getting bigger...",
    "I'm making it easier for you! ❤️",
    "There's really only one choice now! 💕",
  ];

  const message =
    messages[Math.min(noClicks - 1, messages.length - 1)];

  const moveNo = () => {
    if (accepted) return;

    setYesScale((previous) => Math.min(previous + 0.22, 8));

    setNoPosition({
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
    });
  };

  const handleNoAttempt = () => {
    setNoClicks((previous) => previous + 1);
    moveNo();
  };

  return (
    <main className="page">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.section
            key="question"
            className="content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <div className="heart">♡</div>

            <p className="eyebrow">A LITTLE QUESTION FOR YOU</p>

            <h1>
              Will you be
              <br />
              my girlfriend?
            </h1>

            <AnimatePresence mode="wait">
              {noClicks > 0 && (
                <motion.p
                  key={message}
                  className="teasing"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {message}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="button-arena">
              {/* NO BUTTON: ALWAYS BEHIND YES */}
              <motion.button
                className="bubble no-bubble"
                style={{
                  left: `${noPosition.x}%`,
                  top: `${noPosition.y}%`,
                  zIndex: 1,
                }}
                animate={{
                  left: `${noPosition.x}%`,
                  top: `${noPosition.y}%`,
                }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                }}
                onMouseEnter={handleNoAttempt}
                onTouchStart={(event) => {
                  event.preventDefault();
                  handleNoAttempt();
                }}
                onClick={handleNoAttempt}
                aria-label="No"
              >
                NO
              </motion.button>

              {/* YES BUTTON: ALWAYS IN FRONT */}
              <motion.button
                className="bubble yes-bubble"
                style={{
                  zIndex: 2,
                }}
                animate={{
                  scale: yesScale,
                }}
                transition={{
                  type: "spring",
                  stiffness: 160,
                  damping: 16,
                }}
                whileTap={{ scale: yesScale * 0.92 }}
                onClick={() => setAccepted(true)}
                aria-label="Yes"
              >
                YES
              </motion.button>
            </div>

            <p className="footer-note">
              Made with love, just for you ❤️
            </p>
          </motion.section>
        ) : (
          <motion.section
            key="celebration"
            className="celebration"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 120 }}
          >
            <div className="confetti">
              {Array.from({ length: 45 }).map((_, index) => (
                <motion.span
                  key={index}
                  initial={{
                    y: -100,
                    x: 0,
                    rotate: 0,
                    opacity: 1,
                  }}
                  animate={{
                    y: "110vh",
                    x: Math.random() * 300 - 150,
                    rotate: Math.random() * 720,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 3 + Math.random() * 3,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                  }}
                  style={{
                    left: `${Math.random() * 100}%`,
                  }}
                >
                  {["❤️", "💖", "💕", "✨", "🌸"][index % 5]}
                </motion.span>
              ))}
            </div>

            <motion.div
              className="celebration-heart"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 8, -8, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              💗
            </motion.div>

            <h1>YAY! IMIEBAM!!</h1>

            <p className="celebration-message">
              You just made me the happiest person! ❤️
            </p>

            <p className="celebration-subtitle">
              This is the beginning of something beautiful.
              <br />
              I can't wait to make amazing memories with you.
            </p>

            <motion.div
              className="love-note"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <span>♡</span>
              Officially my favourite person.
              <span>♡</span>
            </motion.div>

            <p className="screenshot-note">
              📸 Screenshot this moment. It's a special one!
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #170b18;
        }

        .page {
          min-height: 100svh;
          width: 100%;
          position: relative;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px 20px;
          color: #fff4f7;
          background:
            radial-gradient(
              circle at 50% 35%,
              #51223f 0%,
              #291326 48%,
              #170b18 100%
            );
          font-family: Arial, Helvetica, sans-serif;
        }

        .background-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.3;
          pointer-events: none;
        }

        .glow-one {
          background: #ff4f9a;
          top: -130px;
          left: -100px;
        }

        .glow-two {
          background: #9b3dff;
          bottom: -150px;
          right: -100px;
        }

        .content {
          width: 100%;
          max-width: 700px;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .heart {
          font-size: 65px;
          color: #ff83b5;
          margin-bottom: 10px;
          animation: heartbeat 1.5s infinite;
        }

        .eyebrow {
          color: #f8a6c8;
          letter-spacing: 5px;
          font-size: 11px;
          font-weight: bold;
        }

        h1 {
          font-family: Georgia, serif;
          font-size: clamp(42px, 8vw, 76px);
          line-height: 1.08;
          margin: 22px 0;
          background: linear-gradient(
            120deg,
            #fff1f6,
            #ff8fbd,
            #ffd8e8
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .teasing {
          min-height: 25px;
          color: #ff9bc3;
          font-size: 14px;
          margin-top: 28px;
          margin-bottom: 0;
          font-style: italic;
        }

        .button-arena {
          position: relative;
          width: min(100%, 560px);
          height: 340px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
        }

        .bubble {
          position: absolute;
          width: 112px;
          height: 112px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          font-weight: 900;
          letter-spacing: 1px;
          cursor: pointer;
          color: white;
          box-shadow:
            inset 0 5px 15px rgba(255, 255, 255, 0.3),
            0 12px 35px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(8px);
          -webkit-tap-highlight-color: transparent;
        }

        .yes-bubble {
          position: absolute;
          left: 50%;
          top: 50%;
          transform-origin: center;
          margin-left: -56px;
          margin-top: -56px;
          background: radial-gradient(
            circle at 30% 25%,
            #ffb2d0,
            #ff4f96 55%,
            #d91e70
          );
          box-shadow:
            0 0 35px rgba(255, 67, 145, 0.55),
            inset 0 5px 15px rgba(255, 255, 255, 0.4);
        }

        .no-bubble {
          background: radial-gradient(
            circle at 30% 25%,
            #a99ab2,
            #65516f 60%,
            #3d2d48
          );
          font-size: 16px;
          margin-left: -56px;
          margin-top: -56px;
        }

        .footer-note {
          color: #c99bad;
          font-size: 12px;
          letter-spacing: 1px;
          margin-top: 0;
        }

        .celebration {
          width: 100%;
          max-width: 800px;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .celebration-heart {
          font-size: 90px;
          margin-bottom: 15px;
        }

        .celebration h1 {
          font-size: clamp(48px, 10vw, 90px);
        }

        .celebration-message {
          color: #ffb4d1;
          font-size: 21px;
          font-weight: bold;
        }

        .celebration-subtitle {
          color: #f0d5e1;
          line-height: 1.9;
          font-size: 16px;
          margin-top: 25px;
        }

        .love-note {
          display: inline-flex;
          align-items: center;
          gap: 15px;
          padding: 16px 25px;
          margin-top: 25px;
          border: 1px solid rgba(255, 164, 201, 0.4);
          border-radius: 50px;
          color: #ffd5e5;
          background: rgba(255, 255, 255, 0.07);
        }

        .love-note span {
          color: #ff80b2;
          font-size: 22px;
        }

        .screenshot-note {
          color: #e5b6cb;
          font-size: 13px;
          margin-top: 40px;
        }

        .confetti {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: -1;
        }

        .confetti span {
          position: absolute;
          top: -30px;
          font-size: 23px;
        }

        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.15);
          }
        }

        @media (max-width: 600px) {
          .button-arena {
            height: 300px;
          }

          .bubble {
            width: 100px;
            height: 100px;
          }

          .yes-bubble,
          .no-bubble {
            margin-left: -50px;
            margin-top: -50px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .heart {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
