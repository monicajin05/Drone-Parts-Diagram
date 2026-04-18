const data = {
  frame: {
    title: "Frame",
    img: "frame.png",
    text: "The frame is the sturdy structure (usually carbon fibre) that holds all of the drone's components together."
  },
  fc: {
    title: "Flight Controller and ESC",
    img: "FCESC.png",
    text: "The flight controller allows calibration of the drone and connects with all parts of the drone to designate tasks. The ESC controls the motion of the motors."
  },
  motors: {
    title: "Motors",
    img: "motors.png",
    text: "These create lift by spinning at high speeds."
  },
  fpv: {
    title: "First-Person View (FPV)",
    img: "fpv.png",
    text: "Allows the pilot to see what the drone sees."
  },
  rx: {
    title: "Radio Receiver",
    img: "rx.png",
    text: "The receiver receives signals from the transmitter and sends them to the flight controller."
  }
};

function openModal(part) {
  document.getElementById("modal-title").innerText = data[part].title;
  document.getElementById("modal-img").src = data[part].img;
  document.getElementById("modal-text").innerText = data[part].text;
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}