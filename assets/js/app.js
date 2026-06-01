const MASCOT_CSS = "\n    :host {\n      --bg-1: #080b2e;\n      --bg-2: #151d5f;\n      --bg-3: #7bbdff;\n\n      --slime-1: rgba(205, 245, 255, 0.96);\n      --slime-2: rgba(120, 190, 255, 0.72);\n      --slime-3: rgba(255, 255, 255, 0.95);\n\n      --gold: #ffdca8;\n      --gold-2: #ffb85f;\n      --blue: #558cff;\n      --deep-blue: #2b2f9f;\n      --violet: #b8a6ff;\n      --white: #ffffff;\n\n      --glow-blue: 0 0 25px rgba(111, 200, 255, 0.95);\n      --glow-gold: 0 0 25px rgba(255, 210, 130, 0.85);\n      --soft-shadow: 0 30px 80px rgba(25, 40, 110, 0.5);\n\n      --mx: 0px;\n      --my: 0px;\n      --aura-hue: 210deg;\n    }\n\n    * {\n      box-sizing: border-box;\n      margin: 0;\n      padding: 0;\n    }\n\n    html,\n    body {\n      width: 100%;\n      min-height: 100%;\n    }\n\n    body {\n      min-height: 100vh;\n      overflow: hidden;\n      font-family: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n      color: white;\n      background:\n        radial-gradient(circle at 50% 20%, rgba(168, 220, 255, 0.4), transparent 25%),\n        radial-gradient(circle at 10% 10%, rgba(147, 111, 255, 0.25), transparent 30%),\n        linear-gradient(180deg, var(--bg-1), var(--bg-2) 45%, #243687 100%);\n      user-select: none;\n    }\n\n    button {\n      font: inherit;\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: ESCENARIO CÓSMICO\n    ========================================================== */\n\n    .stage {\n      position: relative;\n      width: 100vw;\n      height: 100vh;\n      display: grid;\n      place-items: center;\n      isolation: isolate;\n      perspective: 1000px;\n      cursor: pointer;\n      overflow: hidden;\n    }\n\n    .sky-gradient,\n    .nebula,\n    .aurora,\n    .moon-ring,\n    .magic-floor,\n    .stars,\n    .crystals,\n    .particle-field,\n    .burst-layer {\n      position: absolute;\n      inset: 0;\n      pointer-events: none;\n    }\n\n    .sky-gradient {\n      z-index: -8;\n      background:\n        radial-gradient(circle at 50% 38%, rgba(255, 255, 255, 0.34), transparent 18%),\n        radial-gradient(circle at 70% 70%, rgba(74, 170, 255, 0.22), transparent 28%),\n        radial-gradient(circle at 20% 78%, rgba(177, 139, 255, 0.18), transparent 35%);\n      filter: hue-rotate(var(--aura-hue));\n      transition: filter 600ms ease;\n    }\n\n    .nebula {\n      z-index: -7;\n      background:\n        radial-gradient(circle at 20% 30%, rgba(116, 173, 255, 0.3), transparent 16%),\n        radial-gradient(circle at 75% 25%, rgba(198, 160, 255, 0.35), transparent 18%),\n        radial-gradient(circle at 50% 80%, rgba(255, 255, 255, 0.18), transparent 24%);\n      filter: blur(20px);\n      animation: nebulaMove 18s ease-in-out infinite alternate;\n    }\n\n    .aurora {\n      z-index: -6;\n      background:\n        conic-gradient(\n          from 120deg at 50% 50%,\n          transparent,\n          rgba(94, 198, 255, 0.2),\n          rgba(177, 125, 255, 0.16),\n          rgba(255, 226, 165, 0.16),\n          transparent\n        );\n      mask-image: radial-gradient(circle, black 15%, transparent 70%);\n      animation: auroraSpin 24s linear infinite;\n      opacity: 0.8;\n    }\n\n    .moon-ring {\n      z-index: -5;\n      width: min(82vmin, 760px);\n      height: min(82vmin, 760px);\n      inset: 50% auto auto 50%;\n      transform: translate(-50%, -50%);\n      border-radius: 50%;\n      border: 2px solid rgba(255, 255, 255, 0.22);\n      box-shadow:\n        inset 0 0 30px rgba(255, 255, 255, 0.1),\n        0 0 80px rgba(128, 200, 255, 0.35);\n      animation: ringPulse 5s ease-in-out infinite;\n    }\n\n    .moon-ring::before,\n    .moon-ring::after {\n      content: \"\";\n      position: absolute;\n      inset: 9%;\n      border-radius: 50%;\n      border: 1px dashed rgba(255, 255, 255, 0.2);\n      animation: orbitSpin 28s linear infinite;\n    }\n\n    .moon-ring::after {\n      inset: 19%;\n      border-style: solid;\n      border-color: rgba(255, 222, 165, 0.18);\n      animation-duration: 18s;\n      animation-direction: reverse;\n    }\n\n    .magic-floor {\n      z-index: -3;\n      top: auto;\n      height: 32vh;\n      background:\n        radial-gradient(ellipse at center, rgba(255,255,255,.45) 0%, rgba(132,205,255,.25) 22%, transparent 58%);\n      filter: blur(1px);\n      transform: translateY(8vh);\n      opacity: 0.85;\n    }\n\n    .magic-floor::before,\n    .magic-floor::after {\n      content: \"\";\n      position: absolute;\n      left: 50%;\n      top: 45%;\n      width: min(70vw, 680px);\n      height: min(18vw, 170px);\n      border-radius: 50%;\n      border: 2px solid rgba(255, 255, 255, 0.25);\n      transform: translate(-50%, -50%);\n      box-shadow: 0 0 30px rgba(122, 204, 255, 0.45);\n      animation: floorRipple 3.8s ease-in-out infinite;\n    }\n\n    .magic-floor::after {\n      width: min(48vw, 460px);\n      height: min(12vw, 120px);\n      animation-delay: -1.6s;\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: ESTRELLAS, CRISTALES Y PARTÍCULAS\n    ========================================================== */\n\n    .star,\n    .mini-crystal,\n    .particle,\n    .burst {\n      position: absolute;\n      pointer-events: none;\n    }\n\n    .star {\n      width: 3px;\n      height: 3px;\n      border-radius: 50%;\n      background: white;\n      box-shadow: 0 0 10px white, 0 0 20px rgba(132, 203, 255, 0.9);\n      animation: twinkle var(--dur, 3s) ease-in-out infinite;\n      opacity: var(--op, 0.8);\n    }\n\n    .star.big {\n      width: 8px;\n      height: 8px;\n      clip-path: polygon(\n        50% 0%, 61% 38%, 100% 50%, 61% 62%,\n        50% 100%, 39% 62%, 0% 50%, 39% 38%\n      );\n      background: #fff;\n      border-radius: 0;\n    }\n\n    .mini-crystal {\n      width: 12px;\n      height: 20px;\n      background: linear-gradient(135deg, #ffffff, #7fcaff 45%, #455cff);\n      clip-path: polygon(50% 0%, 100% 35%, 70% 100%, 30% 100%, 0% 35%);\n      opacity: 0.75;\n      filter: drop-shadow(0 0 8px rgba(130, 210, 255, 0.9));\n      animation: crystalFloat var(--dur, 6s) ease-in-out infinite;\n    }\n\n    .mini-crystal::after {\n      content: \"\";\n      position: absolute;\n      inset: 3px;\n      background: rgba(255, 255, 255, 0.45);\n      clip-path: polygon(50% 0%, 70% 35%, 52% 100%, 36% 35%);\n    }\n\n    .particle {\n      width: 6px;\n      height: 6px;\n      border-radius: 50%;\n      background: rgba(255,255,255,.9);\n      filter: blur(.2px) drop-shadow(0 0 8px rgba(120, 205, 255, 0.95));\n      animation: particleRise var(--dur, 7s) linear infinite;\n      opacity: 0;\n    }\n\n    .burst {\n      width: 10px;\n      height: 10px;\n      border-radius: 50%;\n      background: radial-gradient(circle, #fff, #8bd7ff 55%, transparent 70%);\n      animation: burstPop 800ms ease-out forwards;\n      z-index: 999;\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: MASCOTA PRINCIPAL\n    ========================================================== */\n\n    .mascot-wrap {\n      position: relative;\n      width: min(78vmin, 600px);\n      height: min(78vmin, 600px);\n      display: grid;\n      place-items: center;\n      transform-style: preserve-3d;\n      animation: mascotFloat 4.8s ease-in-out infinite;\n      z-index: 5;\n    }\n\n    .mascot {\n      position: relative;\n      width: 360px;\n      max-width: 80vw;\n      height: 360px;\n      transform:\n        rotateX(calc(var(--my) * -0.035deg))\n        rotateY(calc(var(--mx) * 0.035deg));\n      transition: transform 120ms ease-out;\n      filter: drop-shadow(0 32px 45px rgba(0, 15, 90, 0.42));\n      cursor: pointer;\n      touch-action: manipulation;\n    }\n\n    .aura-glow {\n      position: absolute;\n      inset: 8%;\n      border-radius: 50%;\n      background:\n        radial-gradient(circle, rgba(255,255,255,.42), transparent 42%),\n        radial-gradient(circle, rgba(99, 201, 255, .35), transparent 65%);\n      filter: blur(16px) hue-rotate(var(--aura-hue));\n      animation: auraPulse 3s ease-in-out infinite;\n      z-index: -2;\n    }\n\n    .slime-body {\n      position: absolute;\n      left: 50%;\n      top: 48%;\n      width: 285px;\n      height: 235px;\n      transform: translate(-50%, -50%);\n      border-radius: 50% 50% 42% 42% / 55% 55% 42% 42%;\n      background:\n        radial-gradient(circle at 34% 23%, rgba(255,255,255,.95) 0 8%, transparent 18%),\n        radial-gradient(circle at 70% 22%, rgba(255,255,255,.75) 0 5%, transparent 15%),\n        radial-gradient(circle at 52% 75%, rgba(65, 128, 255, .38), transparent 36%),\n        linear-gradient(160deg, var(--slime-3), var(--slime-1) 32%, var(--slime-2) 100%);\n      border: 2px solid rgba(255,255,255,.78);\n      box-shadow:\n        inset -20px -30px 55px rgba(55, 103, 225, .26),\n        inset 18px 24px 35px rgba(255,255,255,.66),\n        0 0 40px rgba(109, 205, 255, .85),\n        var(--soft-shadow);\n      overflow: hidden;\n      animation: slimeBreathe 2.8s ease-in-out infinite;\n    }\n\n    .slime-body::before {\n      content: \"\";\n      position: absolute;\n      inset: 8% 14% auto 10%;\n      height: 46%;\n      border-radius: 50%;\n      background:\n        linear-gradient(160deg, rgba(255,255,255,.9), rgba(255,255,255,.08));\n      filter: blur(.3px);\n      transform: rotate(-11deg);\n      opacity: .8;\n    }\n\n    .slime-body::after {\n      content: \"\";\n      position: absolute;\n      left: -8%;\n      right: -8%;\n      bottom: -18%;\n      height: 45%;\n      border-radius: 50%;\n      background:\n        radial-gradient(circle at 20% 40%, rgba(255,255,255,.45), transparent 16%),\n        radial-gradient(circle at 60% 45%, rgba(255,255,255,.32), transparent 14%),\n        linear-gradient(90deg, rgba(72, 126, 255, .18), rgba(255,255,255,.2), rgba(98, 190, 255, .18));\n      animation: jellyWave 3s ease-in-out infinite;\n    }\n\n    .slime-sparkle {\n      position: absolute;\n      width: 10px;\n      height: 10px;\n      background: white;\n      clip-path: polygon(\n        50% 0%, 62% 38%, 100% 50%, 62% 62%,\n        50% 100%, 38% 62%, 0% 50%, 38% 38%\n      );\n      filter: drop-shadow(0 0 8px #fff);\n      animation: twinkle 2.4s ease-in-out infinite;\n      z-index: 3;\n    }\n\n    .sparkle-a { left: 58%; top: 23%; }\n    .sparkle-b { left: 25%; top: 66%; animation-delay: -1s; }\n    .sparkle-c { left: 78%; top: 62%; animation-delay: -1.5s; }\n\n    /* =========================================================\n       SECCIÓN CSS: CARA KAWAII\n    ========================================================== */\n\n    .face {\n      position: absolute;\n      left: 50%;\n      top: 51%;\n      width: 210px;\n      height: 100px;\n      transform: translate(-50%, -50%);\n      z-index: 6;\n    }\n\n    .eye {\n      position: absolute;\n      top: 12px;\n      width: 54px;\n      height: 68px;\n      border-radius: 50%;\n      background:\n        radial-gradient(circle at 36% 24%, #fff 0 8%, transparent 9%),\n        radial-gradient(circle at 68% 62%, rgba(255,255,255,.9) 0 7%, transparent 8%),\n        radial-gradient(circle at 50% 70%, #4138d8 0 18%, #1f246f 50%, #0e153d 100%);\n      box-shadow:\n        inset 0 -7px 0 rgba(255,255,255,.2),\n        0 0 14px rgba(106, 149, 255, .55);\n      overflow: hidden;\n      transition: 220ms ease;\n    }\n\n    .eye.left { left: 24px; }\n    .eye.right { right: 24px; }\n\n    .eye::before {\n      content: \"\";\n      position: absolute;\n      left: 50%;\n      top: 48%;\n      width: 22px;\n      height: 26px;\n      border-radius: 50%;\n      background: radial-gradient(circle, #6f74ff, #191b71);\n      transform: translate(calc(-50% + var(--eye-x, 0px)), calc(-50% + var(--eye-y, 0px)));\n      transition: transform 70ms linear;\n    }\n\n    .eye::after {\n      content: \"\";\n      position: absolute;\n      left: 32%;\n      top: 20%;\n      width: 15px;\n      height: 15px;\n      border-radius: 50%;\n      background: white;\n      box-shadow: 19px 26px 0 -5px rgba(255,255,255,.85);\n      animation: eyeShine 2.5s ease-in-out infinite;\n    }\n\n    .blush {\n      position: absolute;\n      top: 70px;\n      width: 36px;\n      height: 14px;\n      border-radius: 50%;\n      background:\n        repeating-linear-gradient(\n          90deg,\n          transparent 0 5px,\n          rgba(255, 123, 172, .55) 5px 8px\n        );\n      filter: blur(.3px);\n      opacity: .9;\n      transition: 220ms ease;\n    }\n\n    .blush.left { left: 3px; transform: rotate(-8deg); }\n    .blush.right { right: 3px; transform: rotate(8deg); }\n\n    .mouth {\n      position: absolute;\n      left: 50%;\n      top: 69px;\n      width: 34px;\n      height: 26px;\n      transform: translateX(-50%);\n      background: #822a55;\n      border-radius: 12px 12px 50% 50%;\n      overflow: hidden;\n      box-shadow: inset 0 4px 0 rgba(0,0,0,.12);\n      animation: mouthHappy 2.6s ease-in-out infinite;\n      transition: 220ms ease;\n    }\n\n    .mouth::after {\n      content: \"\";\n      position: absolute;\n      left: 50%;\n      bottom: -6px;\n      width: 28px;\n      height: 17px;\n      border-radius: 50%;\n      transform: translateX(-50%);\n      background: #ff8cb8;\n    }\n\n    .mascot.sleepy .eye {\n      height: 18px;\n      top: 42px;\n      border-radius: 50%;\n      background: #20235f;\n    }\n\n    .mascot.sleepy .eye::before,\n    .mascot.sleepy .eye::after {\n      display: none;\n    }\n\n    .mascot.sleepy .mouth {\n      width: 26px;\n      height: 14px;\n      border-radius: 50%;\n      background: transparent;\n      border-bottom: 5px solid #82305c;\n      box-shadow: none;\n    }\n\n    .mascot.love .eye {\n      background:\n        radial-gradient(circle at 36% 24%, #fff 0 8%, transparent 9%),\n        linear-gradient(180deg, #ff9bd2, #6330c8);\n    }\n\n    .mascot.love .mouth {\n      width: 42px;\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: ALAS\n    ========================================================== */\n\n    .wing {\n      position: absolute;\n      top: 116px;\n      width: 138px;\n      height: 118px;\n      z-index: 1;\n      transform-origin: center right;\n      filter: drop-shadow(0 0 15px rgba(255,255,255,.5));\n    }\n\n    .wing.left {\n      left: -35px;\n      transform-origin: 100% 50%;\n      animation: wingLeft 1.65s ease-in-out infinite;\n    }\n\n    .wing.right {\n      right: -35px;\n      transform-origin: 0% 50%;\n      animation: wingRight 1.65s ease-in-out infinite;\n    }\n\n    .feather {\n      position: absolute;\n      width: 28px;\n      height: 84px;\n      border-radius: 90% 10% 90% 10%;\n      background:\n        linear-gradient(130deg, rgba(255,255,255,.98), rgba(185, 222, 255, .72) 55%, rgba(87, 112, 255, .4));\n      border: 1px solid rgba(255,255,255,.75);\n      box-shadow:\n        inset 6px 8px 9px rgba(255,255,255,.55),\n        0 0 10px rgba(255,255,255,.45);\n    }\n\n    .wing.left .f1 { left: 8px; top: 20px; transform: rotate(-56deg); height: 108px; }\n    .wing.left .f2 { left: 26px; top: 9px; transform: rotate(-39deg); height: 98px; }\n    .wing.left .f3 { left: 53px; top: 4px; transform: rotate(-21deg); height: 88px; }\n    .wing.left .f4 { left: 81px; top: 16px; transform: rotate(-5deg); height: 74px; }\n\n    .wing.right .f1 { right: 8px; top: 20px; transform: rotate(56deg) scaleX(-1); height: 108px; }\n    .wing.right .f2 { right: 26px; top: 9px; transform: rotate(39deg) scaleX(-1); height: 98px; }\n    .wing.right .f3 { right: 53px; top: 4px; transform: rotate(21deg) scaleX(-1); height: 88px; }\n    .wing.right .f4 { right: 81px; top: 16px; transform: rotate(5deg) scaleX(-1); height: 74px; }\n\n    .wing-core {\n      position: absolute;\n      top: 45px;\n      width: 48px;\n      height: 48px;\n      border-radius: 50%;\n      background:\n        radial-gradient(circle, white, #9fdcff 55%, #507aff);\n      border: 2px solid var(--gold);\n      box-shadow: var(--glow-blue);\n      z-index: 2;\n    }\n\n    .wing.left .wing-core { right: 3px; }\n    .wing.right .wing-core { left: 3px; }\n\n    /* =========================================================\n       SECCIÓN CSS: HALO, CORONA Y GEMAS\n    ========================================================== */\n\n    .halo {\n      position: absolute;\n      left: 50%;\n      top: -12px;\n      width: 210px;\n      height: 82px;\n      transform: translateX(-50%);\n      z-index: 8;\n      animation: haloHover 3s ease-in-out infinite;\n    }\n\n    .halo-ring {\n      position: absolute;\n      left: 50%;\n      top: 42px;\n      width: 180px;\n      height: 44px;\n      transform: translate(-50%, -50%) rotateX(68deg);\n      border-radius: 50%;\n      border: 5px solid rgba(255, 224, 176, .88);\n      box-shadow:\n        0 0 18px rgba(255, 219, 150, .88),\n        inset 0 0 12px rgba(255,255,255,.5);\n    }\n\n    .halo-star {\n      position: absolute;\n      left: 50%;\n      top: 0;\n      width: 56px;\n      height: 56px;\n      transform: translateX(-50%);\n      background: linear-gradient(135deg, #fff, #88d7ff 45%, #3c6fff);\n      clip-path: polygon(\n        50% 0%, 62% 32%, 96% 18%, 78% 50%,\n        96% 82%, 62% 68%, 50% 100%, 38% 68%,\n        4% 82%, 22% 50%, 4% 18%, 38% 32%\n      );\n      border: 2px solid var(--gold);\n      filter: drop-shadow(0 0 16px rgba(255, 230, 180, .95));\n      animation: starSpin 7s linear infinite;\n    }\n\n    .crown {\n      position: absolute;\n      left: 50%;\n      top: 38px;\n      width: 118px;\n      height: 62px;\n      transform: translateX(-50%);\n      z-index: 9;\n    }\n\n    .crown-base {\n      position: absolute;\n      left: 50%;\n      bottom: 6px;\n      width: 106px;\n      height: 20px;\n      transform: translateX(-50%);\n      border-radius: 50% 50% 18px 18px;\n      background:\n        linear-gradient(90deg, var(--gold-2), var(--gold), #fff4c9, var(--gold));\n      box-shadow: var(--glow-gold);\n    }\n\n    .crown-peak {\n      position: absolute;\n      bottom: 13px;\n      width: 34px;\n      height: 46px;\n      background: linear-gradient(135deg, var(--gold-2), #fff6d0, var(--gold));\n      clip-path: polygon(50% 0%, 100% 100%, 0% 100%);\n      filter: drop-shadow(0 0 8px rgba(255, 225, 155, .8));\n    }\n\n    .crown-peak.p1 { left: 2px; transform: rotate(-15deg); }\n    .crown-peak.p2 { left: 42px; height: 58px; bottom: 10px; }\n    .crown-peak.p3 { right: 2px; transform: rotate(15deg); }\n\n    .gem {\n      position: absolute;\n      width: 22px;\n      height: 28px;\n      background: linear-gradient(135deg, #fff, #8edcff 45%, #3f63ff);\n      clip-path: polygon(50% 0%, 100% 35%, 75% 100%, 25% 100%, 0% 35%);\n      filter: drop-shadow(0 0 12px rgba(118, 205, 255, .95));\n      animation: gemPulse 2.2s ease-in-out infinite;\n    }\n\n    .crown .gem {\n      left: 50%;\n      top: 8px;\n      transform: translateX(-50%);\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: MOÑO, CINTAS Y AMULETOS\n    ========================================================== */\n\n    .bow {\n      position: absolute;\n      left: 50%;\n      bottom: 73px;\n      width: 190px;\n      height: 88px;\n      transform: translateX(-50%);\n      z-index: 10;\n    }\n\n    .bow-knot {\n      position: absolute;\n      left: 50%;\n      top: 34px;\n      width: 48px;\n      height: 48px;\n      transform: translateX(-50%) rotate(45deg);\n      background: linear-gradient(135deg, #fff, #76ccff 50%, #3156d8);\n      border: 3px solid var(--gold);\n      box-shadow: var(--glow-blue);\n      z-index: 3;\n    }\n\n    .bow-loop {\n      position: absolute;\n      top: 24px;\n      width: 82px;\n      height: 54px;\n      border-radius: 50% 12% 50% 12%;\n      background:\n        radial-gradient(circle at 35% 35%, rgba(255,255,255,.8), transparent 28%),\n        linear-gradient(135deg, #2436b7, #598dff 52%, #dcefff);\n      border: 2px solid rgba(255, 220, 165, .9);\n      box-shadow: var(--glow-blue);\n    }\n\n    .bow-loop.left {\n      left: 0;\n      transform: rotate(18deg);\n    }\n\n    .bow-loop.right {\n      right: 0;\n      transform: rotate(-18deg) scaleX(-1);\n    }\n\n    .ribbon {\n      position: absolute;\n      top: 75px;\n      width: 34px;\n      height: 122px;\n      background:\n        linear-gradient(180deg, #ffffff, #7dafff 40%, #2630a5);\n      border: 2px solid rgba(255, 222, 172, .8);\n      border-radius: 20px 20px 60% 60%;\n      transform-origin: top center;\n      box-shadow: 0 0 18px rgba(106, 180, 255, .55);\n      animation: ribbonDance 3s ease-in-out infinite;\n    }\n\n    .ribbon.left {\n      left: 38px;\n      transform: rotate(24deg);\n    }\n\n    .ribbon.right {\n      right: 38px;\n      transform: rotate(-24deg);\n      animation-delay: -1.2s;\n    }\n\n    .charm {\n      position: absolute;\n      width: 26px;\n      height: 26px;\n      background: linear-gradient(135deg, #fff, #6ad6ff, #4555ff);\n      clip-path: polygon(\n        50% 0%, 61% 38%, 100% 50%, 61% 62%,\n        50% 100%, 39% 62%, 0% 50%, 39% 38%\n      );\n      border: 1px solid var(--gold);\n      filter: drop-shadow(0 0 10px rgba(139, 220, 255, .95));\n      animation: charmFloat 2.5s ease-in-out infinite;\n      z-index: 12;\n    }\n\n    .charm.c1 { left: 35px; bottom: 40px; }\n    .charm.c2 { right: 35px; bottom: 38px; animation-delay: -.7s; }\n    .charm.c3 { left: 50%; bottom: 18px; transform: translateX(-50%); animation-delay: -1.2s; }\n\n    .orbit-jewel {\n      position: absolute;\n      right: -42px;\n      bottom: 36px;\n      width: 96px;\n      height: 96px;\n      border-radius: 50%;\n      border: 4px solid rgba(255, 219, 163, .88);\n      box-shadow: var(--glow-gold);\n      animation: jewelOrbit 8s linear infinite;\n      z-index: 3;\n    }\n\n    .orbit-jewel::before {\n      content: \"\";\n      position: absolute;\n      inset: 19px;\n      background: linear-gradient(135deg, #fff, #70d7ff, #314eff);\n      clip-path: polygon(\n        50% 0%, 100% 35%, 82% 100%,\n        50% 82%, 18% 100%, 0% 35%\n      );\n      filter: drop-shadow(0 0 12px #8fdfff);\n    }\n\n    .orbit-jewel::after {\n      content: \"\";\n      position: absolute;\n      inset: -8px 14px;\n      border-radius: 50%;\n      border: 2px solid rgba(255,255,255,.55);\n      transform: rotate(60deg);\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: DIÁLOGOS Y ENOJO\n    ========================================================== */\n\n    .speech-bubble {\n      position: absolute;\n      left: 50%;\n      top: -86px;\n      min-width: 225px;\n      max-width: 300px;\n      padding: 12px 16px;\n      transform: translateX(-50%) scale(.85);\n      border-radius: 22px 22px 22px 6px;\n      color: #24306f;\n      font-weight: 850;\n      text-align: center;\n      line-height: 1.15;\n      background:\n        linear-gradient(135deg, rgba(255,255,255,.96), rgba(204,236,255,.92));\n      border: 2px solid rgba(255,255,255,.9);\n      box-shadow:\n        0 0 22px rgba(133, 213, 255, .85),\n        0 12px 35px rgba(0, 20, 80, .25);\n      opacity: 0;\n      pointer-events: none;\n      z-index: 80;\n      transition:\n        opacity 240ms ease,\n        transform 240ms ease;\n    }\n\n    .speech-bubble.show {\n      opacity: 1;\n      transform: translateX(-50%) scale(1);\n    }\n\n    .speech-bubble.angry {\n      color: #7b1430;\n      background:\n        linear-gradient(135deg, #fff4f4, #ffc9da);\n      box-shadow:\n        0 0 26px rgba(255, 105, 145, .9),\n        0 12px 35px rgba(90, 0, 30, .28);\n    }\n\n    .speech-bubble::after {\n      content: \"\";\n      position: absolute;\n      left: 34px;\n      bottom: -11px;\n      width: 22px;\n      height: 22px;\n      background: inherit;\n      border-right: 2px solid rgba(255,255,255,.85);\n      border-bottom: 2px solid rgba(255,255,255,.85);\n      transform: rotate(45deg);\n    }\n\n    .anger-mark {\n      position: absolute;\n      right: 36px;\n      top: 62px;\n      font-size: 42px;\n      opacity: 0;\n      transform: scale(.4) rotate(-18deg);\n      filter: drop-shadow(0 0 12px rgba(255, 80, 100, .85));\n      z-index: 90;\n      pointer-events: none;\n    }\n\n    .angry-steam {\n      position: absolute;\n      width: 34px;\n      height: 34px;\n      border-radius: 50%;\n      background:\n        radial-gradient(circle, rgba(255,255,255,.95), rgba(255,170,190,.6), transparent 72%);\n      opacity: 0;\n      filter: blur(.3px);\n      pointer-events: none;\n      z-index: 70;\n    }\n\n    .steam-a {\n      left: 50px;\n      top: 78px;\n    }\n\n    .steam-b {\n      right: 50px;\n      top: 82px;\n    }\n\n    .mascot.angry {\n      animation: angryShake .24s linear infinite;\n    }\n\n    .mascot.angry .slime-body {\n      background:\n        radial-gradient(circle at 34% 23%, rgba(255,255,255,.95) 0 8%, transparent 18%),\n        radial-gradient(circle at 70% 22%, rgba(255,255,255,.75) 0 5%, transparent 15%),\n        radial-gradient(circle at 52% 75%, rgba(255,90,130,.35), transparent 36%),\n        linear-gradient(160deg, #fff, #ffdce6 32%, rgba(255, 120, 160, .72) 100%);\n      box-shadow:\n        inset -20px -30px 55px rgba(225, 55, 110, .24),\n        inset 18px 24px 35px rgba(255,255,255,.66),\n        0 0 46px rgba(255, 105, 145, .9),\n        var(--soft-shadow);\n    }\n\n    .mascot.angry .eye {\n      height: 42px;\n      top: 24px;\n      border-radius: 45% 45% 50% 50%;\n      background:\n        radial-gradient(circle at 36% 24%, #fff 0 8%, transparent 9%),\n        linear-gradient(180deg, #ff8aa8, #502080);\n    }\n\n    .mascot.angry .eye.left {\n      transform: rotate(10deg);\n    }\n\n    .mascot.angry .eye.right {\n      transform: rotate(-10deg);\n    }\n\n    .mascot.angry .mouth {\n      width: 38px;\n      height: 18px;\n      top: 74px;\n      border-radius: 50% 50% 12px 12px;\n      background: #7b1430;\n      transform: translateX(-50%) rotate(180deg);\n      animation: none;\n    }\n\n    .mascot.angry .anger-mark {\n      animation: angerPop .7s ease-in-out infinite;\n      opacity: 1;\n    }\n\n    .mascot.angry .angry-steam {\n      animation: steamPuff .9s ease-out infinite;\n    }\n\n    .mascot.angry .steam-b {\n      animation-delay: .25s;\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: PANEL DE CONTROLES\n    ========================================================== */\n\n    .controls {\n      position: fixed;\n      left: 50%;\n      bottom: 18px;\n      transform: translateX(-50%);\n      display: flex;\n      gap: 10px;\n      flex-wrap: wrap;\n      justify-content: center;\n      width: min(94vw, 720px);\n      padding: 12px;\n      border: 1px solid rgba(255,255,255,.22);\n      border-radius: 999px;\n      background: rgba(11, 18, 67, .42);\n      backdrop-filter: blur(16px);\n      box-shadow: 0 12px 35px rgba(0,0,0,.25);\n      z-index: 50;\n    }\n\n    .control-btn {\n      border: 1px solid rgba(255,255,255,.36);\n      border-radius: 999px;\n      padding: 9px 14px;\n      color: white;\n      background:\n        linear-gradient(135deg, rgba(255,255,255,.22), rgba(120, 170, 255, .18));\n      box-shadow: inset 0 0 12px rgba(255,255,255,.14);\n      cursor: pointer;\n      transition:\n        transform 180ms ease,\n        background 180ms ease,\n        box-shadow 180ms ease;\n    }\n\n    .control-btn:hover {\n      transform: translateY(-3px) scale(1.03);\n      background:\n        linear-gradient(135deg, rgba(255,255,255,.35), rgba(125, 190, 255, .3));\n      box-shadow: 0 0 18px rgba(121, 208, 255, .45);\n    }\n\n    .control-btn:active {\n      transform: scale(.96);\n    }\n\n    .label {\n      position: fixed;\n      top: 18px;\n      left: 50%;\n      transform: translateX(-50%);\n      padding: 10px 18px;\n      border-radius: 999px;\n      color: white;\n      letter-spacing: .04em;\n      font-weight: 800;\n      background: rgba(8, 12, 47, .35);\n      border: 1px solid rgba(255,255,255,.18);\n      backdrop-filter: blur(12px);\n      text-shadow: 0 0 16px rgba(145, 220, 255, .85);\n      z-index: 30;\n      text-align: center;\n    }\n\n    /* =========================================================\n       SECCIÓN CSS: ANIMACIONES\n    ========================================================== */\n\n    @keyframes mascotFloat {\n      0%, 100% { transform: translateY(0); }\n      50% { transform: translateY(-18px); }\n    }\n\n    @keyframes slimeBreathe {\n      0%, 100% {\n        transform: translate(-50%, -50%) scale(1, 1);\n        border-radius: 50% 50% 42% 42% / 55% 55% 42% 42%;\n      }\n      45% {\n        transform: translate(-50%, -50%) scale(1.035, .97);\n        border-radius: 47% 53% 45% 43% / 57% 51% 44% 41%;\n      }\n    }\n\n    @keyframes jellyWave {\n      0%, 100% { transform: translateX(0) rotate(0deg); }\n      50% { transform: translateX(14px) rotate(-2deg); }\n    }\n\n    @keyframes wingLeft {\n      0%, 100% { transform: rotate(-6deg) translateY(0); }\n      50% { transform: rotate(-19deg) translateY(-10px); }\n    }\n\n    @keyframes wingRight {\n      0%, 100% { transform: rotate(6deg) translateY(0); }\n      50% { transform: rotate(19deg) translateY(-10px); }\n    }\n\n    @keyframes haloHover {\n      0%, 100% { transform: translateX(-50%) translateY(0); }\n      50% { transform: translateX(-50%) translateY(-9px); }\n    }\n\n    @keyframes starSpin {\n      to { transform: translateX(-50%) rotate(360deg); }\n    }\n\n    @keyframes gemPulse {\n      0%, 100% { filter: drop-shadow(0 0 8px rgba(118, 205, 255, .8)); }\n      50% { filter: drop-shadow(0 0 22px rgba(255,255,255,1)); }\n    }\n\n    @keyframes ribbonDance {\n      0%, 100% { translate: 0 0; }\n      50% { translate: 0 12px; }\n    }\n\n    @keyframes charmFloat {\n      0%, 100% { translate: 0 0; rotate: 0deg; }\n      50% { translate: 0 -12px; rotate: 12deg; }\n    }\n\n    @keyframes jewelOrbit {\n      to { transform: rotate(360deg); }\n    }\n\n    @keyframes auraPulse {\n      0%, 100% { opacity: .65; transform: scale(.96); }\n      50% { opacity: 1; transform: scale(1.08); }\n    }\n\n    @keyframes twinkle {\n      0%, 100% { opacity: .25; transform: scale(.7); }\n      50% { opacity: 1; transform: scale(1.5); }\n    }\n\n    @keyframes particleRise {\n      0% { transform: translateY(20vh) scale(.5); opacity: 0; }\n      15% { opacity: .9; }\n      100% { transform: translateY(-105vh) scale(1.1); opacity: 0; }\n    }\n\n    @keyframes crystalFloat {\n      0%, 100% { translate: 0 0; rotate: 0deg; }\n      50% { translate: 0 -22px; rotate: 12deg; }\n    }\n\n    @keyframes ringPulse {\n      0%, 100% { opacity: .5; transform: translate(-50%, -50%) scale(.98); }\n      50% { opacity: .9; transform: translate(-50%, -50%) scale(1.03); }\n    }\n\n    @keyframes orbitSpin {\n      to { transform: rotate(360deg); }\n    }\n\n    @keyframes auroraSpin {\n      to { transform: rotate(360deg); }\n    }\n\n    @keyframes nebulaMove {\n      from { transform: translate(-2%, -1%) scale(1); }\n      to { transform: translate(2%, 2%) scale(1.08); }\n    }\n\n    @keyframes floorRipple {\n      0%, 100% { opacity: .3; transform: translate(-50%, -50%) scale(.8); }\n      50% { opacity: .95; transform: translate(-50%, -50%) scale(1.08); }\n    }\n\n    @keyframes eyeShine {\n      0%, 100% { opacity: .65; }\n      50% { opacity: 1; }\n    }\n\n    @keyframes mouthHappy {\n      0%, 100% { transform: translateX(-50%) scaleY(1); }\n      50% { transform: translateX(-50%) scaleY(1.18); }\n    }\n\n    @keyframes burstPop {\n      from {\n        transform: translate(-50%, -50%) scale(.3);\n        opacity: 1;\n      }\n      to {\n        transform:\n          translate(\n            calc(-50% + var(--bx)),\n            calc(-50% + var(--by))\n          )\n          scale(0);\n        opacity: 0;\n      }\n    }\n\n    @keyframes angryShake {\n      0% { transform: translateX(0) rotate(0deg); }\n      25% { transform: translateX(-5px) rotate(-1deg); }\n      50% { transform: translateX(5px) rotate(1deg); }\n      75% { transform: translateX(-3px) rotate(-1deg); }\n      100% { transform: translateX(0) rotate(0deg); }\n    }\n\n    @keyframes angerPop {\n      0%, 100% {\n        transform: scale(.9) rotate(-18deg);\n      }\n\n      50% {\n        transform: scale(1.25) rotate(8deg);\n      }\n    }\n\n    @keyframes steamPuff {\n      0% {\n        opacity: 0;\n        transform: translateY(12px) scale(.4);\n      }\n\n      35% {\n        opacity: .95;\n      }\n\n      100% {\n        opacity: 0;\n        transform: translateY(-36px) scale(1.4);\n      }\n    }\n\n    @media (max-width: 650px) {\n      .mascot {\n        transform: scale(.82);\n      }\n\n      .controls {\n        border-radius: 26px;\n        bottom: 10px;\n      }\n\n      .label {\n        width: calc(100vw - 24px);\n        font-size: 13px;\n      }\n\n      .speech-bubble {\n        min-width: 210px;\n        max-width: 250px;\n        font-size: 14px;\n        top: -76px;\n      }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      *,\n      *::before,\n      *::after {\n        animation-duration: 0.001ms !important;\n        animation-iteration-count: 1 !important;\n        scroll-behavior: auto !important;\n      }\n    }\n  ";
    const MASCOT_HTML = "<section class=\"mascot-wrap\" aria-label=\"Mascota slime celestial interactiva\">\n      <div class=\"mascot happy\" id=\"mascot\">\n\n        <div class=\"speech-bubble\" id=\"speechBubble\">\n          Tócame suavecito ✨\n        </div>\n\n        <div class=\"anger-mark\" id=\"angerMark\">💢</div>\n        <div class=\"angry-steam steam-a\"></div>\n        <div class=\"angry-steam steam-b\"></div>\n\n        <div class=\"aura-glow\"></div>\n\n        <div class=\"halo\">\n          <div class=\"halo-ring\"></div>\n          <div class=\"halo-star\"></div>\n        </div>\n\n        <div class=\"wing left\">\n          <span class=\"feather f1\"></span>\n          <span class=\"feather f2\"></span>\n          <span class=\"feather f3\"></span>\n          <span class=\"feather f4\"></span>\n          <span class=\"wing-core\"></span>\n        </div>\n\n        <div class=\"wing right\">\n          <span class=\"feather f1\"></span>\n          <span class=\"feather f2\"></span>\n          <span class=\"feather f3\"></span>\n          <span class=\"feather f4\"></span>\n          <span class=\"wing-core\"></span>\n        </div>\n\n        <div class=\"slime-body\">\n          <div class=\"crown\">\n            <span class=\"crown-peak p1\"></span>\n            <span class=\"crown-peak p2\"></span>\n            <span class=\"crown-peak p3\"></span>\n            <span class=\"crown-base\"></span>\n            <span class=\"gem\"></span>\n          </div>\n\n          <span class=\"slime-sparkle sparkle-a\"></span>\n          <span class=\"slime-sparkle sparkle-b\"></span>\n          <span class=\"slime-sparkle sparkle-c\"></span>\n\n          <div class=\"face\">\n            <div class=\"eye left\"></div>\n            <div class=\"eye right\"></div>\n            <div class=\"blush left\"></div>\n            <div class=\"blush right\"></div>\n            <div class=\"mouth\"></div>\n          </div>\n        </div>\n\n        <div class=\"bow\">\n          <span class=\"bow-loop left\"></span>\n          <span class=\"bow-loop right\"></span>\n          <span class=\"bow-knot\"></span>\n          <span class=\"ribbon left\"></span>\n          <span class=\"ribbon right\"></span>\n        </div>\n\n        <div class=\"charm c1\"></div>\n        <div class=\"charm c2\"></div>\n        <div class=\"charm c3\"></div>\n\n        <div class=\"orbit-jewel\"></div>\n      </div>\n    </section>";

    const storage = {
      get(key, fallback) {
        try {
          const value = JSON.parse(localStorage.getItem(key));
          return value ?? fallback;
        } catch {
          return fallback;
        }
      },
      set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
    };

    const FIXED_ACCOUNT_NAMES = ["Jhosue", "Linda", "Steven"];
    const FIXED_ACCOUNT_PASSWORD = "1234";
    const ACCOUNT_EMAILS = {
      Jhosue: "jhosue@ledgerquest.local",
      Linda: "linda@ledgerquest.local",
      Steven: "steven@ledgerquest.local"
    };

    function buildFixedAccounts(existing = []) {
      return FIXED_ACCOUNT_NAMES.map(name => {
        const lowerName = name.toLowerCase();
        const previous =
          existing.find(user => String(user?.username || "").toLowerCase() === lowerName && user?.source === "supabase") ||
          existing.find(user => String(user?.username || "").toLowerCase() === lowerName) ||
          {};

        return {
          id: previous.id || `user-${lowerName}`,
          username: name,
          email: previous.email || ACCOUNT_EMAILS[name],
          password: previous.password || FIXED_ACCOUNT_PASSWORD,
          source: previous.source || "local",
          createdAt: previous.createdAt || new Date().toISOString(),
          lastSeen: previous.lastSeen || null
        };
      });
    }

    function mergeAccount(profile) {
      if (!profile?.id || !profile?.username) return null;

      const normalized = {
        id: profile.id,
        username: profile.username,
        email: profile.email || ACCOUNT_EMAILS[profile.username] || "",
        password: profile.password || FIXED_ACCOUNT_PASSWORD,
        source: profile.source || "supabase",
        createdAt: profile.createdAt || new Date().toISOString(),
        lastSeen: profile.lastSeen || new Date().toISOString()
      };

      const upsert = list => {
        const withoutSameUser = list.filter(user =>
          user.id !== normalized.id &&
          String(user.username || "").toLowerCase() !== normalized.username.toLowerCase()
        );
        withoutSameUser.push(normalized);
        return buildFixedAccounts(withoutSameUser);
      };

      state.appUsers = upsert(state.appUsers);
      state.chatUsers = upsert(state.chatUsers);
      return normalized;
    }

    function setAuthenticatedUser(profile, { activateChat = true } = {}) {
      const user = mergeAccount(profile);
      if (!user) return null;
      state.appSessionId = user.id;
      if (activateChat) state.chatSessionId = user.id;
      saveAppUsers();
      saveChatUsers();
      saveAppSession();
      saveChatSession();
      return user;
    }

    const state = {
      currentDate: new Date(),
      selectedDate: new Date(),
      filter: "ALL",
      transactions: storage.get("lq_transactions", []),
      missingItems: storage.get("lq_missing", []),
      appUsers: buildFixedAccounts(storage.get("lq_app_users", [])),
      appSessionId: storage.get("lq_app_session", null),
      chatUsers: buildFixedAccounts(storage.get("lq_chat_users", storage.get("lq_users", []))),
      chatMessages: storage.get("lq_chat_messages", storage.get("lq_messages", [])),
      chatSessionId: storage.get("lq_chat_session", storage.get("lq_session", null)),
      chatReads: storage.get("lq_chat_reads", {}),
      chatReplyToId: null,
      chatTypingPreview: false,
      emojiPickerOpen: false
    };

    const cloudSync = window.LedgerQuestSupabase || null;
    let cloudSyncBooted = false;
    let cloudPresenceSubscribed = false;

    const $ = selector => document.querySelector(selector);
    const $$ = selector => document.querySelectorAll(selector);

    const monthNames = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
    const CHAT_EMOJIS = [
      "😀","😄","😂","😊","😍","😎","🤔","😅",
      "😭","😡","👍","👎","🙏","👏","💪","🔥",
      "✨","✅","❌","⚠️","💰","🧾","📦","📌",
      "🗓️","⏰","🚚","🏪","🥳","❤️","💬","☕",
      "🍕","🥤","🏆","⭐","💳","🪙","📈","📝"
    ];
    const CHAT_REACTION_EMOJIS = ["👍","❤️","😂","✅"];
    const BASE_TITLE = document.title;
    let chatAudioContext = null;
    const uid = () => crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());

    const formatMoney = value => new Intl.NumberFormat("es-CO", {
      style:"currency", currency:"COP", maximumFractionDigits:0
    }).format(value || 0);

    const dateKey = date => {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    };

    const parseKey = key => {
      const [y,m,d] = key.split("-").map(Number);
      return new Date(y, m - 1, d);
    };

    async function hashPassword(password) {
      const data = new TextEncoder().encode(password);
      if (!crypto.subtle) return "local-" + btoa(password);
      const hash = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2,"0")).join("");
    }

    function currentAppUser() { return state.appUsers.find(u => u.id === state.appSessionId) || null; }
    function currentChatUser() { return state.chatUsers.find(u => u.id === state.chatSessionId) || null; }

    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
      }[char]));
    }

    function chatInitials(username = "?") {
      return username.trim().split(/\s+/).slice(0,2).map(part => part[0]).join("").toUpperCase() || "?";
    }

    function hashString(value = "") {
      return Array.from(value).reduce((acc, char) => ((acc << 5) - acc + char.charCodeAt(0)) | 0, 0);
    }

    function chatAccent(user = {}) {
      const palette = ["#22d3ee", "#a78bfa", "#34d399", "#facc15", "#fb7185", "#60a5fa", "#d946ef"];
      const index = Math.abs(hashString(user.id || user.username || "")) % palette.length;
      return palette[index];
    }

    function formatChatTime(iso) {
      const date = iso ? new Date(iso) : new Date();
      if (Number.isNaN(date.getTime())) return "";
      return date.toLocaleTimeString("es-CO", { hour:"2-digit", minute:"2-digit" });
    }

    function formatChatDay(iso) {
      const date = iso ? new Date(iso) : new Date();
      if (Number.isNaN(date.getTime())) return "Conversación";
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      if (dateKey(date) === dateKey(today)) return "Hoy";
      if (dateKey(date) === dateKey(yesterday)) return "Ayer";
      return date.toLocaleDateString("es-CO", { weekday:"long", day:"numeric", month:"short" });
    }

    function cloudOnlineUsers() {
      return cloudSync?.getOnlineUsers?.() || [];
    }

    function isCloudUserOnline(user) {
      if (!user) return false;
      return cloudOnlineUsers().some(online =>
        online.id === user.id ||
        String(online.username || "").toLowerCase() === String(user.username || "").toLowerCase()
      );
    }

    function cloudOnlineCount() {
      const online = cloudOnlineUsers();
      if (!online.length) return currentChatUser() ? 1 : 0;

      const knownKeys = new Set(state.chatUsers.flatMap(user => [
        user.id,
        String(user.username || "").toLowerCase()
      ]));

      return online.filter(user =>
        knownKeys.has(user.id) ||
        knownKeys.has(String(user.username || "").toLowerCase())
      ).length;
    }

    function memberPresence(user) {
      if (isCloudUserOnline(user)) {
        return {
          className: "online",
          label: user.id === state.chatSessionId ? "En línea ahora" : "En línea"
        };
      }

      const source = user.lastSeen || user.createdAt;
      const seenAt = source ? new Date(source) : null;
      if (!seenAt || Number.isNaN(seenAt.getTime())) return { className:"offline", label:"Sin actividad reciente" };
      const minutes = Math.max(1, Math.round((Date.now() - seenAt.getTime()) / 60000));
      if (minutes <= 5) return { className:"recent", label:`Activo hace ${minutes} min` };
      if (minutes < 60) return { className:"offline", label:`Visto hace ${minutes} min` };
      const hours = Math.round(minutes / 60);
      if (hours < 24) return { className:"offline", label:`Visto hace ${hours} h` };
      const days = Math.round(hours / 24);
      return { className:"offline", label:`Visto hace ${days} d` };
    }

    function touchChatUser(user) {
      if (!user) return;
      user.lastSeen = new Date().toISOString();
      saveChatUsers();
    }

    function addChatSystemMessage(text) {
      const message = { id: uid(), kind:"system", text, createdAt: new Date().toISOString() };
      state.chatMessages.push(message);
      saveChatMessages();
      notifyIncomingChat(message);
    }

    function saveTransactions() { storage.set("lq_transactions", state.transactions); }
    function saveMissing() { storage.set("lq_missing", state.missingItems); }
    function saveAppUsers() { storage.set("lq_app_users", state.appUsers); }
    function saveAppSession() { storage.set("lq_app_session", state.appSessionId); }
    function saveChatUsers() { storage.set("lq_chat_users", state.chatUsers); storage.set("lq_users", state.chatUsers); }
    function saveChatMessages() { storage.set("lq_chat_messages", state.chatMessages); storage.set("lq_messages", state.chatMessages); }
    function saveChatSession() { storage.set("lq_chat_session", state.chatSessionId); storage.set("lq_session", state.chatSessionId); }

    function setSupabaseStatus(text, status = "offline") {
      const chip = $("#supabaseStatusChip");
      if (!chip) return;
      chip.textContent = text;
      chip.dataset.status = status;
    }

    function reportSupabaseError(error) {
      console.warn("Supabase:", error);
      setSupabaseStatus("Supabase: local", "offline");
    }

    function friendlySupabaseLoginMessage(error) {
      const message = String(error?.message || "").toLowerCase();
      if (message.includes("invalid login") || message.includes("invalid credentials")) {
        return "Usuario o contraseña incorrectos en Supabase.";
      }
      if (message.includes("email not confirmed") || message.includes("confirm")) {
        return "Confirma el usuario en Supabase Auth antes de entrar.";
      }
      if (message.includes("relation") || message.includes("policy") || message.includes("permission")) {
        return "Ejecuta primero supabase/schema.sql en el SQL Editor.";
      }
      return "Revisa usuarios, contraseña y tablas de Supabase.";
    }

    function isSupabaseCredentialError(error) {
      const message = String(error?.message || "").toLowerCase();
      return message.includes("invalid login") || message.includes("invalid credentials");
    }


    function upsertLocalById(list, item) {
      if (!item?.id) return list;
      const index = list.findIndex(entry => entry.id === item.id);
      if (index >= 0) list[index] = { ...list[index], ...item };
      else list.push(item);
      return list;
    }

    function removeLocalById(list, id) {
      return list.filter(entry => entry.id !== id);
    }

    function hasLocalData() {
      return Boolean(state.transactions.length || state.missingItems.length || state.chatMessages.length);
    }

    function hasCloudData(payload) {
      return Boolean(payload?.transactions?.length || payload?.missingItems?.length || payload?.chatMessages?.length);
    }

    async function pushLocalDataToSupabase() {
      if (!cloudSync?.isReady?.()) return;
      const jobs = [];
      state.transactions.forEach(tx => jobs.push(cloudSync.upsertTransaction(tx)));
      state.missingItems.forEach(item => jobs.push(cloudSync.upsertMissingItem(item)));
      state.chatMessages
        .filter(message => message.kind !== "system")
        .forEach(message => jobs.push(cloudSync.upsertChatMessage(message)));
      await Promise.allSettled(jobs);
    }

    function applySupabaseChange(change) {
      if (!change || !cloudSyncBooted) return;
      const id = change.oldRow?.id || change.newRow?.id;

      if (change.domain === "profiles") {
        if (change.newRow) {
          mergeAccount(change.newRow);
          saveAppUsers();
          saveChatUsers();
        }
      }

      if (change.domain === "transactions") {
        state.transactions = change.eventType === "DELETE"
          ? removeLocalById(state.transactions, id)
          : upsertLocalById(state.transactions, change.newRow);
        saveTransactions();
      }

      if (change.domain === "missingItems") {
        state.missingItems = change.eventType === "DELETE"
          ? removeLocalById(state.missingItems, id)
          : upsertLocalById(state.missingItems, change.newRow);
        saveMissing();
      }

      if (change.domain === "chatMessages") {
        state.chatMessages = change.eventType === "DELETE"
          ? removeLocalById(state.chatMessages, id)
          : upsertLocalById(state.chatMessages, change.newRow);
        saveChatMessages();
        if (change.eventType !== "DELETE") notifyIncomingChat(change.newRow);
      }

      renderAll();
    }

    async function ensureSupabaseReady() {
      if (!cloudSync) return false;
      if (cloudSync.isReady?.()) return true;

      const initResult = await cloudSync.init();
      if (!initResult.ok) {
        setSupabaseStatus(
          initResult.reason === "missing-config" ? "Supabase: pendiente" : "Supabase: local",
          initResult.reason === "missing-config" ? "pending" : "offline"
        );
        return false;
      }

      return true;
    }

    async function hydrateSupabaseData() {
      if (!cloudSync?.isReady?.()) return;

      const teamUsers = await cloudSync.loadTeamUsers?.();
      if (Array.isArray(teamUsers) && teamUsers.length) {
        teamUsers.forEach(mergeAccount);
        saveAppUsers();
        saveChatUsers();
      }

      const payload = await cloudSync.loadAll();

      if (hasCloudData(payload)) {
        state.transactions = payload.transactions || [];
        state.missingItems = payload.missingItems || [];
        state.chatMessages = payload.chatMessages || [];
        saveTransactions();
        saveMissing();
        saveChatMessages();
      } else if (hasLocalData()) {
        await pushLocalDataToSupabase();
      }

      if (!cloudSyncBooted) {
        cloudSyncBooted = true;
        cloudSync.subscribe(applySupabaseChange);
      }

      if (!cloudPresenceSubscribed && cloudSync.subscribePresence) {
        cloudPresenceSubscribed = true;
        cloudSync.subscribePresence(() => renderAll());
      }
    }

    async function loginWithSupabase(username, password) {
      if (!await ensureSupabaseReady()) return null;
      const profile = await cloudSync.signInUser(username, password);
      const user = setAuthenticatedUser(profile, { activateChat: true });
      await hydrateSupabaseData();
      setSupabaseStatus("Supabase: conectado", "connected");
      renderAll();
      return user;
    }

    async function initSupabaseConnection() {
      if (!cloudSync) {
        setSupabaseStatus("Supabase: local", "offline");
        return;
      }

      setSupabaseStatus("Supabase: conectando", "pending");

      try {
        const ready = await ensureSupabaseReady();
        if (!ready) return;

        const sessionUser = await cloudSync.getSessionUser?.();
        if (sessionUser) {
          setAuthenticatedUser(sessionUser, { activateChat: true });
          await hydrateSupabaseData();
          setSupabaseStatus("Supabase: conectado", "connected");
        } else {
          setSupabaseStatus("Supabase: listo", "connected");
        }

        renderAll();
      } catch (error) {
        reportSupabaseError(error);
      }
    }

    function enforceFixedAccounts() {
      state.appUsers = buildFixedAccounts(state.appUsers);
      state.chatUsers = buildFixedAccounts(state.chatUsers);

      if (!state.appUsers.some(user => user.id === state.appSessionId)) {
        state.appSessionId = null;
      }

      if (!state.chatUsers.some(user => user.id === state.chatSessionId)) {
        state.chatSessionId = null;
      }

      saveAppUsers();
      saveChatUsers();
      saveAppSession();
      saveChatSession();
    }

    function showToast(title, text) {
      $("#toastTitle").textContent = title;
      $("#toastText").textContent = text;
      $("#toast").classList.add("visible");
      clearTimeout(window.toastTimer);
      window.toastTimer = setTimeout(() => $("#toast").classList.remove("visible"), 2600);
    }

    function setEmojiPickerOpen(open) {
      const input = $("#chatInput");
      const picker = $("#emojiPicker");
      const button = $("#emojiBtn");
      const canOpen = Boolean(open && input && !input.disabled);
      state.emojiPickerOpen = canOpen;
      if (picker) picker.hidden = !canOpen;
      if (button) button.setAttribute("aria-expanded", String(canOpen));
    }

    function renderEmojiPicker() {
      const grid = $("#emojiGrid");
      if (!grid) return;
      grid.innerHTML = "";
      CHAT_EMOJIS.forEach(emoji => {
        const button = document.createElement("button");
        button.className = "emoji-choice";
        button.type = "button";
        button.dataset.emoji = emoji;
        button.setAttribute("aria-label", `Insertar emoji ${emoji}`);
        button.textContent = emoji;
        grid.appendChild(button);
      });
    }

    function insertEmojiAtCursor(emoji) {
      const input = $("#chatInput");
      if (!input || input.disabled) return;
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      const before = input.value.slice(0, start);
      const after = input.value.slice(end);
      const leftSpace = before && !/\s$/.test(before) ? " " : "";
      const rightSpace = after && !/^\s/.test(after) ? " " : "";
      input.value = `${before}${leftSpace}${emoji}${rightSpace}${after}`;
      const cursor = before.length + leftSpace.length + emoji.length + rightSpace.length;
      input.focus();
      input.setSelectionRange(cursor, cursor);
      input.dispatchEvent(new Event("input", { bubbles:true }));
    }


    function getChatMessageById(id) {
      return state.chatMessages.find(message => message.id === id) || null;
    }

    function chatSenderName(message) {
      if (!message) return "Mensaje";
      if (message.kind === "system") return "Sistema";
      const sender = state.chatUsers.find(user => user.id === message.userId);
      if (message.userId === state.chatSessionId) return "Tú";
      return sender?.username || message.username || "Miembro";
    }

    function chatMessageSnippet(message, limit = 92) {
      const value = String(message?.text || "Mensaje sin texto").replace(/\s+/g, " ").trim();
      return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
    }

    function isChatViewActive() {
      return $("#chatView")?.classList.contains("active");
    }

    function currentChatUnread() {
      const user = currentChatUser();
      if (!user) return 0;
      const lastRead = state.chatReads[user.id] || "";
      return state.chatMessages.filter(message => {
        if (!message.createdAt || message.userId === user.id) return false;
        return !lastRead || message.createdAt > lastRead;
      }).length;
    }

    function saveChatReads() {
      storage.set("lq_chat_reads", state.chatReads);
    }

    function updateChatUnreadUI() {
      const unread = currentChatUnread();
      const tabBadge = $("#chatTabBadge");
      const headerBadge = $("#chatUnreadBadge");

      if (tabBadge) {
        tabBadge.hidden = unread <= 0;
        tabBadge.textContent = unread > 99 ? "99+" : String(unread);
      }

      if (headerBadge) {
        headerBadge.hidden = unread <= 0;
        headerBadge.textContent = `${unread} pendiente${unread === 1 ? "" : "s"}`;
      }

      document.title = unread > 0 ? `(${unread}) ${BASE_TITLE}` : BASE_TITLE;
    }

    function markChatAsRead() {
      const user = currentChatUser();
      if (!user) return;
      state.chatReads[user.id] = new Date().toISOString();
      saveChatReads();
      updateChatUnreadUI();
    }

    function normalizeReactions(message) {
      if (!message.reactions || Array.isArray(message.reactions)) message.reactions = {};
      Object.keys(message.reactions).forEach(emoji => {
        if (!Array.isArray(message.reactions[emoji])) message.reactions[emoji] = [];
      });
      return message.reactions;
    }

    function toggleChatReaction(messageId, emoji) {
      const user = currentChatUser();
      const message = getChatMessageById(messageId);
      if (!user || !message || message.kind === "system" || !CHAT_REACTION_EMOJIS.includes(emoji)) return;

      const reactions = normalizeReactions(message);
      const list = reactions[emoji] || [];
      const index = list.indexOf(user.id);

      if (index >= 0) list.splice(index, 1);
      else list.push(user.id);

      if (list.length) reactions[emoji] = list;
      else delete reactions[emoji];

      saveChatMessages();
      cloudSync?.upsertChatMessage?.(message).catch(reportSupabaseError);
      renderChat();
    }

    function renderMessageReactions(message, user) {
      const reactions = normalizeReactions(message);
      const chips = Object.entries(reactions)
        .filter(([, users]) => Array.isArray(users) && users.length)
        .map(([emoji, users]) => {
          const active = user && users.includes(user.id) ? " active" : "";
          return `<button class="reaction-chip${active}" type="button" data-chat-react="${message.id}" data-chat-emoji="${emoji}" title="Reaccionar con ${emoji}">${emoji} ${users.length}</button>`;
        }).join("");
      return chips ? `<div class="message-reactions">${chips}</div>` : "";
    }

    function renderReplyComposer() {
      const bar = $("#replyPreviewBar");
      if (!bar) return;

      const user = currentChatUser();
      const message = getChatMessageById(state.chatReplyToId);

      if (!user || !message || message.kind === "system") {
        state.chatReplyToId = null;
        bar.hidden = true;
        bar.innerHTML = "";
        return;
      }

      bar.hidden = false;
      bar.innerHTML = `
        <div>
          <span>Respondiendo a ${escapeHTML(chatSenderName(message))}</span>
          <strong>${escapeHTML(chatMessageSnippet(message, 56))}</strong>
          <p>Tu próximo mensaje quedará enlazado a este mensaje.</p>
        </div>
        <button class="reply-cancel" type="button" data-cancel-reply aria-label="Cancelar respuesta">×</button>`;
    }

    function playChatPing() {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;

        chatAudioContext = chatAudioContext || new AudioContextClass();
        const oscillator = chatAudioContext.createOscillator();
        const gain = chatAudioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(740, chatAudioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(520, chatAudioContext.currentTime + 0.12);

        gain.gain.setValueAtTime(0.0001, chatAudioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.05, chatAudioContext.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, chatAudioContext.currentTime + 0.16);

        oscillator.connect(gain);
        gain.connect(chatAudioContext.destination);
        oscillator.start();
        oscillator.stop(chatAudioContext.currentTime + 0.17);
      } catch {}
    }

    function notifyIncomingChat(message) {
      const user = currentChatUser();
      if (!user || !message || message.userId === user.id) return;

      updateChatUnreadUI();

      if (isChatViewActive() && !document.hidden) return;

      const sender = escapeHTML(chatSenderName(message));
      const snippet = chatMessageSnippet(message, 80);
      showToast("Nuevo mensaje", `${sender}: ${snippet}`);
      playChatPing();
    }

    function addChatMessage({ user, text, replyToId = null }) {
      const now = new Date();
      const message = {
        id: uid(),
        userId: user.id,
        username: user.username,
        text,
        time: formatChatTime(now.toISOString()),
        createdAt: now.toISOString(),
        status: "sent",
        replyToId,
        reactions: {}
      };

      state.chatMessages.push(message);
      touchChatUser(user);
      saveChatMessages();
      cloudSync?.upsertChatMessage?.(message).catch(reportSupabaseError);
      return message;
    }


    function setView(name) {
      $$(".tab").forEach(tab => tab.classList.toggle("active", tab.dataset.view === name));
      $$(".view").forEach(view => view.classList.remove("active"));
      $("#" + name + "View").classList.add("active");

      if (name === "chat") {
        markChatAsRead();
      } else {
        updateChatUnreadUI();
      }
    }

    function updateAppLock() {
      const user = currentAppUser();
      document.body.classList.toggle("app-locked", !user);
      $("#appSessionChip").textContent = user ? `Sistema: ${user.username}` : "Sistema: sin sesión";
    }

    function getTransactionsForDate(key, applyFilter = true) {
      return state.transactions.filter(tx => {
        const sameDate = tx.date === key;
        const sameFilter = !applyFilter || state.filter === "ALL" || tx.payment === state.filter;
        return sameDate && sameFilter;
      });
    }

    function getTotals(transactions) {
      return transactions.reduce((acc, tx) => {
        if (tx.type === "income") acc.income += tx.amount;
        if (tx.type === "expense") acc.expense += tx.amount;
        if (tx.payment === "NEQUI") acc.nequi += 1;
        if (tx.payment === "EFECTIVO") acc.cash += 1;
        return acc;
      }, { income:0, expense:0, nequi:0, cash:0 });
    }

    function getDayRank(balance) {
      if (balance >= 450000) return "S";
      if (balance >= 250000) return "A";
      if (balance >= 100000) return "B";
      if (balance >= 0) return "C";
      return "D";
    }

    function renderSummary() {
      const month = state.currentDate.getMonth();
      const year = state.currentDate.getFullYear();
      const monthTx = state.transactions.filter(tx => {
        const date = parseKey(tx.date);
        const inMonth = date.getMonth() === month && date.getFullYear() === year;
        const inFilter = state.filter === "ALL" || tx.payment === state.filter;
        return inMonth && inFilter;
      });

      const totals = getTotals(monthTx);
      const balance = totals.income - totals.expense;
      $("#incomeTotal").textContent = formatMoney(totals.income);
      $("#expenseTotal").textContent = formatMoney(totals.expense);
      $("#balanceTotal").textContent = formatMoney(balance);
      $("#paymentSplit").textContent = `${totals.nequi} / ${totals.cash}`;

      const xp = Math.min(1000, Math.round((totals.income / 1200000) * 1000) + monthTx.length * 20);
      $("#xpLabel").textContent = `${xp} / 1000`;
      $("#xpFill").style.width = `${Math.min(100, xp / 10)}%`;
      $("#levelValue").textContent = Math.max(1, Math.floor(xp / 220) + 1);
      $("#salesDays").textContent = new Set(monthTx.filter(tx => tx.type === "income").map(tx => tx.date)).size;
      $("#missingPendingDash").textContent = state.missingItems.filter(item => !item.done).length;
    }

    function renderCalendar() {
      const year = state.currentDate.getFullYear();
      const month = state.currentDate.getMonth();
      $("#monthTitle").textContent = `${monthNames[month]} ${year}`;
      $("#daysGrid").innerHTML = "";

      const firstDay = new Date(year, month, 1);
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const startOffset = (firstDay.getDay() + 6) % 7;

      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("div");
        empty.className = "day empty";
        $("#daysGrid").appendChild(empty);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const key = dateKey(date);
        const txs = getTransactionsForDate(key, true);
        const allTxs = getTransactionsForDate(key, false);
        const totals = getTotals(txs);
        const balance = totals.income - totals.expense;
        const selected = key === dateKey(state.selectedDate);
        const hasNequi = allTxs.some(tx => tx.payment === "NEQUI");
        const hasCash = allTxs.some(tx => tx.payment === "EFECTIVO");

        const dayBtn = document.createElement("button");
        dayBtn.className = `day ${selected ? "selected" : ""}`;
        dayBtn.innerHTML = `
          <div class="day-top"><span class="day-number">${day}</span><span class="day-rank">${getDayRank(balance)}</span></div>
          <div class="day-money">
            <div class="money-line"><span>In</span><strong>${formatMoney(totals.income)}</strong></div>
            <div class="money-line"><span>Out</span><strong>${formatMoney(totals.expense)}</strong></div>
            <div class="money-line"><span>Net</span><strong>${formatMoney(balance)}</strong></div>
          </div>
          <div class="payment-dots">${hasNequi ? '<span class="pay-dot nequi"></span>' : ''}${hasCash ? '<span class="pay-dot cash"></span>' : ''}</div>
        `;
        dayBtn.addEventListener("click", () => {
          state.selectedDate = date;
          renderAll();
          setView("movements");
        });
        $("#daysGrid").appendChild(dayBtn);
      }
    }

    function renderDayDetail() {
      const key = dateKey(state.selectedDate);
      const readable = state.selectedDate.toLocaleDateString("es-CO", { weekday:"long", day:"numeric", month:"long", year:"numeric" });
      const txs = getTransactionsForDate(key, true);
      const totals = getTotals(txs);
      const balance = totals.income - totals.expense;

      $("#selectedDateTitle").textContent = readable.charAt(0).toUpperCase() + readable.slice(1);
      $("#dayIncome").textContent = formatMoney(totals.income);
      $("#dayExpense").textContent = formatMoney(totals.expense);
      $("#dayRank").textContent = getDayRank(balance);
      $("#transactionsList").innerHTML = "";

      if (!txs.length) {
        $("#transactionsList").innerHTML = `<div class="empty">Sin movimientos.</div>`;
        return;
      }

      txs.slice().reverse().forEach(tx => {
        const row = document.createElement("div");
        row.className = "row-card";
        row.innerHTML = `
          <div>
            <div class="row-title">${tx.name}</div>
            <div class="row-meta">
              <span class="tag ${tx.type}">${tx.type === "income" ? "Ingreso" : "Gasto"}</span>
              <span class="tag ${tx.payment === "NEQUI" ? "nequi" : "cash"}">${tx.payment}</span>
              <span class="tag date">${tx.date}</span>
            </div>
          </div>
          <div>
            <div class="value ${tx.type === "income" ? "positive" : "negative"}">${tx.type === "income" ? "+" : "-"}${formatMoney(tx.amount)}</div>
            <button class="delete-btn" data-tx="${tx.id}">Eliminar</button>
          </div>`;
        $("#transactionsList").appendChild(row);
      });

      $$("[data-tx]").forEach(btn => btn.addEventListener("click", () => {
        const transactionId = btn.dataset.tx;
        state.transactions = state.transactions.filter(tx => tx.id !== transactionId);
        saveTransactions();
        cloudSync?.deleteTransaction?.(transactionId).catch(reportSupabaseError);
        renderAll();
        showToast("Movimiento eliminado", "Eliminado.");
      }));
    }

    function renderMissing() {
      const pending = state.missingItems.filter(item => !item.done).length;
      const done = state.missingItems.filter(item => item.done).length;
      $("#missingCount").textContent = pending;
      $("#missingDone").textContent = done;
      $("#missingList").innerHTML = "";

      if (!state.missingItems.length) {
        $("#missingList").innerHTML = `<div class="empty">Sin faltantes.</div>`;
        return;
      }

      state.missingItems.forEach(item => {
        const row = document.createElement("div");
        row.className = `row-card missing ${item.done ? "done" : ""}`;
        row.innerHTML = `
          <div>
            <div class="row-title">${item.name}</div>
            <div class="row-meta"><span class="tag date">Cantidad: ${item.qty}</span><span class="tag ${item.done ? "income" : "expense"}">${item.done ? "Completado" : "Pendiente"}</span></div>
          </div>
          <div>
            <button class="check-btn" data-check="${item.id}">${item.done ? "Reabrir" : "Listo"}</button>
            <button class="delete-btn" data-item="${item.id}">Eliminar</button>
          </div>`;
        $("#missingList").appendChild(row);
      });

      $$("[data-check]").forEach(btn => btn.addEventListener("click", () => {
        const item = state.missingItems.find(i => i.id === btn.dataset.check);
        if (item) {
          item.done = !item.done;
          item.updatedAt = new Date().toISOString();
          cloudSync?.upsertMissingItem?.(item).catch(reportSupabaseError);
        }
        saveMissing();
        renderAll();
      }));

      $$("[data-item]").forEach(btn => btn.addEventListener("click", () => {
        const itemId = btn.dataset.item;
        state.missingItems = state.missingItems.filter(item => item.id !== itemId);
        saveMissing();
        cloudSync?.deleteMissingItem?.(itemId).catch(reportSupabaseError);
        renderAll();
        showToast("Objeto eliminado", "Eliminado.");
      }));
    }

    function renderMembers() {
      $("#membersList").innerHTML = "";
      if (!state.chatUsers.length) {
        $("#membersList").innerHTML = `<div class="empty">Sin miembros.</div>`;
        return;
      }

      const ordered = state.chatUsers.slice().sort((a, b) => {
        if (a.id === state.chatSessionId) return -1;
        if (b.id === state.chatSessionId) return 1;
        return (a.username || "").localeCompare(b.username || "");
      });

      ordered.forEach(user => {
        const presence = memberPresence(user);
        const row = document.createElement("div");
        row.className = "member";
        row.style.setProperty("--member-color", chatAccent(user));
        row.innerHTML = `
          <div class="member-avatar">${chatInitials(user.username)}<span class="presence-dot ${presence.className}"></span></div>
          <div class="member-info">
            <div class="member-name">${escapeHTML(user.username)}${user.id === state.chatSessionId ? `<span class="member-you">Tú</span>` : ""}</div>
            <span>${presence.label}</span>
          </div>`;
        $("#membersList").appendChild(row);
      });
    }

    function renderChat() {
      const user = currentChatUser();
      const totalMembers = state.chatUsers.length;
      const onlineMembers = cloudOnlineCount();
      const unread = currentChatUnread();

      $("#chatSessionChip").textContent = user
        ? `Chat: ${user.username}${unread ? ` · ${unread} pendiente${unread === 1 ? "" : "s"}` : ""}`
        : "Chat: sin sesión";
      $("#chatPresence").textContent = `${totalMembers} miembro${totalMembers === 1 ? "" : "s"} · ${onlineMembers} en línea`;
      $("#chatStatus").textContent = user
        ? (state.chatTypingPreview ? `${user.username} está escribiendo…` : `Sesión activa como ${user.username}`)
        : "Sin sesión.";

      $("#chatLogoutBtn").style.display = user ? "inline-flex" : "none";
      $("#chatInput").disabled = !user;
      $("#sendChatBtn").disabled = !user;
      $("#emojiBtn").disabled = !user;
      $$(".quick-reply").forEach(btn => btn.disabled = !user);

      setEmojiPickerOpen(user ? state.emojiPickerOpen : false);
      renderReplyComposer();
      updateChatUnreadUI();

      $("#chatMessages").innerHTML = "";

      if (!user) {
        $("#chatMessages").innerHTML = `<div class="locked">🔐 Inicia sesión con tu usuario del chat para ver y enviar mensajes.</div>`;
        renderMembers();
        return;
      }

      if (!state.chatMessages.length) {
        $("#chatMessages").innerHTML = `<div class="empty">Aún no hay mensajes. Escribe el primero para abrir la conversación del equipo.</div>`;
      } else {
        let lastDay = "";
        state.chatMessages.forEach(message => {
          const createdAt = message.createdAt || new Date().toISOString();
          const dayLabel = formatChatDay(createdAt);

          if (dayLabel !== lastDay) {
            const separator = document.createElement("div");
            separator.className = "date-separator";
            separator.textContent = dayLabel;
            $("#chatMessages").appendChild(separator);
            lastDay = dayLabel;
          }

          if (message.kind === "system") {
            const systemRow = document.createElement("div");
            systemRow.className = "system-message";
            systemRow.textContent = `✦ ${message.text}`;
            $("#chatMessages").appendChild(systemRow);
            return;
          }

          const sender = state.chatUsers.find(u => u.id === message.userId) || { username: message.username || "Miembro", id: message.userId };
          const isMe = message.userId === user.id;
          const row = document.createElement("div");
          row.className = `message-row ${isMe ? "me" : "other"}`;

          const replyTo = getChatMessageById(message.replyToId);
          const replyHTML = replyTo && replyTo.kind !== "system"
            ? `<div class="message-reply">
                <strong>${escapeHTML(chatSenderName(replyTo))}</strong>
                <span>${escapeHTML(chatMessageSnippet(replyTo, 76))}</span>
              </div>`
            : "";

          const reactionButtons = CHAT_REACTION_EMOJIS.map(emoji => {
            const reactions = normalizeReactions(message);
            const active = reactions[emoji]?.includes(user.id) ? " active" : "";
            return `<button class="reaction-action${active}" type="button" data-chat-react="${message.id}" data-chat-emoji="${emoji}" title="Reaccionar con ${emoji}">${emoji}</button>`;
          }).join("");

          row.innerHTML = `
            ${isMe ? "" : `<div class="message-avatar" style="--avatar-color:${chatAccent(sender)}">${chatInitials(sender.username)}</div>`}
            <div class="message ${isMe ? "me" : ""}">
              <div class="message-head">
                <span class="message-user">${isMe ? "Tú" : escapeHTML(sender.username)}</span>
                <span class="message-time">${message.time || formatChatTime(createdAt)}</span>
              </div>
              ${replyHTML}
              <div class="message-text">${escapeHTML(message.text)}</div>
              ${renderMessageReactions(message, user)}
              <div class="message-tools">
                <button class="message-tool" type="button" data-chat-reply="${message.id}">Responder</button>
                <div class="reaction-actions">${reactionButtons}</div>
              </div>
              ${isMe ? `<div class="message-status">✓✓ enviado al equipo</div>` : ""}
            </div>
            ${isMe ? `<div class="message-avatar" style="--avatar-color:${chatAccent(sender)}">${chatInitials(sender.username)}</div>` : ""}`;
          $("#chatMessages").appendChild(row);
        });
      }

      if (state.chatTypingPreview) {
        const typing = document.createElement("div");
        typing.className = "typing-card";
        typing.innerHTML = `<span>Escribiendo</span><span class="typing-dots"><i></i><i></i><i></i></span>`;
        $("#chatMessages").appendChild(typing);
      }

      if (isChatViewActive()) markChatAsRead();

      $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;
      renderMembers();
    }
    function renderAll() {
      updateAppLock();
      renderSummary();
      renderCalendar();
      renderDayDetail();
      renderMissing();
      renderChat();
      updateMascotGreeting();
    }

    function mountSlimeCompanion() {
      const mount = $("#slimeCompanionMount");
      const root = mount.attachShadow({ mode: "open" });
      root.innerHTML = `
        <style>
          ${MASCOT_CSS}
          :host {
            all: initial;
            position: fixed;
            right: max(18px, calc((100vw - 1380px) / 2 - 250px));
            bottom: 42px;
            width: 390px;
            height: 430px;
            z-index: 130;
            pointer-events: none;
            user-select: none;
            touch-action: none;
            font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          }
          .companion-scale {
            position: absolute;
            right: 0;
            bottom: 0;
            width: 600px;
            height: 600px;
            transform: scale(.48);
            transform-origin: bottom right;
            pointer-events: none;
          }
          .mascot-wrap {
            width: 600px !important;
            height: 600px !important;
            pointer-events: auto !important;
          }
          .mascot {
            cursor: grab;
            touch-action: none;
          }
          .mascot-wrap.dragging .mascot {
            cursor: grabbing;
          }
          .speech-bubble {
            left: 92% !important;
            top: -150px !important;
            min-width: 470px !important;
            max-width: 540px !important;
            padding: 24px 30px !important;
            border-radius: 32px 32px 32px 10px !important;
            font-size: 34px !important;
            line-height: 1.24 !important;
            font-weight: 950 !important;
            letter-spacing: -0.015em !important;
            box-shadow:
              0 0 30px rgba(133, 213, 255, .95),
              0 18px 48px rgba(0, 20, 80, .32) !important;
          }
          .speech-bubble.show {
            transform: translateX(-50%) scale(1) !important;
          }
          .anger-mark,
          .angry-steam {
            display: none !important;
          }
          @media (max-width: 1500px) {
            :host {
              right: 16px;
              bottom: 34px;
              width: 330px;
              height: 380px;
            }
            .companion-scale {
              transform: scale(.42);
            }
            .speech-bubble {
              min-width: 440px !important;
              max-width: 500px !important;
              font-size: 34px !important;
            }
          }
          @media (max-width: 760px) {
            :host {
              right: 10px;
              bottom: 78px;
              width: 250px;
              height: 300px;
            }
            .companion-scale {
              transform: scale(.34);
            }
            .speech-bubble {
              left: 56% !important;
              top: -128px !important;
              min-width: 420px !important;
              max-width: 470px !important;
              padding: 22px 26px !important;
              font-size: 32px !important;
            }
          }
        </style>
        <div class="companion-scale">${MASCOT_HTML}</div>
      `;

      const mascot = root.getElementById("mascot");
      const speech = root.getElementById("speechBubble");
      const mascotWrap = root.querySelector(".mascot-wrap");
      let sleepy = false;
      let mascotIndex = 0;
      let dragState = null;
      let suppressMascotClick = false;
      const mascotActionMemory = {};
      const mascotPositionKey = "ledger_quest_mascot_position_v1";

      function clampNumber(value, min, max) {
        if (max < min) return min;
        return Math.min(Math.max(value, min), max);
      }

      function applyMascotPosition(left, top, persist = true) {
        const rect = mount.getBoundingClientRect();
        const width = rect.width || 390;
        const height = rect.height || 430;
        const padding = 8;
        const maxLeft = Math.max(padding, window.innerWidth - width - padding);
        const maxTop = Math.max(padding, window.innerHeight - height - padding);
        const safeLeft = clampNumber(left, padding, maxLeft);
        const safeTop = clampNumber(top, padding, maxTop);

        mount.style.left = `${safeLeft}px`;
        mount.style.top = `${safeTop}px`;
        mount.style.right = "auto";
        mount.style.bottom = "auto";

        if (persist) {
          storage.set(mascotPositionKey, { left: safeLeft, top: safeTop });
        }
      }

      function restoreMascotPosition() {
        const saved = storage.get(mascotPositionKey, null);
        if (!saved || !Number.isFinite(saved.left) || !Number.isFinite(saved.top)) return;
        requestAnimationFrame(() => applyMascotPosition(saved.left, saved.top, false));
      }

      function startMascotDrag(event) {
        if (event.button !== undefined && event.button !== 0) return;

        const rect = mount.getBoundingClientRect();
        dragState = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originLeft: rect.left,
          originTop: rect.top,
          moved: false
        };

        mascotWrap.classList.add("dragging");
        mascotWrap.setPointerCapture?.(event.pointerId);
        event.preventDefault();
      }

      function moveMascotDrag(event) {
        if (!dragState || dragState.pointerId !== event.pointerId) return;

        const dx = event.clientX - dragState.startX;
        const dy = event.clientY - dragState.startY;

        if (!dragState.moved && Math.hypot(dx, dy) > 4) {
          dragState.moved = true;
          suppressMascotClick = true;
        }

        applyMascotPosition(dragState.originLeft + dx, dragState.originTop + dy, false);
      }

      function endMascotDrag(event) {
        if (!dragState || dragState.pointerId !== event.pointerId) return;

        const moved = dragState.moved;
        dragState = null;
        mascotWrap.classList.remove("dragging");
        mascotWrap.releasePointerCapture?.(event.pointerId);

        const rect = mount.getBoundingClientRect();
        applyMascotPosition(rect.left, rect.top, true);

        if (moved) {
          window.mascotReact?.("mascot-drag");
          setTimeout(() => { suppressMascotClick = false; }, 220);
        }
      }

      mascotWrap.addEventListener("pointerdown", startMascotDrag);
      mascotWrap.addEventListener("pointermove", moveMascotDrag);
      mascotWrap.addEventListener("pointerup", endMascotDrag);
      mascotWrap.addEventListener("pointercancel", endMascotDrag);

      window.addEventListener("resize", () => {
        if (!mount.style.left || !mount.style.top) return;
        const rect = mount.getBoundingClientRect();
        applyMascotPosition(rect.left, rect.top, true);
      });

      restoreMascotPosition();

      function yesterdayStats() {
        const y = new Date();
        y.setDate(y.getDate() - 1);
        const key = dateKey(y);
        const txs = state.transactions.filter(tx => tx.date === key);
        const totals = getTotals(txs);
        return { income: totals.income, expense: totals.expense, balance: totals.income - totals.expense, count: txs.length };
      }

      const lines = [
        () => "¿Cómo estás hoy? Revisa caja antes de empezar, solo por si acaso.",
        () => "¿Preparad@ para el día de hoy? Hmph… más te vale empezar con energía.",
        () => "Consejo: registra cada venta al momento. Luego no digas que el slime no avisó.",
        () => "No olvides revisar faltantes. Un negocio sin stock se ve triste, ¿sabes?",
        () => {
          const y = yesterdayStats();
          if (y.count === 0) return "Ayer no registraste ventas. No pasa nada… hoy puedes remontar. Yo vigilo.";
          if (y.balance < 0) return `Ayer cerró en ${formatMoney(y.balance)}. Fue pesado, pero hoy se puede recuperar. Ánimo, ¿sí?`;
          if (y.income >= 250000) return `Ayer vendiste ${formatMoney(y.income)}. Bien hecho… no es que esté orgullosa ni nada.`;
          return `Ayer hubo ventas por ${formatMoney(y.income)}. Paso a paso, hoy puede salir mejor.`;
        },
        () => "Primero caja, luego inventario, luego chat. Orden básico, no magia… aunque yo sí soy mágica."
      ];

      function say(text) {
        speech.textContent = text;
        speech.classList.add("show");
        clearTimeout(root._speechTimer);
        root._speechTimer = setTimeout(() => speech.classList.remove("show"), 6200);
      }

      const actionMessages = {
        "app-auth-tab": [
          "¿Vas a cambiar de modo? Bien, pero no olvides la contraseña.",
          "Ingreso o registro… elige bien, capitán del negocio.",
          "Ese panel decide quién entra al reino contable. Qué dramático, ¿no?"
        ],
        "chat-auth-tab": [
          "El chat también tiene puerta propia. Seguridad primero, chisme después.",
          "Nuevo usuario de chat o entrada normal… yo estoy vigilando.",
          "Me gusta que el chat tenga su propio acceso. Se ve profesional."
        ],
        "app-register-submit": [
          detail => `Nueva cuenta principal para ${detail.username || "el sistema"}. Bienvenid@ a Ledger Quest.`,
          "Cuenta creada. Ahora sí, el negocio tiene guardián oficial.",
          "Registro listo. No pierdas esa clave, que luego me culpan a mí."
        ],
        "app-login-submit": [
          detail => `Entrando al sistema como ${detail.username || "usuario"}. Ponte en modo productividad.`,
          "Acceso solicitado. Si todo está bien, abro el tablero.",
          "Login en marcha. Yo ya estoy acomodando mis alitas."
        ],
        "app-logout": [
          "Cerrando sistema. Dejo la caja quietecita y vigilada.",
          "Sesión cerrada. Nadie toca mis numeritos sin permiso.",
          "Hasta luego. Cuando vuelvas, revisamos el negocio otra vez."
        ],
        "tab-dashboard": [
          "Dashboard abierto. Aquí se ve si el negocio está brillando o pidiendo auxilio.",
          "Volvimos al tablero principal. Respira, mira los totales y manda.",
          "Resumen general listo. Me encanta cuando todo se ve ordenadito."
        ],
        "tab-calendar": [
          "Calendario abierto. Cada día cuenta una historia de ventas.",
          "Miremos fechas. El pasado no miente… aunque a veces duele.",
          "Modo calendario activado. Escoge un día y yo hago cara de análisis."
        ],
        "tab-movements": [
          "Movimientos. Aquí entra la verdad: ingresos y gastos.",
          "Hora de registrar plata. Solo NEQUI o EFECTIVO, como manda la regla.",
          "Abriendo movimientos. Que no se escape ni una venta."
        ],
        "tab-missing": [
          "Faltantes abierto. Inventario triste, slime atento.",
          "Vamos a cazar pendientes. Nada de quedarse sin stock.",
          "Lista de faltantes lista. Reponer también es ganar XP."
        ],
        "tab-chat": [
          "Chat abierto. Hablen bonito, que yo leo todo.",
          "Modo equipo activado. Chisme operativo, por favor.",
          "Aquí se coordina el negocio. Yo pongo la ternura y la vigilancia."
        ],
        "calendar-prev": [
          "Retrocediendo de mes. Vamos a revisar la historia.",
          "Mes anterior. A ver qué secretos contables aparecen.",
          "Mirando hacia atrás… pero sin quedarse allá, ¿sí?"
        ],
        "calendar-next": [
          "Siguiente mes. Eso suena a planes y metas nuevas.",
          "Avanzando en el calendario. El futuro pide orden.",
          "Mes siguiente listo. Me gusta esa energía de planificación."
        ],
        "calendar-today": [
          "Volvemos a hoy. El presente es donde se gana la partida.",
          "Día actual seleccionado. Aquí empieza la misión.",
          "Hoy, hoy, hoy. No me lo dejes sin registrar."
        ],
        "calendar-day": [
          "Día seleccionado. Veamos cómo se portó la caja.",
          "Ese día queda bajo mi lupa slime.",
          "Fecha marcada. Ahora registra o revisa con calma."
        ],
        "filter": [
          detail => `Filtro ${detail.filter || "seleccionado"}. Separar la plata ayuda mucho.`,
          "Filtro cambiado. Me gusta ver los datos limpiecitos.",
          "Ajustando vista de pagos. NEQUI por aquí, efectivo por allá."
        ],
        "transaction-submit": [
          detail => detail.type === "income"
            ? `Ingreso registrado por ${formatMoney(detail.amount || 0)}. Eso sí me alegra las antenitas.`
            : `Gasto registrado por ${formatMoney(detail.amount || 0)}. Dolió un poquito, pero quedó claro.`,
          detail => `${detail.payment || "Pago"} anotado. Así no se nos pierde la pista.`,
          "Movimiento guardado. Pequeños registros, gran control."
        ],
        "delete-item": [
          "Eliminado. Puf… desapareció del tablero.",
          "Registro borrado. Espero que fuera a propósito, humano.",
          "Hecho. Lo quité, pero mi ojito juzgón sigue activo."
        ],
        "inventory-submit": [
          detail => `Faltante agregado: ${detail.item || "nuevo item"}. Que no se quede pendiente mucho tiempo.`,
          "Objeto faltante anotado. El inventario respira un poquito.",
          "Pendiente guardado. Luego no digas “se me olvidó”."
        ],
        "missing-toggle": [
          "Estado cambiado. ¡Eso parece progreso!",
          "Marcado. El inventario me está sonriendo.",
          "Bien. Cada pendiente cerrado sube el ánimo del negocio."
        ],
        "chat-login-submit": [
          detail => `Entrando al chat como ${detail.username || "miembro"}. A coordinar con estilo.`,
          "Acceso al chat en marcha. Que empiece la comunicación.",
          "Login de chat solicitado. Yo preparo las burbujitas."
        ],
        "chat-register-submit": [
          detail => `Nuevo miembro de chat: ${detail.username || "usuario"}. Más manos para la misión.`,
          "Usuario de chat creado. El equipo crece.",
          "Cuenta de chat lista. Ya pueden coordinar sin gritar por la tienda."
        ],
        "chat-logout": [
          "Saliste del chat. Silencio operativo… por ahora.",
          "Chat cerrado. Yo sigo aquí, por si vuelves.",
          "Sesión de chat terminada. Buen descanso de mensajes."
        ],
        "chat-submit": [
          "Mensaje enviado. Qué comunicación tan eficiente.",
          "Burbujita lanzada al equipo.",
          "Enviado. Ojalá respondan rápido, que la intriga pesa."
        ],
        "chat-emoji-open": [
          "Selector de emojis abierto. Ahora sí, comunicación con sabor.",
          "Elige un emoji. A veces una carita dice más que un informe.",
          "Modo emoji activado. No abuses del 😂… bueno, tal vez un poquito."
        ],
        "chat-emoji-close": [
          "Cerré los emojis. Volvemos al texto serio, supuestamente.",
          "Panel de emojis guardado. La ternura queda en pausa.",
          "Sin emojis por ahora. Me comporto."
        ],
        "chat-emoji-pick": [
          detail => `Emoji ${detail.emoji || "seleccionado"} agregado. Excelente elección visual.`,
          "Emoji insertado. El mensaje ganó personalidad.",
          "Carita puesta. Esto ya parece chat de verdad."
        ],
        "chat-quick-reply": [
          "Respuesta rápida cargada. Velocidad nivel slime.",
          "Atajo usado. Me gustan las personas prácticas.",
          "Mensaje preparado en un clic. Eso ahorra energía."
        ],
        "chat-reply": [
          "Vas a responder un mensaje. Contexto: aprobado.",
          "Respuesta enlazada. Así nadie se pierde en la conversación.",
          "Perfecto, responder directo evita confusiones."
        ],
        "chat-cancel-reply": [
          "Respuesta cancelada. Cambiaste de idea, pasa.",
          "Quité el enlace de respuesta. Mensaje libre otra vez.",
          "Cancelado. El chat respira sin compromiso."
        ],
        "chat-reaction": [
          detail => `Reacción ${detail.emoji || "emoji"} puesta. Pequeña, pero poderosa.`,
          "Reaccionaste al mensaje. Comunicación sin escribir, qué moderno.",
          "Emoji de reacción aplicado. Yo también habría reaccionado."
        ],
        "field-focus": [
          "Campo listo. Escribe con cuidado, que los números no perdonan.",
          "Te escucho. Bueno… leo lo que escribes.",
          "Entrada seleccionada. No me pongas cualquier cosa, ¿eh?"
        ],
        "field-change": [
          "Opción cambiada. Buen ajuste.",
          "Configuración actualizada. Eso afecta cómo leo el movimiento.",
          "Cambio detectado. Me gustan las decisiones claras."
        ],
        "mascot-drag": [
          "Listo, ahora me quedo aquí. También puedes moverme con el dedo.",
          "¡Wiii! Me moviste de lugar. Este rincón tiene buena energía.",
          "Reubicación completada. Soy una mascota flexible, pero con dignidad.",
          "Me dejaste aquí. Perfecto, desde este puesto vigilo mejor."
        ],
        "default": [
          "Acción detectada. Yo estoy prestando atención.",
          "Hmm, hiciste algo. Lo anoto en mi memoria slime.",
          "Movimiento registrado por mis sentidos mágicos."
        ]
      };

      function chooseActionMessage(action, detail = {}) {
        const bank = actionMessages[action] || actionMessages.default;
        const previous = mascotActionMemory[action] ?? -1;
        const index = (previous + 1) % bank.length;
        mascotActionMemory[action] = index;
        const entry = bank[index];
        return typeof entry === "function" ? entry(detail) : entry;
      }

      window.mascotSpeak = text => {
        if (typeof text === "string" && text.trim()) say(text.trim());
      };

      window.mascotReact = (action = "default", detail = {}) => {
        const message = chooseActionMessage(action, detail);
        if (message) say(message);
      };

      window.updateMascotGreeting = () => {
        if (!currentAppUser()) {
          say("Inicia sesión primero. No puedo cuidar un negocio fantasma, ¿sabes?");
          return;
        }
        const hour = new Date().getHours();
        sleepy = hour < 7 || hour >= 22;
        mascot.classList.toggle("sleepy", sleepy);
        if (sleepy) {
          say("Estoy dormilona… pero igual revisa caja antes de cerrar, ¿sí?");
        } else {
          const y = yesterdayStats();
          if (y.count && y.balance < 0) say("Ayer estuvo flojo, pero no te rindas. Hoy se puede mejorar.");
          else if (y.count && y.income >= 250000) say("Ayer fue buen día. Hoy mantén el ritmo… tsk, tú puedes.");
          else say("¿Cómo estás hoy? Revisa caja antes de empezar, solo por si acaso.");
        }
      };

      mascot.addEventListener("click", () => {
        if (suppressMascotClick) return;
        if (!currentAppUser()) {
          say("Primero entra al sistema. Luego me tocas. Orden, por favor.");
          return;
        }
        sleepy = !sleepy;
        mascot.classList.toggle("sleepy", sleepy);
        mascotIndex = (mascotIndex + 1) % lines.length;
        say(lines[mascotIndex]());
      });

      setTimeout(() => window.updateMascotGreeting(), 450);
      setInterval(() => {
        if (currentAppUser()) {
          mascotIndex = (mascotIndex + 1) % lines.length;
          say(lines[mascotIndex]());
        }
      }, 26000);
    }

    window.updateMascotGreeting = () => {};

    $$(".tab").forEach(tab => tab.addEventListener("click", () => setView(tab.dataset.view)));

    function getMascotClickReaction(target) {
      const button = target.closest?.("button");
      if (!button || button.disabled) return null;

      if (button.dataset.emoji) return { action: "chat-emoji-pick", detail: { emoji: button.dataset.emoji } };
      if (button.id === "emojiBtn") return { action: "chat-emoji-open" };
      if (button.id === "emojiCloseBtn") return { action: "chat-emoji-close" };
      if (button.dataset.quick) return { action: "chat-quick-reply", detail: { text: button.dataset.quick } };
      if (button.dataset.chatReply) return { action: "chat-reply", detail: { id: button.dataset.chatReply } };
      if (button.dataset.chatReact) return { action: "chat-reaction", detail: { emoji: button.dataset.chatEmoji } };
      if (button.hasAttribute("data-cancel-reply")) return { action: "chat-cancel-reply" };

      if (button.dataset.view) return { action: `tab-${button.dataset.view}` };
      if (button.dataset.appAuth) return { action: "app-auth-tab", detail: { mode: button.dataset.appAuth } };
      if (button.dataset.chatAuth) return { action: "chat-auth-tab", detail: { mode: button.dataset.chatAuth } };
      if (button.id === "prevMonth") return { action: "calendar-prev" };
      if (button.id === "nextMonth") return { action: "calendar-next" };
      if (button.id === "todayBtn") return { action: "calendar-today" };
      if (button.id === "appLogoutBtn") return { action: "app-logout" };
      if (button.id === "chatLogoutBtn") return { action: "chat-logout" };
      if (button.classList.contains("filter")) return { action: "filter", detail: { filter: button.dataset.filter } };
      if (button.classList.contains("day") && !button.classList.contains("empty")) return { action: "calendar-day" };
      if (button.classList.contains("delete-btn")) return { action: "delete-item" };
      if (button.classList.contains("check-btn")) return { action: "missing-toggle" };

      return null;
    }

    function getMascotSubmitReaction(form) {
      if (!form?.id) return null;

      if (form.id === "appRegisterForm") {
        return { action: "app-register-submit", detail: { username: $("#appRegisterUser").value.trim() } };
      }
      if (form.id === "appLoginForm") {
        return { action: "app-login-submit", detail: { username: $("#appLoginUser").value.trim() } };
      }
      if (form.id === "transactionForm") {
        return {
          action: "transaction-submit",
          detail: {
            name: $("#txName").value.trim(),
            amount: Number($("#txAmount").value),
            type: $("#txType").value,
            payment: $("#txPayment").value
          }
        };
      }
      if (form.id === "inventoryForm") {
        return {
          action: "inventory-submit",
          detail: {
            item: $("#itemName").value.trim(),
            qty: Number($("#itemQty").value)
          }
        };
      }
      if (form.id === "chatLoginForm") {
        return { action: "chat-login-submit", detail: { username: $("#chatLoginUser").value.trim() } };
      }
      if (form.id === "chatRegisterForm") {
        return { action: "chat-register-submit", detail: { username: $("#chatRegisterUser").value.trim() } };
      }
      if (form.id === "chatForm") {
        return { action: "chat-submit", detail: { text: $("#chatInput").value.trim() } };
      }

      return null;
    }

    function getMascotFocusReaction(field) {
      if (!field?.id || field.disabled) return null;
      const usefulFields = new Set([
        "appLoginUser", "appLoginPass", "appRegisterUser", "appRegisterPass",
        "txName", "txAmount", "itemName", "itemQty",
        "chatLoginUser", "chatLoginPass", "chatRegisterUser", "chatRegisterPass",
        "chatInput"
      ]);
      if (!usefulFields.has(field.id)) return null;
      return { action: "field-focus", detail: { id: field.id } };
    }

    function setupMascotActionReactions() {
      if (window.__ledgerQuestMascotReactionsReady) return;
      window.__ledgerQuestMascotReactionsReady = true;

      let lastFocusKey = "";
      let lastFocusAt = 0;

      document.addEventListener("click", event => {
        const reaction = getMascotClickReaction(event.target);
        if (!reaction) return;
        setTimeout(() => window.mascotReact?.(reaction.action, reaction.detail || {}), 40);
      });

      document.addEventListener("submit", event => {
        const reaction = getMascotSubmitReaction(event.target);
        if (!reaction) return;
        setTimeout(() => window.mascotReact?.(reaction.action, reaction.detail || {}), 90);
      });

      document.addEventListener("change", event => {
        if (!["txType", "txPayment"].includes(event.target.id)) return;
        setTimeout(() => window.mascotReact?.("field-change", { id: event.target.id, value: event.target.value }), 40);
      });

      document.addEventListener("focusin", event => {
        const reaction = getMascotFocusReaction(event.target);
        if (!reaction) return;
        const now = Date.now();
        const key = event.target.id;
        if (key === lastFocusKey && now - lastFocusAt < 5000) return;
        lastFocusKey = key;
        lastFocusAt = now;
        setTimeout(() => window.mascotReact?.(reaction.action, reaction.detail || {}), 160);
      });
    }


    $$("[data-app-auth]").forEach(tab => tab.addEventListener("click", () => {
      $$("[data-app-auth]").forEach(btn => btn.classList.toggle("active", btn.dataset.appAuth === tab.dataset.appAuth));
      $("#appLoginForm").classList.toggle("active", tab.dataset.appAuth === "login");
      $("#appRegisterForm").classList.toggle("active", tab.dataset.appAuth === "register");
    }));

    $$("[data-chat-auth]").forEach(tab => tab.addEventListener("click", () => {
      $$("[data-chat-auth]").forEach(btn => btn.classList.toggle("active", btn.dataset.chatAuth === tab.dataset.chatAuth));
      $("#chatLoginForm").classList.toggle("active", tab.dataset.chatAuth === "login");
      $("#chatRegisterForm").classList.toggle("active", tab.dataset.chatAuth === "register");
    }));


    $("#appLoginForm").addEventListener("submit", async event => {
      event.preventDefault();
      const username = $("#appLoginUser").value.trim();
      const password = $("#appLoginPass").value;
      const submitButton = event.target.querySelector("button[type='submit']");

      try {
        if (submitButton) submitButton.disabled = true;

        let user = null;
        if (cloudSync) {
          try {
            user = await loginWithSupabase(username, password);
          } catch (error) {
            console.warn("Login Supabase:", error);
            if (!isSupabaseCredentialError(error)) reportSupabaseError(error);
            return showToast("Acceso denegado", friendlySupabaseLoginMessage(error));
          }
        }

        if (!user) {
          user = state.appUsers.find(u =>
            u.username.toLowerCase() === username.toLowerCase() &&
            u.password === password
          );

          if (!user) return showToast("Acceso denegado", "Usuario o contraseña principal incorrectos.");

          state.appSessionId = user.id;
          state.chatSessionId = user.id;
          saveAppSession();
          saveChatSession();
        }

        event.target.reset();
        renderAll();
        showToast("Sesión iniciada", `Entraste como ${user.username}.`);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });


    $("#appLogoutBtn").addEventListener("click", async () => {
      const user = currentChatUser();
      if (user) touchChatUser(user);

      state.appSessionId = null;
      state.chatSessionId = null;
      state.chatTypingPreview = false;
      saveAppSession();
      saveChatSession();

      try {
        await cloudSync?.signOut?.();
      } catch (error) {
        reportSupabaseError(error);
      }

      renderAll();
      showToast("Sesión cerrada", "Sesión cerrada.");
    });


    $("#transactionForm").addEventListener("submit", event => {
      event.preventDefault();
      const name = $("#txName").value.trim();
      const amount = Number($("#txAmount").value);
      const type = $("#txType").value;
      const payment = $("#txPayment").value;
      if (!name || amount <= 0 || !["NEQUI","EFECTIVO"].includes(payment)) return;
      const transaction = {
        id: uid(),
        date: dateKey(state.selectedDate),
        name,
        amount,
        type,
        payment,
        createdAt: new Date().toISOString(),
        createdBy: currentAppUser()?.id || null
      };
      state.transactions.push(transaction);
      saveTransactions();
      cloudSync?.upsertTransaction?.(transaction).catch(reportSupabaseError);
      event.target.reset();
      $("#txType").value = "income";
      $("#txPayment").value = "NEQUI";
      renderAll();
      showToast("Movimiento registrado", `${payment} guardado.`);
    });

    $("#inventoryForm").addEventListener("submit", event => {
      event.preventDefault();
      const name = $("#itemName").value.trim();
      const qty = Number($("#itemQty").value);
      if (!name || qty <= 0) return;
      const item = {
        id: uid(),
        name,
        qty,
        done: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: currentAppUser()?.id || null
      };
      state.missingItems.unshift(item);
      saveMissing();
      cloudSync?.upsertMissingItem?.(item).catch(reportSupabaseError);
      event.target.reset();
      renderAll();
      showToast("Faltante agregado", "Agregado.");
    });


    $("#chatLoginForm").addEventListener("submit", async event => {
      event.preventDefault();
      const username = $("#chatLoginUser").value.trim();
      const password = $("#chatLoginPass").value;
      const submitButton = event.target.querySelector("button[type='submit']");

      try {
        if (submitButton) submitButton.disabled = true;

        let user = null;
        if (cloudSync) {
          try {
            user = await loginWithSupabase(username, password);
          } catch (error) {
            console.warn("Login chat Supabase:", error);
            if (!isSupabaseCredentialError(error)) reportSupabaseError(error);
            return showToast("Acceso denegado", friendlySupabaseLoginMessage(error));
          }
        }

        if (!user) {
          user = state.chatUsers.find(u =>
            u.username.toLowerCase() === username.toLowerCase() &&
            u.password === password
          );

          if (!user) return showToast("Acceso denegado", "Usuario o contraseña de chat incorrectos.");
          state.chatSessionId = user.id;
          saveChatSession();
        }

        touchChatUser(user);
        addChatSystemMessage(`${user.username} entró al chat.`);
        event.target.reset();
        renderAll();
        showToast("Chat activo", `Entraste como ${user.username}.`);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });


    $("#chatLogoutBtn").addEventListener("click", () => {
      const user = currentChatUser();
      if (user) {
        touchChatUser(user);
        addChatSystemMessage(`${user.username} salió del chat.`);
      }
      state.chatSessionId = null;
      state.chatTypingPreview = false;
      saveChatSession();
      cloudSync?.stopPresence?.();
      renderAll();
      showToast("Chat cerrado", "Chat cerrado.");
    });


    $("#chatForm").addEventListener("submit", event => {
      event.preventDefault();
      const user = currentChatUser();
      const text = $("#chatInput").value.trim();
      if (!user || !text) return;

      const replyToId = getChatMessageById(state.chatReplyToId) ? state.chatReplyToId : null;
      addChatMessage({ user, text, replyToId });

      $("#chatInput").value = "";
      state.chatReplyToId = null;
      state.chatTypingPreview = false;
      setEmojiPickerOpen(false);
      markChatAsRead();
      renderChat();
    });

    $("#chatInput").addEventListener("input", () => {
      const user = currentChatUser();
      if (!user) return;
      state.chatTypingPreview = $("#chatInput").value.trim().length > 0;
      clearTimeout(window.chatTypingTimer);
      window.chatTypingTimer = setTimeout(() => {
        state.chatTypingPreview = false;
        renderChat();
      }, 1400);
      renderChat();
    });

    $("#emojiBtn").addEventListener("click", event => {
      event.stopPropagation();
      const input = $("#chatInput");
      if (input.disabled) return;
      setEmojiPickerOpen(!state.emojiPickerOpen);
      input.focus();
    });

    $("#emojiCloseBtn").addEventListener("click", event => {
      event.stopPropagation();
      setEmojiPickerOpen(false);
      $("#chatInput").focus();
    });

    $("#emojiGrid").addEventListener("click", event => {
      const button = event.target.closest("[data-emoji]");
      if (!button) return;
      insertEmojiAtCursor(button.dataset.emoji);
      setEmojiPickerOpen(false);
    });

    $("#emojiPicker").addEventListener("click", event => event.stopPropagation());

    document.addEventListener("click", () => {
      if (state.emojiPickerOpen) setEmojiPickerOpen(false);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && state.emojiPickerOpen) {
        setEmojiPickerOpen(false);
        $("#chatInput").focus();
      }
    });


    $("#chatMessages").addEventListener("click", event => {
      const replyButton = event.target.closest("[data-chat-reply]");
      if (replyButton) {
        const message = getChatMessageById(replyButton.dataset.chatReply);
        if (message && message.kind !== "system") {
          state.chatReplyToId = message.id;
          renderReplyComposer();
          $("#chatInput").focus();
        }
        return;
      }

      const reactionButton = event.target.closest("[data-chat-react]");
      if (reactionButton) {
        toggleChatReaction(reactionButton.dataset.chatReact, reactionButton.dataset.chatEmoji);
      }
    });

    $("#replyPreviewBar").addEventListener("click", event => {
      if (!event.target.closest("[data-cancel-reply]")) return;
      state.chatReplyToId = null;
      renderReplyComposer();
      $("#chatInput").focus();
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && isChatViewActive()) markChatAsRead();
      else updateChatUnreadUI();
    });

    $$(".quick-reply").forEach(button => button.addEventListener("click", () => {
      const input = $("#chatInput");
      if (input.disabled) return;
      input.value = button.dataset.quick;
      input.focus();
      state.chatTypingPreview = true;
      renderChat();
    }));

    $("#prevMonth").addEventListener("click", () => {
      state.currentDate = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth() - 1, 1);
      state.selectedDate = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth(), 1);
      renderAll();
    });

    $("#nextMonth").addEventListener("click", () => {
      state.currentDate = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth() + 1, 1);
      state.selectedDate = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth(), 1);
      renderAll();
    });

    $("#todayBtn").addEventListener("click", () => {
      const today = new Date();
      state.currentDate = new Date(today.getFullYear(), today.getMonth(), 1);
      state.selectedDate = today;
      renderAll();
      showToast("Fecha actual", "Volviste al día de hoy.");
    });

    $$(".filter").forEach(button => button.addEventListener("click", () => {
      $$(".filter").forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      state.filter = button.dataset.filter;
      renderAll();
    }));

    enforceFixedAccounts();
    renderEmojiPicker();
    mountSlimeCompanion();
    setupMascotActionReactions();
    renderAll();
    initSupabaseConnection();