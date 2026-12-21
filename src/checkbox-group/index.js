import "./index.css";

$.fn.checkboxGroup = function (options) {
  const settings = $.extend(
    { name: "checkbox", options: [], onChange: null },
    options
  );

  return this.each(function () {
    const $root = $(this);
    const $group = $('<div class="my-checkbox-group"></div>');
    const values = [];

    settings.options.forEach(function (opt) {
      const checked = !!opt.checked;
      if (checked) values.push(opt.value);
      const checkedAttr = checked ? " checked" : "";
      const $label = $(
        '<label class="my-check"><input type="checkbox" name="' +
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
      values.length = 0;
      $group.find("input:checked").each(function (el) {
        values.push(el.value);
      });
      if (settings.onChange) settings.onChange(values.slice());
    });

    $root.html("").append($group);
    this._myQueryValues = values;
  });
};
