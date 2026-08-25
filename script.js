/* =========================================
   FUBY × AI
   Interactive experience
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ================= NAVBAR ================= */

  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 50
    );
  });


  /* ================= CURSOR ================= */

  const cursor = document.querySelector(".cursor");

  if (cursor && window.innerWidth > 700) {

    document.addEventListener("mousemove", (event) => {

      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;

    });

    document.querySelectorAll("button, a").forEach(element => {

      element.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
      });

    });

  }


  /* ================= ENTER EXPERIENCE ================= */

  const enterButton =
    document.getElementById("enterExperience");

  if (enterButton) {

    enterButton.addEventListener("click", () => {

      document.querySelector(".intro").scrollIntoView({
        behavior: "smooth"
      });

    });

  }


  /* ================= BRAND GENERATOR ================= */

  const generateButton =
    document.getElementById("generateBrand");

  const brandResult =
    document.getElementById("brandResult");

  if (generateButton && brandResult) {

    generateButton.addEventListener("click", () => {

      brandResult.innerHTML = `
        <div class="result-loader active">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <p class="result-placeholder">
          AI IS THINKING...
        </p>
      `;

      generateButton.disabled = true;

      setTimeout(() => {

        brandResult.innerHTML = `
          <div class="generated-brand">

            <small>GENERATED BRAND CONCEPT</small>

            <h3>APEX<br>ONE</h3>

            <p>
              A premium performance brand built around
              the idea that every athlete has another
              level waiting to be unlocked.
            </p>

            <div class="brand-colors">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

          </div>
        `;

        generateButton.disabled = false;

      }, 1800);

    });

  }


  /* ================= THINK WITH AI ================= */

  const thinkButton =
    document.getElementById("thinkButton");

  const thinkingOutput =
    document.getElementById("thinkingOutput");

  if (thinkButton && thinkingOutput) {

    thinkButton.addEventListener("click", () => {

      thinkButton.textContent = "THINKING...";

      thinkingOutput.style.opacity = ".3";

      setTimeout(() => {

        thinkingOutput.innerHTML = `

          <div class="output-step">
            <span>01</span>
            <strong>IDEA</strong>
            <small>Find the opportunity</small>
          </div>

          <div class="output-arrow">→</div>

          <div class="output-step">
            <span>02</span>
            <strong>PLAN</strong>
            <small>Define the next moves</small>
          </div>

          <div class="output-arrow">→</div>

          <div class="output-step">
            <span>03</span>
            <strong>BUILD</strong>
            <small>Create the first version</small>
          </div>

          <div class="output-arrow">→</div>

          <div class="output-step">
            <span>04</span>
            <strong>LAUNCH</strong>
            <small>Put it into the world</small>
          </div>

        `;

        thinkingOutput.style.opacity = "1";
        thinkButton.textContent = "LET'S THINK →";

      }, 1200);

    });

  }


  /* ================= IDEA GENERATOR ================= */

  const ideaCards =
    document.querySelectorAll(".idea-card");

  const ideaResponse =
    document.getElementById("ideaResponse");

  const responseTitle =
    document.getElementById("responseTitle");

  const responseText =
    document.getElementById("responseText");

  const responseClose =
    document.getElementById("responseClose");


  const ideas = {

    WEBSITE: {
      title: "A WEBSITE.",
      text:
        "Tell AI what you want to build and it can help shape the concept, structure the pages, write the content, design the interface and generate the code."
    },

    APP: {
      title: "AN APP.",
      text:
        "Start with a problem. AI can help turn it into features, user flows, interface concepts, prototypes and eventually working code."
    },

    BRAND: {
      title: "A BRAND.",
      text:
        "Name it. Position it. Give it a personality. AI can explore logos, colors, typography, messaging, campaigns and an entire visual identity."
    },

    BUSINESS: {
      title: "A BUSINESS.",
      text:
        "Start with one sentence. AI can help research the opportunity, define the customer, develop the offer, create a business model and plan the launch."
    },

    GAME: {
      title: "A GAME.",
      text:
        "Characters. Worlds. Rules. Stories. Levels. Interfaces. AI can help you go from a rough game idea to a playable concept."
    },

    ANYTHING: {
      title: "ALMOST ANYTHING.",
      text:
        "That's the interesting part. The limitation isn't only what AI can do. It's how clearly you can imagine what you want to create."
    }

  };


  ideaCards.forEach(card => {

    card.addEventListener("click", () => {

      const idea =
        card.dataset.idea;

      const data =
        ideas[idea];

      responseTitle.textContent =
        data.title;

      responseText.textContent =
        data.text;

      ideaResponse.classList.add("open");

    });

  });


  if (responseClose) {

    responseClose.addEventListener("click", () => {
      ideaResponse.classList.remove("open");
    });

  }


  if (ideaResponse) {

    ideaResponse.addEventListener("click", (event) => {

      if (event.target === ideaResponse) {
        ideaResponse.classList.remove("open");
      }

    });

  }


  /* ================= ESCAPE ================= */

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      if (ideaResponse) {
        ideaResponse.classList.remove("open");
      }

    }

  });


  /* ================= FINAL BUTTON ================= */

  const finalButton =
    document.getElementById("finalButton");

  if (finalButton) {

    finalButton.addEventListener("click", () => {

      document.querySelector(".build-next")
        .scrollIntoView({
          behavior: "smooth"
        });

    });

  }

});
