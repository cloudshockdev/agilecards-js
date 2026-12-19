
   // ADD this — fetch cards.json then kick off the app
  let cards = [];
  let currentIndex = 0;
  const stack = document.getElementById('cardStack');

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

  fetch('agile_flashcards.json')
    .then(res => res.json())
    .then(data => {
      cards = shuffleArray(data).slice(0, 10);
      renderCover();  // was previously just: renderCard(currentIndex);
    })
    .catch(err => {
      stack.innerHTML = `<p style="color:#e94560;text-align:center">Failed to load cards.<br/>${err.message}</p>`;
    });

    function buildCardScene(data, index) {
      const isLast = index === cards.length - 1;
      const scene = document.createElement('div');
      scene.className = 'card-scene';
      scene.innerHTML = `
        <div class="card" id="card-${index}">
          <div class="card-face card-front">
           <div class="card-text">
            <span class="card-label">Card ${index + 1} of ${cards.length}</span>
            <h2>${data.frontTitle}</h2>
            <p>${data.frontHint}</p>
            <span class="tap-hint">Tap to reveal</span>
            </div>
          </div>
          <div class="card-face card-back">
           <div class="card-text">
            <span class="card-label">${isLast ? 'Last card' : `Card ${index + 1} of ${cards.length}`}</span>
            <h2>${data.backTitle}</h2>
            <p>${data.backDefinition}</p>
            <p><a href="${data.backUrl}" target="_blank">Read More</a></p>
            <span class="tap-hint">${isLast ? 'Tap to finish' : 'Tap to continue'}</span>
            </div>
          </div>
        </div>
      `;
      return scene;
    }

    function renderEndScreen() {
      // Keep progress bar, clear everything else
      stack.innerHTML = `
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill" style="width:100%"></div>
        </div>
        <div class="end-screen">
          <div class="trophy">🏆</div>
          <h2>Well Done!</h2>
          <!--<p>You've reviewed all ${cards.length} cards.<br/>Great work — keep it up!</p>-->
          <button class="restart-btn" id="restartBtn">Start Over</button>
        </div>`;

      document.getElementById('restartBtn').addEventListener('click', () => {
        currentIndex = 0;
        stack.innerHTML = `
          <div class="progress-bar-wrap">
            <div class="progress-bar-fill" id="progressFill" style="width:0%"></div>
          </div>`;
        renderCard(currentIndex, true);
      });
    }

    function renderCard(index, animate = false) {
      const oldScene = stack.querySelector('.card-scene');
      if (oldScene) oldScene.remove();

      if (index >= cards.length) {
        renderEndScreen();
        return;
      }

      const fill = stack.querySelector('.progress-bar-fill');
      if (fill) fill.style.width = (index / cards.length * 100) + '%';

      const scene = buildCardScene(cards[index], index);
      if (animate) scene.classList.add('enter');
      stack.appendChild(scene);
      attachCardListeners(scene);
    }

    function renderCover() {
  stack.innerHTML = '';

  const scene = document.createElement('div');
  scene.className = 'card-scene enter';

  scene.innerHTML = `
    <div class="cover-card">
      <div class="card-text">
        <p class="card-label">Developer Flashcards</p>
        <h2>Essential<br/> Agile<br/> Terms</h2>
        <p class="cover-meta">Tap front for answer<br>Tap the back to move on</p>
      </div>
      <p class="tap-hint">Tap to begin</p>
    </div>
  `;

  scene.addEventListener('click', () => {
    scene.classList.remove('enter');
    scene.classList.add('exit');
    scene.addEventListener('animationend', () => {
      renderCard(currentIndex);
    }, { once: true });
  });

  stack.appendChild(scene);
}
    function attachCardListeners(scene) {
      const card      = scene.querySelector('.card');
      const frontFace = scene.querySelector('.card-front');
      const backFace  = scene.querySelector('.card-back');

      // Tapping the FRONT flips to the back
      frontFace.addEventListener('click', () => {
        if (!card.classList.contains('is-flipped')) {
          card.classList.add('is-flipped');
        }
      });

      // Tapping the BACK advances to the next card
      backFace.addEventListener('click', () => {
        if (card.classList.contains('is-flipped')) {
          scene.classList.add('exit');
          scene.addEventListener('animationend', () => {
            currentIndex++;
            renderCard(currentIndex, true);
          }, { once: true });
        }
      });

      // ADD after backFace.addEventListener('click', ...) block
        const readMoreLink = scene.querySelector('.card-back a');
        if (readMoreLink) {
        readMoreLink.addEventListener('click', (e) => e.stopPropagation());
        }
    }