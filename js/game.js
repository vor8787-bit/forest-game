
      const storyEl = document.getElementById('story');
      const choicesEl = document.getElementById('choices');
      let currentRoom = 'start';

      function render() {
        const room = rooms[currentRoom];
        storyEl.textContent = room.text;
        choicesEl.innerHTML = '';
        room.choices.forEach(choice => {
          const btn = document.createElement('button');
          btn.textContent = choice.label;
          btn.onclick = () => {
            currentRoom = choice.next;
            render();
          };
          choicesEl.appendChild(btn);
        });
      }

      render();
