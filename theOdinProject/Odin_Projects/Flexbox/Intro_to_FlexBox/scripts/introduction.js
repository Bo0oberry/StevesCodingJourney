const introduction = {
  italisized: ["revolutionary", "around"],

  wrapWords() {
    if (!this.italisized || this.italisized.length < 1) return;

    // 1) Escape each word individually, THEN join with a single pipe "|"
    const escapedWords = this.italisized.map(word =>
      word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    const regEx = new RegExp(`(${escapedWords.join('|')})`, 'gi');

    // 2) Collect Only Text Nodes
    const walker = document.createTreeWalker(
      document.querySelector('#introduction'),
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parentTag = node.parentElement?.tagName;
          if (parentTag === 'P' || parentTag === 'DIV') {
            return NodeFilter.FILTER_ACCEPT;
          }
          return NodeFilter.FILTER_REJECT;
        }
      }
    );

    const textNodes = [];
    let currentNode;
    while ((currentNode = walker.nextNode())) {
      textNodes.push(currentNode);
    }

    // Create a lowercase lookup set for fast, accurate matching
    const wordSet = new Set(this.italisized.map(w => w.toLowerCase()));

    // 3) Split, Wrap, and Replace
    for (const textNode of textNodes) {
      const parts = textNode.nodeValue.split(regEx);

      // If length > 1, at least one keyword matched
      if (parts.length > 1) {
        const fragment = document.createDocumentFragment();

        parts.forEach(part => {
          if (wordSet.has(part.toLowerCase())) {
            const mark = document.createElement('mark');
            mark.classList.add("marked")
            mark.textContent = part;
            fragment.appendChild(mark);
          } else if (part) {
            fragment.appendChild(document.createTextNode(part));
          }
        });

        textNode.parentNode.replaceChild(fragment, textNode);
      }
    }
  },

  addButton() {
    const insertTarget = document.querySelector("#introduction");
    const button = document.createElement("button");
    button.classList.add("txtBtn");
    button.textContent = "Highlight";

    button.addEventListener("click", () => {
      const selected = button.classList.toggle('selected');
      button.textContent = selected === true ? "Clear" : "Highlight";

      const size = button.getBoundingClientRect();
      const largestSide = Math.max(size.height, size.width);

      this.addParticle(button, largestSide, selected ? "disperse" : "gather");
    });

    insertTarget.prepend(button);
  },

  addParticle(btn, btnSize, animation) {
    const NUM_OF_PARTICLES = Math.floor(Math.random() * 20) + 25;
    const WOBBLE = btnSize * 0.15;
    const JITTER = 20;
    const ANGLE = 360 / NUM_OF_PARTICLES;

    const particles = [];


    for (let i = 0; i < NUM_OF_PARTICLES; i++) {
      const particle = document.createElement("span");
      particle.classList.add("particle");

      const distance = this.randomMinMax(btnSize + WOBBLE, btnSize - WOBBLE) + "px";
      const particleAngle = this.randomMinMax(((ANGLE * i) + JITTER), ((ANGLE * i) - JITTER));

      particle.style.setProperty("--distance", distance);
      particle.style.setProperty("--angle", particleAngle);

      switch (animation) {
        case "disperse":
          particle.style.animation = `intro_disperse 600ms linear forwards, intro_fade 300ms 500ms forwards`;
          particle.style.backgroundColor = "gold"
          break;
        case "gather":
          particle.style.animation = `intro_gather 300ms linear forwards, intro_fade 100ms 200ms forwards`;
          particle.style.backgroundColor = "teal"
          break;
        default:
          particle.style.animation = `intro_disperse 2s linear forwards, intro_fade 300ms 500ms forwards`;
          break;
      }

      btn.append(particle);
      particles.push(particle);

    }

    this.deleteParticle(particles)
  },

  deleteParticle(particlesList) {
    const timeAsString = window
      .getComputedStyle(particlesList[0])
      .getPropertyValue("--total-time")
      .trim();
    let time = parseFloat(timeAsString);
    if (Number.isNaN(time)) {
      time = 1000;
    }
    else if (timeAsString.endsWith('s') && !timeAsString.endsWith("ms")) {
      time *= 1000;
    }

    window.setTimeout(() => {
      for (const particle of particlesList) {
        particle.remove();
      }
    }, time + 100);
  },

  randomMinMax(a, b) {
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    return (Math.floor(Math.random() * (max - min)) + min);
  },

  initialize() {
    if (!document.querySelector('#introduction')) return;
    this.wrapWords();
    this.addButton();
  }

};

introduction.initialize();