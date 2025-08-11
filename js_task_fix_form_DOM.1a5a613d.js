"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label"),l=e.getAttribute("name");t.className="field-label",t.htmlFor=e.id,t.textContent=l,e.before(t),e.placeholder=l.charAt(0).toUpperCase()+l.slice(1)});
//# sourceMappingURL=js_task_fix_form_DOM.1a5a613d.js.map
