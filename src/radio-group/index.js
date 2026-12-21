import "./index.css";

$.fn.radioGroup = function (options) {
  const settings = $.extend(
    { name: "radio", options: [], onChange: null },
    options
  );

  return this.each(function () {
    const $root = $(this);
    const $group = $('<div class="my-radio-group"></div>');
    let current = null;

    settings.options.forEach(function (opt) {
      const checked = !!opt.checked;
      if (checked) current = opt.value;
      const checkedAttr = checked ? " checked" : "";
      const $label = $(
        '<label class="my-radio"><input type="radio" name="' +
          settings.name +
          '" value="' +
          opt.value +
          '"' +
          checkedAttr +
          ">" +
          opt.label +
          "</label>"
      );
      $group.append($label);
    });

    $group.on("change", "input", function () {
      current = this.value;
      if (settings.onChange) settings.onChange(current);
    });

    $root.html("").append($group);
    this._myQueryValue = current;
  });
};
