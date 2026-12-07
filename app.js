"use strict";

$(function () {
  // jQuery: gently reveal the welcome message.
  $(".welcome").hide().fadeIn(850);

  // Bootstrap's collapse handles the mobile navbar; close it after a section is chosen.
  $("#mainNav .nav-link, #mainNav .nav-cta").on("click", function () {
    const navElement = document.querySelector("#mainNav");
    if (navElement.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navElement).hide();
    }
  });

  // jQuery slideToggle for the expanded About copy.
  $(".about-toggle").on("click", function () {
    const expanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!expanded));
    $("#aboutMore").stop(true, true).slideToggle(260);
    $(this).html(
      expanded
        ? "Read a little more <span>＋</span>"
        : "Show a little less <span>−</span>",
    );
  });

  // jQuery category filter with a small fade effect.
  $(".filter-btn")
    .on("click", function () {
      const category = $(this).data("filter");
      $(".filter-btn").removeClass("active").attr("aria-pressed", "false");
      $(this).addClass("active").attr("aria-pressed", "true");
      $(".project-item").each(function () {
        const matches =
          category === "all" || $(this).data("category") === category;
        $(this).stop(true, true);
        if (matches) $(this).fadeIn(220);
        else $(this).fadeOut(180);
      });
    })
    .attr("aria-pressed", "false");
  $('.filter-btn[data-filter="all"]').attr("aria-pressed", "true");

  // Fill and open the Bootstrap modal for project detail buttons.
  const projectRoutes = {
    "Spice & Savor": "project/Spice%20Savor%20Resturant%20Website/home.html",

    Wanderly: "project/Wanderly%20Travel%20Website/home.html",

    "The Cozy Cup": "project/The%20Cozy%20Cup/home.html",
  };
  $("[data-bs-target='#projectModal']").on("click", function () {
    const title = $(this).data("title");
    $("#projectModalTitle").text(title);
    $("#projectModalDescription").text($(this).data("description"));
    $("#modalProjectLink").attr("href", projectRoutes[title]);
  });

  // Blog read buttons reuse the Bootstrap modal.
  $(".blog-read").on("click", function () {
    $("#projectModalTitle").text($(this).data("title"));
    $("#projectModalDescription").text($(this).data("text"));
    $("#modalProjectLink").hide();
    $("#projectModal").one("hidden.bs.modal", function () {
      $("#modalProjectLink").show();
    });
    bootstrap.Modal.getOrCreateInstance(
      document.querySelector("#projectModal"),
    ).show();
  });

  // Reveal blog notes on scroll, with a button as an accessible fallback.
  let loadedExtraPosts = 0;
  const extraPosts = $(".extra-blog");
  function revealNextPost() {
    const next = extraPosts.eq(loadedExtraPosts);
    if (!next.length) {
      $("#loadMoreBlog").fadeOut(180);
      return;
    }
    next.hide().removeClass("extra-blog").slideDown(320);
    loadedExtraPosts += 1;
    if (loadedExtraPosts >= extraPosts.length) $("#loadMoreBlog").fadeOut(180);
  }
  $("#loadMoreBlog").on("click", revealNextPost);
  let scrollWait = false;
  $(window).on("scroll", function () {
    if (scrollWait || loadedExtraPosts >= extraPosts.length) return;
    scrollWait = true;
    window.setTimeout(function () {
      scrollWait = false;
      const nearPageEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 320;
      if (nearPageEnd) revealNextPost();
    }, 120);
  });

  // jQuery animates Bootstrap progress bars when the Skills section enters view.
  let skillsHaveAnimated = false;
  const skillsObserver = new IntersectionObserver(
    function (entries) {
      if (skillsHaveAnimated || !entries.some((entry) => entry.isIntersecting))
        return;
      skillsHaveAnimated = true;
      $(".skill-line .progress-bar").each(function () {
        $(this)
          .stop()
          .animate({ width: $(this).data("width") }, 1000);
      });
      skillsObserver.disconnect();
    },
    { threshold: 0.25 },
  );
  skillsObserver.observe(document.querySelector("#skills"));

  // Update the SVG radar shape as the visitor hovers or focuses a skill.
  const radarPoints = {
    "HTML & CSS": "180,48 276,142 242,252 118,254 72,140",
    JavaScript: "180,82 281,140 238,249 124,250 83,146",
    "Responsive design": "180,63 266,145 248,261 126,249 80,144",
    Communication: "180,58 272,139 238,250 105,262 65,136",
    "Project planning": "180,88 264,144 230,244 125,246 86,149",
  };
  $(".skill-line").on("mouseenter focusin", function () {
    $("#radarShape").attr("points", radarPoints[$(this).data("skill")]);
  });

  // jQuery validates all required fields and reports errors in Bootstrap's form styles.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[+()\d\s.-]{7,20}$/;
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const form = this;
    let valid = true;
    $(form).find(".form-control, .form-select").removeClass("is-invalid");

    $(form)
      .find("[required]")
      .each(function () {
        const value = $(this).val().trim();
        const emailInvalid =
          this.type === "email" && value && !emailPattern.test(value);
        if (!value || emailInvalid) {
          $(this).addClass("is-invalid");
          valid = false;
        }
      });

    const phone = $(form).find("[name='phone']").val().trim();
    if (phone && !phonePattern.test(phone)) {
      $(form).find("[name='phone']").addClass("is-invalid");
      valid = false;
    }

    const status = $("#formStatus");
    if (!valid) {
      status.hide().text("Please check the highlighted fields.").fadeIn(180);
      $(form).find(".is-invalid").first().trigger("focus");
      return;
    }

    status
      .hide()
      .text(
        "Thanks! The form is valid. Connect an email service to receive messages online.",
      )
      .fadeIn(220);
    form.reset();
    $(form).find(".is-invalid").removeClass("is-invalid");
  });

  $("#contactForm").on(
    "input change",
    ".form-control, .form-select",
    function () {
      const value = $(this).val().trim();
      const okay =
        this.type === "email" ? emailPattern.test(value) : value.length > 0;
      if (okay) $(this).removeClass("is-invalid");
    },
  );

  // Mark the navigation item for the section currently on screen.
  const observedSections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        $("#mainNav .nav-link").removeClass("active");
        $(`#mainNav .nav-link[href='#${entry.target.id}']`).addClass("active");
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  observedSections.forEach((section) => sectionObserver.observe(section));
});
