
/* ==========================================
   EDUNEST - MAIN JAVASCRIPT
   Platform & Server Configuration
========================================== */

// ==========================================
// 1. PLATFORM CONFIGURATION
// ==========================================

// Replace the example URLs with your own
// authorized platform URLs.

const platforms = {

  pw: {
    name: "Physics Wallah",
    logo: "PW",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  unacademy: {
    name: "Unacademy",
    logo: "UA",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  vedantu: {
    name: "Vedantu",
    logo: "V",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  khan: {
    name: "Khan Academy",
    logo: "KA",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  doubtnut: {
    name: "Doubtnut",
    logo: "D",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  adda: {
    name: "Adda247",
    logo: "A",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  ncert: {
    name: "NCERT",
    logo: "N",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  },

  more: {
    name: "More Platforms",
    logo: "+",
    servers: [
      { name: "Server 1", url: "" },
      { name: "Server 2", url: "" },
      { name: "Server 3", url: "" },
      { name: "Server 4", url: "" },
      { name: "Server 5", url: "" }
    ]
  }

};


// ==========================================
// 2. DOM ELEMENTS
// ==========================================

const modal = document.getElementById("serverModal");
const modalTitle = document.getElementById("modalTitle");
const modalLogo = document.getElementById("modalLogo");
const serverList = document.getElementById("serverList");
const closeModal = document.getElementById("closeModal");

let previousFocusedElement = null;


// ==========================================
// 3. OPEN SERVER SELECTION
// ==========================================

function openPlatform(platformId, trigger) {

  const platform = platforms[platformId];

  if (!platform) {
    console.error("Platform not found:", platformId);
    return;
  }

  previousFocusedElement = trigger || document.activeElement;

  modalTitle.textContent = platform.name;
  modalLogo.textContent = platform.logo;

  serverList.innerHTML = "";

  platform.servers.forEach((server, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "server-option";

    const serverName = document.createElement("span");
    serverName.textContent = server.name;

    const arrow = document.createElement("span");
    arrow.textContent = "↗";

    button.append(serverName, arrow);

    button.addEventListener("click", () => {
      openServer(platformId, index);
    });

    serverList.appendChild(button);

  });

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeModal.focus();

}


// ==========================================
// 4. OPEN SELECTED SERVER
// ==========================================

function openServer(platformId, serverIndex) {

  const platform = platforms[platformId];

  if (!platform) return;

  const server = platform.servers[serverIndex];

  if (!server || !server.url) {

    alert(
      "This server is not configured yet. Please try again later."
    );

    return;
  }

  let destination;

  try {
    destination = new URL(server.url);

    if (!["http:", "https:"].includes(destination.protocol)) {
      throw new Error("Unsupported URL protocol");
    }

  } catch (error) {

    console.error("Invalid server URL:", error);

    alert("This server has an invalid URL configuration.");

    return;
  }

  // On the website, open the destination in a new tab.
  // In the Android APK, the native WebView layer can
  // handle this navigation inside the same app window.

  const newWindow = window.open(
    destination.href,
    "_blank",
    "noopener,noreferrer"
  );

  if (!newWindow) {
    // Fallback if the browser blocks the new tab.
    window.location.assign(destination.href);
  }

}


// ==========================================
// 5. CLOSE MODAL
// ==========================================

function hideModal() {

  modal.classList.remove("active");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  if (previousFocusedElement) {
    previousFocusedElement.focus();
  }

}


// ==========================================
// 6. PLATFORM CARD EVENTS
// ==========================================

document.querySelectorAll(".platform-card").forEach(card => {

  card.addEventListener("click", () => {

    const platformId = card.dataset.platform;

    openPlatform(platformId, card);

  });

});


// ==========================================
// 7. MODAL EVENTS
// ==========================================

closeModal.addEventListener("click", hideModal);


modal.addEventListener("click", event => {

  if (event.target === modal) {
    hideModal();
  }

});


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    modal.classList.contains("active")
  ) {
    hideModal();
  }

});


// ==========================================
// 8. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observerInstance.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


// ==========================================
// 9. CURRENT YEAR
// ==========================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ==========================================
// 10. INITIALIZATION
// ==========================================

console.log("EduNest initialized successfully.");
                      
