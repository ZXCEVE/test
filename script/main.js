$(document).ready(function () {
  // Плавный скролл
  $("a.scroll-btn, .nav-link").on("click", function (e) {
    if (this.hash !== "") {
      e.preventDefault();
      const hash = this.hash;
      $("html, body").animate(
        {
          scrollTop: $(hash).offset().top - 80,
        },
        800,
      );

      // Обновляем активную ссылку в навигации
      $(".nav-link").removeClass("active");
      $(this).addClass("active");
    }
  });

  // Анимация при скролле
  $(window).on("scroll", function () {
    const scrollPos = $(window).scrollTop();

    // Подсветка активного раздела в навигации
    $("section").each(function () {
      const sectionTop = $(this).offset().top - 100;
      const sectionBottom = sectionTop + $(this).outerHeight();
      const sectionId = $(this).attr("id");

      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        $(".nav-link").removeClass("active");
        $('.nav-link[href="#' + sectionId + '"]').addClass("active");
      }
    });
  });
});

$(document).ready(function () {
  const rate = 70;

  // Обработчик для кнопки рубля
  $(".currency-rub").on("click", function () {
    const $button = $(this);
    const $card = $button.closest(".pricing-card");
    const $priceValue = $card.find(".price-value");
    const $priceCurrency = $card.find(".price-currency");
    const $oldPrice = $card.find(".old-price");
    const $usdBtn = $card.find(".currency-usd");

    const rubNew = parseInt($card.find(".current-price").data("rub")) || 0;
    const rubOld = parseInt($card.find(".old-price").data("rub-old")) || 0;

    $priceValue.text(rubNew.toLocaleString("ru-RU"));
    $priceCurrency.text(" ₽");
    $oldPrice.text(rubOld.toLocaleString("ru-RU") + " ₽");

    $button
      .addClass("active")
      .removeClass("btn-outline-secondary")
      .addClass("btn-secondary");
    $usdBtn
      .removeClass("active")
      .removeClass("btn-secondary")
      .addClass("btn-outline-secondary");
  });

  // Обработчик для кнопки доллара
  $(".currency-usd").on("click", function () {
    const $button = $(this);
    const $card = $button.closest(".pricing-card");
    const $priceValue = $card.find(".price-value");
    const $priceCurrency = $card.find(".price-currency");
    const $oldPrice = $card.find(".old-price");
    const $rubBtn = $card.find(".currency-rub");

    const rubNew = parseInt($card.find(".current-price").data("rub")) || 0;
    const rubOld = parseInt($card.find(".old-price").data("rub-old")) || 0;

    const usdNew = Math.round(rubNew / rate);
    const usdOld = Math.round(rubOld / rate);

    $priceValue.text(usdNew);
    $priceCurrency.text(" $");
    $oldPrice.text(usdOld + " $");

    $button
      .addClass("active")
      .removeClass("btn-outline-secondary")
      .addClass("btn-secondary");
    $rubBtn
      .removeClass("active")
      .removeClass("btn-secondary")
      .addClass("btn-outline-secondary");
  });
});
