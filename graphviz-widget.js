/*\
title: $:/plugins/rimir/graphviz/graphviz-widget.js
type: application/javascript
module-type: widget

<$graphviz text="digraph {a -> b}" inline="no"/>: renders Graphviz source to SVG with the bundled viz.js
(lib/viz-global.js, loaded on first use). The element (div, or span when inline) has class rr-gv. Rendering is
asynchronous: the element stays empty until the SVG is there; invalid source shows its error message (rr-gv-error).
Without a browser (server-side static rendering, CLI, tests) it shows the source as a code block.

\*/
"use strict";

var Widget = require("$:/core/modules/widgets/widget.js").widget;

var LIB = "$:/plugins/rimir/graphviz/lib/viz-global.js",
	vizPromise = null;

// The viz.js instance (one per page; the WebAssembly module is compiled once)
function viz() {
	if(!vizPromise) {
		vizPromise = require(LIB).instance();
	}
	return vizPromise;
}

var GraphvizWidget = function(parseTreeNode, options) {
	this.initialise(parseTreeNode, options);
};

GraphvizWidget.prototype = new Widget();

GraphvizWidget.prototype.render = function(parent, nextSibling) {
	this.parentDomNode = parent;
	this.computeAttributes();
	this.execute();
	var doc = this.document,
		el = doc.createElement(this.inline ? "span" : "div");
	el.className = "rr-gv";
	if($tw.browser) {
		this.draw(el);
	} else {
		var pre = doc.createElement("pre"),
			code = doc.createElement("code");
		code.appendChild(doc.createTextNode(this.source));
		pre.appendChild(code);
		el.appendChild(pre);
	}
	parent.insertBefore(el, nextSibling);
	this.domNodes.push(el);
};

GraphvizWidget.prototype.draw = function(el) {
	var source = this.source,
		doc = this.document;
	function showError(message) {
		var box = doc.createElement(el.tagName === "SPAN" ? "span" : "div");
		box.className = "rr-gv-error";
		box.appendChild(doc.createTextNode(String(message || "Graphviz error")));
		el.appendChild(box);
	}
	viz().then(function(instance) {
		var svg;
		try {
			svg = instance.renderSVGElement(source);
		} catch(e) {
			showError(e && e.message);
			return;
		}
		el.appendChild(svg);
	}, function(e) {
		showError(e && e.message);
	});
};

GraphvizWidget.prototype.execute = function() {
	this.source = this.getAttribute("text", "");
	this.inline = this.getAttribute("inline", "no") === "yes";
};

GraphvizWidget.prototype.refresh = function(changedTiddlers) {
	var changed = this.computeAttributes();
	if(changed.text || changed.inline) {
		this.refreshSelf();
		return true;
	}
	return false;
};

exports.graphviz = GraphvizWidget;
