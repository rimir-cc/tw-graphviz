/*\
title: $:/plugins/rimir/graphviz/graphviz-startup.js
type: application/javascript
module-type: startup

Registers text/vnd.graphviz with the file extensions .dot and .gv (saved as UTF-8 text).

\*/
"use strict";

exports.name = "rimir-graphviz-filetype";
exports.synchronous = true;

exports.startup = function() {
	$tw.utils.registerFileType("text/vnd.graphviz", "utf8", [".dot", ".gv"]);
};
