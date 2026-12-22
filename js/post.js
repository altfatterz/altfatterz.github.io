// Table of contents and copy buttons for post pages
(function () {
  var article = document.getElementById('post-content');
  if (!article) return;

  // Table of contents from h2/h3 (or h3/h4 when a post has no h2)
  var toc = document.getElementById('toc');
  var top = article.querySelector('h2') ? 'H2' : 'H3';
  var sub = top === 'H2' ? 'H3' : 'H4';
  var headings = article.querySelectorAll(top + ',' + sub);
  if (toc && headings.length >= 2) {
    headings.forEach(function (h) {
      if (h.closest('.post-nav')) return;
      if (!h.id) h.id = h.textContent.trim().toLowerCase().replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if (h.tagName === sub) a.className = 'sub';
      toc.appendChild(a);
    });
    toc.hidden = false;
  }

  // Code block header with language label and copy button
  article.querySelectorAll('div.highlighter-rouge').forEach(function (block) {
    var pre = block.querySelector('pre');
    if (!pre) return;
    var match = block.className.match(/language-(\S+)/);
    var lang = match && match[1] !== 'plaintext' ? match[1] : 'code';
    var head = document.createElement('div');
    head.className = 'code-head';
    var label = document.createElement('span');
    label.textContent = lang;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'copy';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.innerText).then(function () {
        btn.textContent = 'copied';
        setTimeout(function () { btn.textContent = 'copy'; }, 1500);
      });
    });
    head.appendChild(label);
    head.appendChild(btn);
    block.insertBefore(head, block.firstChild);
  });
})();
