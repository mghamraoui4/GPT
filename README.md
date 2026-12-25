# Graph Traversal

A graph represented as an adjacency list, with DFS and BFS traversals, in JavaScript.

## Requirements

Node.js 14 or later. No dependencies.

## Usage

```bash
node graph.js
```

This builds an undirected and a directed graph, prints them, runs both traversals and checks the results.

## Methods

| Method | Description |
|---|---|
| `new Graph(directed)` | Creates a graph. `directed` defaults to `false`. |
| `addVertex(vertex)` | Adds a vertex with no edges. |
| `addEdge(from, to)` | Adds an edge, creating missing vertices. |
| `removeEdge(from, to)` | Removes an edge. The vertices are kept. |
| `hasEdge(from, to)` | Returns `true` if the edge exists. |
| `printGraph()` | Prints the adjacency list. |
| `dfs(start)` | Depth-first traversal. Prints and returns the order. |
| `bfs(start)` | Breadth-first traversal. Prints and returns the order. |

In an undirected graph, adding or removing an edge applies to both directions.

## Example

```js
const Graph = require("./graph");

const graph = new Graph(); // undirected
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "E");

graph.dfs("A"); // DFS from A: A B D C E
graph.bfs("A"); // BFS from A: A B C D E
```

## Complexity

For V vertices and E edges:

- `addEdge`, `removeEdge`, `hasEdge`: O(1) on average.
- `dfs`, `bfs`: O(V + E).

## Notes

- A traversal only visits the vertices reachable from the start vertex.
- An unknown start vertex gives an empty result.
- The visiting order follows the order in which edges were added.
- `dfs` is recursive, so a very deep graph can exceed the call stack.
