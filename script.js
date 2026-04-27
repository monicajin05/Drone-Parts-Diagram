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
  },
  capacitor: {
    title: "Capacitor",
    img: "capacitor.png",
    text: "The capacitor smooths out voltage spikes and electrical noise from the motors and ESCs, helping protect components and ensuring a clean video signal."
  },

  propeller: {
    title: "Propeller",
    img: "propeller.png",
    text: "The propeller spins to generate thrust, allowing the drone to lift off, move, and maneuver in the air."
  },

  xt60: {
    title: "XT60 Connector",
    img: "xt60.png",
    text: "The XT60 connector connects the battery to the drone, delivering power from the LiPo battery to all electronic components."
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