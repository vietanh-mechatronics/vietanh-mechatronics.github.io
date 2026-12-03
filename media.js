// Put your files in media/ and configure them below. Paths are relative to index.html.
// Empty arrays keep the prepared slots visible.
// Image example: { type: "image", src: "media/so101.jpg", alt: "SO101 experimental setup", caption: "Real-world setup." }
// Video example: { type: "video", src: "media/rollout.mp4", poster: "media/rollout.jpg", caption: "ACT rollout." }
// YouTube example: { type: "youtube", src: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID", caption: "Robot demo." }
window.PORTFOLIO_MEDIA = {
  portrait: { src: "media/portrait.jpg", alt: "Portrait of Viet Anh Nguyen" },
  ecotel: [
    { type: "video", src: "media/ecotel-parking.mp4", poster: "media/ecotel-parking.jpg", caption: "Computer vision at Ecotel · vehicle detection and counting for a parking lot, with available spaces tracked." }
  ],
  simreal: [
    { type: "video", src: "media/icra-rollout-top.mp4", poster: "media/icra-rollout-top.jpg", caption: "Rollout result · SO101 pick-and-place, successful episode (pick 3/3, place 3/3). Top camera." },
    { type: "video", src: "media/icra-rollout-front.mp4", poster: "media/icra-rollout-front.jpg", caption: "Same rollout · front camera." }
  ],
  recovery: [
    { type: "video", src: "media/recovery-stack-top.mp4", poster: "media/recovery-stack-top.jpg", caption: "Rollout for the failure-aware correction study · stacking the blue, white and green blocks. Top camera." },
    { type: "video", src: "media/recovery-stack-left.mp4", poster: "media/recovery-stack-left.jpg", caption: "Same rollout · left camera." }
  ],
  magicwave: [],
  groot: [
    { type: "video", src: "media/groot-sim-point-4.mp4", poster: "media/groot-sim-point-4.jpg", caption: "NVIDIA Isaac Sim · GR00T N1.7 on the Unitree R1 pointing to number 4 (head-camera view)." },
    { type: "video", src: "media/groot-real-point.mp4", poster: "media/groot-real-point.jpg", caption: "Physical Unitree R1 · left hand pointing to the card showing number 3 (head-camera view)." }
  ],
  humanoid: [
    { type: "video", src: "media/unitree-r1-m08.mp4", poster: "media/unitree-r1-m08.jpg", caption: "Demo 1 · Scene description: the robot is asked what it sees in its environment." },
    { type: "video", src: "media/unitree-r1-m09.mp4", poster: "media/unitree-r1-m09.jpg", caption: "Demo 2 · Voice interaction: talking with the robot and getting spoken and gesture responses." },
    { type: "video", src: "media/unitree-r1-m10.mp4", poster: "media/unitree-r1-m10.jpg", caption: "Demo 3 · Find and point: the robot is asked to locate an object and point at it." },
    { type: "video", src: "media/unitree-r1-m11.mp4", poster: "media/unitree-r1-m11.jpg", caption: "Demo 4 · Find and walk: the robot locates the requested object and walks to it, even after the object is moved." }
  ],
  award2025: [
    { type: "image", src: "media/award-2025-certificate.jpg", alt: "Certificate of Third Prize, University Student Scientific Research Award 2024–2025, Hanoi University of Science and Technology", caption: "Certificate · 2024–2025." }
  ],
  award2026: [
    { type: "image", src: "media/award-2026-cover.jpg", alt: "Third Prize folder, Student Scientific Research Conference 2025–2026, Mechatronics Engineering, Hanoi University of Science and Technology", caption: "Award folder · 2025–2026, Mechatronics Engineering." },
    { type: "image", src: "media/award-2026-certificate.jpg", alt: "Certificate of Third Prize, University Student Scientific Research Award 2025–2026, Hanoi University of Science and Technology", caption: "Certificate · 2025–2026." }
  ],
  publication: []
};
