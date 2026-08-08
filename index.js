document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.sidebar-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      document.body.classList.toggle('submenus-visible');
    });
  }

  document.querySelectorAll('.sidebar-group').forEach(function (group) {
    var expandButton = group.querySelector('.submenu-toggle');
    if (!expandButton) return;

    expandButton.addEventListener('click', function (event) {
      event.preventDefault();
      group.classList.toggle('open');
      var expanded = group.classList.contains('open');
      expandButton.setAttribute('aria-expanded', expanded.toString());
    });
  });

  var assistantBubble = document.querySelector('.assistant-bubble');
  var assistantPanel = document.querySelector('.assistant-panel');
  var assistantClose = document.querySelector('.assistant-panel-close');

  if (assistantBubble && assistantPanel) {
    assistantBubble.addEventListener('click', function () {
      assistantPanel.classList.toggle('open');
    });
  }

  if (assistantClose && assistantPanel) {
    assistantClose.addEventListener('click', function () {
      assistantPanel.classList.remove('open');
    });
  }

  document.addEventListener('click', function (event) {
    if (!assistantPanel || !assistantPanel.classList.contains('open')) return;
    var insidePanel = event.target.closest('.assistant-panel');
    var insideBubble = event.target.closest('.assistant-bubble');
    if (!insidePanel && !insideBubble) {
      assistantPanel.classList.remove('open');
    }
  });

  var smoothScrollLinks = document.querySelectorAll('.section-nav a[href^="#"], .sidebar-submenu a[href^="#"]');
  smoothScrollLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var targetId = this.getAttribute('href');
      var targetSection = document.querySelector(targetId);
      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', targetId);
      }
    });
  });

  document.querySelectorAll('.page-top-bubble').forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
});
