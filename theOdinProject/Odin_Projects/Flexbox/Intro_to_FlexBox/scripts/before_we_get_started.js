const before_we_get_started = {
  specialWords: {
    em: ["hello"],
    strong: ['world'],
    mark: ["ballon"]
  },
  
  encapsulateSpecialWords() {
    const textWalker = document.createTreeWalker(
      document.getElementById('before_we_get_started'),
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parentElement = node.parentElement?.tagname;
          
          if (parentElement === 'P' || parentElement === 'DIV') {
            return NodeFilter.FILTER_ACCEPT;
          }
          
          return NodeFilter.FILTER_REJECT;
        }
      }
    );
    
    const textNodeArray = [];
    let currentNode;
    while (currentNode = textWalker.nextNode()) {
      textNodeArray.push(currentNode);
    }
    
    //regexp
    
    const emRegExpPattern = this.specialWords.em.legth > 0 ?
      this.createRegExpPattern(this.specialWords.em) :
      null;
    
    
    for (const textNode of textNode) {
      const fragment = document.createDocumentFragment();
      
    };
  },
  
  createRegExpPattern(wordList) {
    const wordsSortedEscaped = [...wordList]
      .sort((a, b) => a.length - b.length)
      .map(word => RegExp.escape(word));
    return new RegExp(`\\b(${wordsSortedEscaped.join('|')})\\b`, 'gi');
    
  },
  
  load() {
    encapsulateSpecialWords()
  }
}

before_we_get_started.load()