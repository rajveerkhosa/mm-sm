/* =============================================
   TANDOORI NIGHTS — Main JS
   ============================================= */

$(document).ready(function () {

  /* ── Dynamic footer year ── */
  $('.footer-copy').html(function (_, html) {
    return html.replace(/\b\d{4}\b/, new Date().getFullYear());
  });

  /* ── Magnific Popup lightbox (gallery page) ── */
  if ($('.image-popup-vertical-fit').length && $.fn.magnificPopup) {
    $('.image-popup-vertical-fit').magnificPopup({
      type: 'image',
      closeOnContentClick: true,
      mainClass: 'mfp-img-mobile',
      gallery: { enabled: true, navigateByImgClick: true, preload: [0, 1] },
      image: { tError: '<a href="%url%">The image</a> could not be loaded.' }
    });
  }

  /* ── Menu sticky tab nav ── */
  var tabs = $('.menu-tab');
  var categories = $('.menu-category');

  function stickyOffset() {
    var navH = $('.navbar').outerHeight() || 68;
    var tabH = $('.menu-tabs-outer').outerHeight() || 46;
    return navH + tabH + 12;
  }

  function updateActiveTab() {
    var activeId = '';
    var offset = stickyOffset();
    categories.each(function () {
      if ($(window).scrollTop() + offset >= $(this).offset().top) {
        activeId = $(this).attr('id');
      }
    });
    tabs.each(function () {
      var isActive = $(this).data('target') === activeId;
      $(this).toggleClass('active', isActive);
      if (isActive && $(window).width() <= 767) {
        var wrap = $('.menu-tabs-wrap')[0];
        var tabEl = this;
        if (wrap && tabEl) {
          wrap.scrollLeft = tabEl.offsetLeft - (wrap.offsetWidth / 2) + (tabEl.offsetWidth / 2);
        }
      }
    });
  }

  if (tabs.length) {
    tabs.on('click', function () {
      var target = $('#' + $(this).data('target'));
      if (target.length) {
        $('html, body').animate({ scrollTop: target.offset().top - stickyOffset() }, 400);
      }
    });
    $(window).on('scroll', updateActiveTab);
    updateActiveTab();
  }

  /* ── Scroll to top ── */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) { $('.scrollup').fadeIn(200); }
    else { $('.scrollup').fadeOut(200); }
  });

  $('.scrollup, .totop a').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 400);
  });

  /* ── Dish photo modal ──
     Photos are bundled locally under images/dishes/, so the thumbnail already
     in the row is simply shown at full size. */
  var $modal = $('#dish-modal');

  function closeModal() {
    $modal.removeClass('open').attr('aria-hidden', 'true');
    $('body').css('overflow', '');
  }

  if ($modal.length) {
    $('.menu-item').on('click', function () {
      var $photo = $(this).find('.menu-item-photo');
      if (!$photo.length) return;
      var name = $.trim($(this).find('.menu-item-name').text());
      var price = $.trim($(this).find('.menu-item-price').text());
      $('#dish-modal-img').attr('src', $photo.attr('src')).attr('alt', name);
      $('#dish-modal-name').text(name);
      $('#dish-modal-price').text(price);
      $modal.addClass('open').attr('aria-hidden', 'false');
      $('body').css('overflow', 'hidden');
    });

    $('.dish-modal-close').on('click', closeModal);
    $modal.on('click', function (e) {
      if (e.target === this) closeModal();
    });
    $(document).on('keyup', function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) closeModal();
    });
  }

});
