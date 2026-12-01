import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "../dist/index.js";

const render = (element) => renderToStaticMarkup(element);

test("Field defaults to a vertical group and forwards native attributes", () => {
  const markup = render(
    createElement(Field, {
      "aria-label": "Email field",
      "data-invalid": true,
      id: "email-field",
    }),
  );

  assert.match(markup, /role="group"/);
  assert.match(markup, /data-slot="field"/);
  assert.match(markup, /data-orientation="vertical"/);
  assert.match(markup, /data-invalid="true"/);
  assert.match(markup, /aria-label="Email field"/);
  assert.match(markup, /id="email-field"/);
  assert.match(markup, /grid-cols-1/);
});

test("Field supports horizontal and container-responsive orientations", () => {
  const horizontal = render(
    createElement(Field, { orientation: "horizontal" }),
  );
  const responsive = render(
    createElement(Field, { orientation: "responsive" }),
  );

  assert.match(horizontal, /data-orientation="horizontal"/);
  assert.match(horizontal, /grid-cols-\[minmax\(0,2fr\)_minmax\(0,3fr\)\]/);
  assert.match(responsive, /data-orientation="responsive"/);
  assert.match(
    responsive,
    /grid-cols-1 @md\/field-group:grid-cols-\[minmax\(0,2fr\)_minmax\(0,3fr\)\]/,
  );
});

test("Field composition uses native label and content elements", () => {
  const markup = render(
    createElement(
      Field,
      null,
      createElement(FieldLabel, { htmlFor: "username" }, "Username"),
      createElement(FieldContent, null, "Control content"),
      createElement(
        FieldDescription,
        { id: "username-help" },
        "Choose a unique name.",
      ),
      createElement(FieldTitle, null, "Account"),
    ),
  );

  assert.match(markup, /<label[^>]*for="username"/);
  assert.match(markup, /data-slot="field-label"/);
  assert.match(markup, /data-slot="field-content"/);
  assert.match(markup, /data-slot="field-description"/);
  assert.match(markup, /id="username-help"/);
  assert.match(markup, /data-slot="field-title"/);
});

test("FieldError supports children, single errors, deduplicated lists and empty state", () => {
  const childrenMarkup = render(
    createElement(FieldError, null, "Use a valid email address."),
  );
  const singleMarkup = render(
    createElement(FieldError, {
      errors: [{ message: "Required" }, undefined],
    }),
  );
  const multipleMarkup = render(
    createElement(FieldError, {
      errors: [
        { message: "Required" },
        { message: "Use a valid format." },
        { message: "Required" },
        undefined,
      ],
    }),
  );
  const emptyMarkup = render(
    createElement(FieldError, {
      errors: [undefined, { message: "" }],
    }),
  );

  assert.match(childrenMarkup, /role="alert"/);
  assert.match(childrenMarkup, /data-slot="field-error"/);
  assert.match(childrenMarkup, /Use a valid email address/);
  assert.match(singleMarkup, /Required/);
  assert.doesNotMatch(singleMarkup, /<ul/);
  assert.match(multipleMarkup, /<ul/);
  assert.equal((multipleMarkup.match(/Required/g) ?? []).length, 1);
  assert.match(multipleMarkup, /Use a valid format/);
  assert.equal(emptyMarkup, "");
});

test("FieldGroup, FieldSet and FieldLegend expose layout and native semantics", () => {
  const markup = render(
    createElement(
      FieldGroup,
      { className: "custom-group" },
      createElement(
        FieldSet,
        { disabled: true },
        createElement(FieldLegend, { variant: "label" }, "Profile"),
      ),
    ),
  );

  assert.match(markup, /data-slot="field-group"/);
  assert.match(markup, /@container\/field-group/);
  assert.match(markup, /custom-group/);
  assert.match(markup, /<fieldset[^>]*disabled=""/);
  assert.match(markup, /data-slot="field-set"/);
  assert.match(markup, /<legend[^>]*data-variant="label"/);
  assert.match(markup, /data-slot="field-legend"/);
});

test("FieldSeparator reuses the exported decorative Separator", () => {
  const markup = render(
    createElement(FieldSeparator, null, "Or continue with"),
  );

  assert.match(markup, /data-slot="field-separator"/);
  assert.match(markup, /data-slot="separator"/);
  assert.match(markup, /aria-hidden="true"/);
  assert.match(markup, /Or continue with/);
});
