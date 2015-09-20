// ==UserScript==
// @name         Todoist Cyrillic Shortcuts
// @namespace    https://todoist.com/
// @version      1.0
// @description  It enables shortcuts `Ctrl+Й` & `Й`.
// @author       Igor Adamenko (igoradamenko.com)
// @downloadURL	 https://raw.githubusercontent.com/igoradamenko/todoist-cyrillic-shortcuts/master/todoist-cyrillic-shortcuts.user.js
// @include 	 http*://*todoist.com/app*
// ==/UserScript==

document.onkeydown = function(e) {
	e = e || window.event;
	
	var	activeElement = document.activeElement;

	var isInput = 	activeElement.getAttribute('contenteditable') == 'true'
					|| activeElement.tagName == 'INPUT'
					|| activeElement.tagName == 'TEXTAREA';

	if (isInput && e.ctrlKey || !isInput) {
		if (e.keyCode == 81) {
			document.getElementById('icon_add_task').click();
			e.preventDefault()
		}
	}
}
