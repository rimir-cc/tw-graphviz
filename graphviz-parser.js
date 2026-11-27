/*\
title: $:/plugins/rimir/graphviz/graphviz-parser.js
type: application/javascript
module-type: parser

Parser for text/vnd.graphviz: the whole text becomes one graphviz widget (inline when parsed as inline, for example
by {{...}} inside a list item). Serves tiddlers of the type, their transclusions and $$$text/vnd.graphviz blocks.

\*/
"use strict";

var GraphvizParser = function(type, text, options) {
	this.tree = [{
		type: "graphviz",
		attributes: {
			text: {type: "string", value: text || ""},
			inline: {type: "string", value: options && options.parseAsInline ? "yes" : "no"}
		},
		isBlock: !(options && options.parseAsInline)
	}];
	this.source = text;
	this.type = type;
};

exports["text/vnd.graphviz"] = GraphvizParser;
