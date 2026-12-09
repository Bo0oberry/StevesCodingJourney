const lesson_overview = {

  textSearchButton: {
    createSkeletonHTML() {
      if (document.getElementById("lesson_overview_txtSearchBtn")) {
        return document.getElementById("lesson_overview_txtSearchBtn");
      }

      const target = document.getElementById('lesson_overview');
      if (!target) {
        return null;
      }

      const container = document.createElement("div");
      container.classList.add("txtSearch");


      const button = document.createElement("button");
      button.id = "lesson_overview_txtSearchBtn";
      button.innerHTML = "Submit";
      button.addEventListener("click", (event) => this.buttonEvent(event));


      const input = document.createElement("input");
      input.id = "lesson_overview_txtSearchInput";
      input.placeholder = "Text To Highlight";

      container.append(button, input);
      target.append(container);
    },

    buttonEvent() {
      const input = document.getElementById("lesson_overview_txtSearchInput");

      const query = input
        ? input.value.trim()
        : "";
      if (!query) return;

      const walker = document.createTreeWalker(
        document.getElementById("lesson_overview"),
        NodeFilter.SHOW_TEXT,
        {
          acceptNode(node) {
            const parentElement = node.parentElement.tagName;
            if (parentElement === "P" || parentElement !== "DIV") {
              return NodeFilter.FILTER_ACCEPT;
            } else {
              return NodeFilter.FILTER_SKIP;
            }
          }
        }
      );

      const nodeArray = []; 
      let currentNode;
      while (currentNode = walker.nextNode()) {
        nodeArray.push(currentNode);
      }

      for (const textNode of nodeArray) {
        const fragment = document.createDocumentFragment();

        const stringPieces = textNode.nodeValue.split(new RegExp(`\\b(${query})\\b`, "gi"))
        for (const piece of stringPieces) {
          if (piece.toLowerCase() === query.toLowerCase()) {
            const wrapper = document.createElement("mark");
            wrapper.textContent = piece;
            fragment.append(wrapper)
          } else if (piece) {
            fragment.append(document.createTextNode(piece));
          }
        }

        textNode.replaceWith(fragment);
      }
    },

    load() {
      this.createSkeletonHTML();
    }
  },

  load() {
    this.textSearchButton.load()
  }
};

lesson_overview.load();