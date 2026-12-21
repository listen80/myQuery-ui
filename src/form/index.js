import "./index.css";

$.fn.myForm = function (options) {
  const settings = $.extend(
    { fields: [], submitText: "提交", onSubmit: null },
    options
  );

  return this.each(function () {
    const $root = $(this);
    const $form = $('<form class="my-form" novalidate></form>');
    const values = {};

    settings.fields.forEach(function (field) {
      const $row = $('<div class="my-form-row"></div>');
      $row.append('<label class="my-form-label">' + field.label + "</label>");

      let $field;
      if (field.type === "textarea") {
        $field = $(
          '<textarea name="' +
            field.name +
            '" placeholder="' +
            (field.placeholder || "") +
            '"></textarea>'
        );
      } else {
        $field = $(
          '<input type="' +
            (field.type || "text") +
            '" name="' +
            field.name +
            '" placeholder="' +
            (field.placeholder || "") +
            '" />'
        );
      }
      $row.append($field);
      $form.append($row);
    });

    const $submit = $('<button type="submit" class="my-btn my-btn--primary my-btn--md"></button>').text(
      settings.submitText
    );
    $form.append($submit);

    $form.on("submit", function (e) {
      e.preventDefault();
      settings.fields.forEach(function (field) {
        values[field.name] = $form.find('[name="' + field.name + '"]').val();
      });
      if (settings.onSubmit) settings.onSubmit(values);
    });

    $root.html("").append($form);
    this._myQueryForm = { getValue: function () { return values; } };
  });
};
