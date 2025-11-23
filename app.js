
    var form = document.getElementById("postForm");
    var postsContainer = document.getElementById("postsContainer");
    var searchInput = document.getElementById("searchInput");
    var sortSelect = document.getElementById("sortSelect");
    var textBox = document.getElementById("postText");

    var emojiButtons = document.getElementsByClassName("emoji-btn");
    for (var i = 0; i < emojiButtons.length; i++) {
      emojiButtons[i].addEventListener("click", function() {
        textBox.value += this.innerHTML;
        textBox.focus();
      });
    }

    form.addEventListener("submit", function(event) {
      event.preventDefault();
      var text = textBox.value.trim();
      var img = document.getElementById("postImage").value.trim();
      if (!text && !img) return;

      var post = document.createElement("div");
      post.className = "bg-gray-50 p-4 rounded-lg shadow hover:shadow-md transition";
      post.setAttribute("data-text", text.toLowerCase());
      var now = new Date();
      post.setAttribute("data-time", now.getTime());

      var html = `<p class="text-gray-800 mb-2">${text}</p>`;
      if (img) html += `<img src="${img}" class="rounded-lg max-h-64 mt-2 mb-2">`;
      html += `<p class="text-xs text-gray-500 mb-2">${now.toLocaleDateString()} ${now.toLocaleTimeString()}</p>`;
      html += `<div class="flex items-center gap-4 mt-2">
                 <button class="like-btn text-2xl text-gray-600">♡</button>
                 <span class="like-count text-lg">0</span>
                 <button class="delete-btn text-red-500 ml-auto">Delete</button>
               </div>`;

      post.innerHTML = html;

      postsContainer.insertBefore(post, postsContainer.firstChild);

      var likeBtn = post.getElementsByClassName("like-btn")[0];
      var likeCount = post.getElementsByClassName("like-count")[0];
      likeBtn.addEventListener("click", function() {
        if (likeBtn.innerHTML === "♡") {
          likeBtn.innerHTML = "❤️";
          likeCount.innerHTML = Number(likeCount.innerHTML) + 1;
        } else {
          likeBtn.innerHTML = "♡";
          likeCount.innerHTML = Number(likeCount.innerHTML) - 1;
        }
        likeBtn.classList.add("bounce");
        setTimeout(()=>likeBtn.classList.remove("bounce"),300);
      });

        post.getElementsByClassName("delete-btn")[0].addEventListener("click", function() {
        postsContainer.removeChild(post);
      });

      textBox.value = "";
      document.getElementById("postImage").value = "";
    });

    
    searchInput.addEventListener("input", function() {
      var query = searchInput.value.toLowerCase();
      var posts = postsContainer.children;
      for (var i=0;i<posts.length;i++){
        posts[i].style.display = posts[i].getAttribute("data-text").includes(query) ? "block" : "none";
      }
    });

    
    sortSelect.addEventListener("change", function() {
      var posts = Array.from(postsContainer.children);
      posts.sort(function(a,b){
        var tA=Number(a.getAttribute("data-time"));
        var tB=Number(b.getAttribute("data-time"));
        return sortSelect.value==="latest" ? tB-tA : tA-tB;
      });
      posts.forEach(p=>postsContainer.appendChild(p));
    });