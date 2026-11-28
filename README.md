# graphviz

Graphviz graphs in TiddlyWiki, rendered in the browser with a bundled Graphviz (viz.js, WebAssembly). Works offline.

## Features

- **Content type `text/vnd.graphviz`** - a tiddler of this type shows its graph. `{{My graph}}` shows it anywhere, also inline in a list item.
- **Typed block** - a graph inside a note:

  ```
  $$$text/vnd.graphviz
  digraph {
    a -> b
  }
  $$$
  ```
- **Outline** - with [rimir/outline](https://github.com/rimir-cc/tw-outline), "Graphviz graph" is in the block menu (Insert, Turn into), and on a list item under "Add to this item": it creates a graph tiddler and transcludes it.
- **Examples and docs** - with outline, the code field offers 6 examples (left-to-right flow, clusters, record nodes, undirected graph, colours and shapes, ranks side by side) and a link to the Graphviz documentation. More are added as tiddlers tagged `$:/tags/rimir/outline/Snippet` with `for: graphviz`.
- **Files** - `.dot` and `.gv` files are tiddlers of the type.
- **Errors** - invalid DOT shows Graphviz's message instead of the graph.

## Notes

- The graph is drawn in the browser. A static export (server-side rendering) shows the DOT source as a code block.
- The library adds about 1.3 MB to the wiki.

## License

MIT. Bundles Viz.js 3.31.0 (MIT), which contains Graphviz (EPL 1.0) and Expat (MIT). See LICENSE.md.
