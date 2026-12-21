import "./index.css";

function el(tag) {
  return $(document.createElement(tag));
}

$.fn.table = function (options) {
  const settings = $.extend({ columns: [], data: [] }, options);

  return this.each(function () {
    const $root = $(this);
    const $table = el("table").addClass("my-table");

    const $headRow = el("tr");
    settings.columns.forEach(function (col) {
      $headRow.append(el("th").text(col.title));
    });
    $table.append(el("thead").append($headRow));

    const $tbody = el("tbody");
    settings.data.forEach(function (row) {
      const $bodyRow = el("tr");
      settings.columns.forEach(function (col) {
        const cell = row[col.key] == null ? "" : row[col.key];
        $bodyRow.append(el("td").text(cell));
      });
      $tbody.append($bodyRow);
    });
    $table.append($tbody);

    $root.html("").append($table);
  });
};
