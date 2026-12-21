import "./index.css";

$.fn.button = function (options) {
  const settings = $.extend(
    { text: "Button", type: "default", size: "md", onClick: null },
    options
  );

  return this.each(function () {
    const el = this;
    const $host = $(el);
    const $btn =
      el.tagName === "BUTTON"
        ? $host
        : $('<button type="button" class="my-btn"></button>').appendTo($host);

    $btn.text(settings.text);
    $btn.removeClass("my-btn--primary my-btn--danger my-btn--sm my-btn--lg");
    $btn.addClass("my-btn--" + settings.type, "my-btn--" + settings.size);

    if (settings.onClick) {
      $btn.on("click", settings.onClick);
    }
  });
};
