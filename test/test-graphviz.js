/*\
title: $:/plugins/rimir/graphviz/test/test-graphviz.js
type: application/javascript
tags: [[$:/tags/test-spec]]

Tests for the graphviz plugin: parser, widget without a browser, inline transclusion, outline block type, file type.

\*/
"use strict";

describe("graphviz", function() {

	function render(wiki, text) {
		return wiki.renderText("text/html", "text/vnd.tiddlywiki", text);
	}

	it("parses text/vnd.graphviz into a graphviz widget", function() {
		var tree = $tw.wiki.parseText("text/vnd.graphviz", "digraph{a}").tree;
		expect(tree.length).toBe(1);
		expect(tree[0].type).toBe("graphviz");
		expect(tree[0].attributes.text.value).toBe("digraph{a}");
	});

	it("shows the source as a code block without a browser", function() {
		var html = $tw.wiki.renderText("text/html", "text/vnd.graphviz", "digraph{a -> b}");
		expect(html).toContain("rr-gv");
		expect(html).toContain("<pre><code>digraph{a -&gt; b}</code></pre>");
	});

	it("renders a $$$ block and an inline transclusion in a list item", function() {
		var wiki = new $tw.Wiki();
		wiki.addTiddler({title: "G", type: "text/vnd.graphviz", text: "digraph{x}"});
		expect(render(wiki, "$$$text/vnd.graphviz\ndigraph{y}\n$$$")).toContain("<div class=\"rr-gv\">");
		expect(render(wiki, "* point {{G}}")).toContain("<span class=\"rr-gv\">");
	});

	it("registers the outline block type and the file type", function() {
		var t = require("$:/plugins/rimir/outline/block-types.js").getBlockType($tw.wiki, "graphviz");
		expect(t.behaviour).toBe("typed");
		expect(t.contentType).toBe("text/vnd.graphviz");
		expect(t.badge).toBe("graphviz");
		expect(t.caption).toBe("Graphviz graph");
		expect(t.contexts).toEqual(["block", "item"]);
		expect(t.inline).toBe("transclude");
		expect(t.starter).toBe("digraph {\n  a -> b\n}");
		expect($tw.config.fileExtensionInfo[".dot"].type).toBe("text/vnd.graphviz");
		expect($tw.config.fileExtensionInfo[".gv"].type).toBe("text/vnd.graphviz");
	});

	it("ships a docs link and examples for the outline editor", function() {
		var t = require("$:/plugins/rimir/outline/block-types.js").getBlockType($tw.wiki, "graphviz");
		expect(t.docs).toBe("https://graphviz.org/documentation/");
		var examples = $tw.wiki.filterTiddlers("[all[shadows+tiddlers]tag[$:/tags/rimir/outline/Snippet]field:for[graphviz]]");
		expect(examples.length).toBe(6);
		examples.forEach(function(title) {
			var tiddler = $tw.wiki.getTiddler(title);
			expect(tiddler.fields.caption).toBeTruthy();
			expect(tiddler.fields.text).toBeTruthy();
		});
	});
});
