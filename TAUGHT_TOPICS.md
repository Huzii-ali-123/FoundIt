# Topics found in the AICT PDFs

I read all 12 PDFs in `AICT Lab Lectures/`, including the project proposal. The proposal describes planned technologies and features; it is not a lab lesson. The details below distinguish what the lab manuals actually demonstrate from what the proposal merely names.

## HTML tags and form features in the labs

The manuals cover these tags: `html`, `head`, `title`, `body`, `h1`–`h6`, `p`, `b`, `i`, `strong`, `em`, `sup`, `sub`, `br`, `hr`, `blockquote`, `q`, `cite`, `abbr`, `acronym`, `address`, `del`, `ins`, `s`, `time`, `hgroup`, `div`, `header`, `nav`, `section`, `footer`, `ul`, `ol`, `li`, `dl`, `dt`, `dd`, `img`, `a`, `table`, `tr`, `th`, `td`, `thead`, `tbody`, `form`, `input`, `textarea`, `select`, `option`, `label`, `fieldset`, `legend`, `button`, `link`, `style`, `script`, and `meta`.

Form controls explicitly shown include text, password, radio, checkbox, submit, button, image, number, email, URL, date and file inputs; text areas; and select/option lists. Attributes used in examples include `id`, `class`, `href`, `src`, `alt`, `name`, `value`, `type`, `action`, `method`, `target`, `width`, `height`, `border`, `cellpadding`, `cellspacing`, `rowspan`, `colspan`, `checked`, `selected`, `required`, `placeholder`, `size`, `maxlength`, `rows`, and `cols`.

## CSS selectors and properties

Selectors described or used: universal (`*`), type/element, class (`.`), ID (`#`), grouped selectors (comma), child (`>`), descendant (space), adjacent sibling (`+`), general sibling (`~`), pseudo-classes `:link`, `:visited`, `:hover`, `:active`, `:focus`, and pseudo-elements `:first-letter` and `:first-line`. The manuals also demonstrate inline, internal, and external CSS.

Properties demonstrated across the manuals include `color`, `background-color`, `background-image`, `background-repeat`, `background-attachment`, `background-position`, `opacity`, `font-family`, `font-size`, `font-weight`, `font-style`, `font-variant`, `line-height`, `text-align`, `text-decoration`, `text-indent`, `text-transform`, `letter-spacing`, `word-spacing`, `white-space`, `vertical-align`, `list-style-type`, `list-style-image`, `list-style-position`, `list-style`, `width`, `height`, `min-width`, `max-width`, `min-height`, `max-height`, `overflow`, `border`, `border-width`, `border-style`, `border-color`, `border-radius`, `padding`, `margin`, `display`, `visibility`, `position`, `top`, `right`, `bottom`, `left`, `float`, `clear`, and `box-shadow`.

## JavaScript features actually taught

- Variables with `var`, simple values and arithmetic.
- Named functions, parameters and `return` values.
- Updating an element with `document.getElementById(...).innerHTML`.
- Reading an input's `.value`, converting a value with `Number(...)`, and changing `.style.display`.
- Calling a function from an HTML `onClick` attribute.
- The Lab 5 text says form validation will be covered in a practical, but the supplied manual pages do not show the validation code.
- No JavaScript `if/else`, loops, arrays, localStorage, or other JavaScript DOM methods are taught in the supplied lab manuals.

## jQuery features taught

The Lab 11 manual teaches `$()` selectors for element names, IDs and classes; `$(document).ready(function(){...})`; `click`, `dblclick`, `mouseenter`, `mouseleave`, `mousedown`, `mouseup`, `hover`, `focus`, `blur`, and `on`; `hide`, `show`, `fadeIn`, `fadeTo`, `slideUp`, `animate`; and an example using `val`, `toLowerCase`, `filter`, `toggle`, `text`, and `indexOf` for table searching. The manual's inclusion example is a local script file, `<script src="jquery-3.4.1.min.js"></script>` (shown in the head). It also shows a Bootstrap 4 CSS CDN link in its table example.

## Bootstrap

No Bootstrap 5 lesson, class, or component appears in the lab manuals. The only Bootstrap example is Bootstrap **4.0.0 CSS** linked from `https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css`, with the classes `container`, `row`, `form-control`, `table`, and `table-bordered`. There is no Bootstrap JavaScript inclusion example and no Bootstrap 5 CDN or local-file instructions in the labs. Bootstrap 5 navbar, grid, card, modal, and button usage is not taught there.

## Consequence for the requested project

The project request requires Bootstrap 5 and jQuery, uses browser `localStorage`, and requires JavaScript conditions, loops, and arrays. The supplied lab manuals do not teach Bootstrap 5 or those JavaScript features. I have therefore stopped before building the project, as requested by the strict rules. Please confirm how you want to proceed: provide the relevant Bootstrap 5/JavaScript lab materials, allow the project to use topics not demonstrated in these PDFs, or revise the project to stay within the taught topics.
