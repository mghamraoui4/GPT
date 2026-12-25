// Graph represented as an adjacency list, directed or undirected
class Graph {
  constructor(directed = false) {
    this.directed = directed;
    this.adjacency = new Map(); // vertex -> Set of neighbors
  }

  addVertex(vertex) {
    if (!this.adjacency.has(vertex)) this.adjacency.set(vertex, new Set());
  }

  addEdge(from, to) {
    this.addVertex(from);
    this.addVertex(to);
    this.adjacency.get(from).add(to);
    if (!this.directed) this.adjacency.get(to).add(from);
  }

  removeEdge(from, to) {
    this.adjacency.get(from)?.delete(to);
    if (!this.directed) this.adjacency.get(to)?.delete(from);
  }

  hasEdge(from, to) {
    return this.adjacency.get(from)?.has(to) ?? false;
  }

  printGraph() {
    for (const [vertex, neighbors] of this.adjacency) {
      console.log(`${vertex} -> ${[...neighbors].join(", ")}`);
    }
  }

  // Depth-first search (recursive): go as deep as possible before backtracking
  dfs(start) {
    const visited = new Set();
    const visit = (vertex) => {
      visited.add(vertex);
      for (const neighbor of this.adjacency.get(vertex)) {
        if (!visited.has(neighbor)) visit(neighbor);
      }
    };
    if (this.adjacency.has(start)) visit(start);
    const order = [...visited];
    console.log(`DFS from ${start}: ${order.join(" ")}`);
    return order;
  }

  // Breadth-first search (queue): visit level by level
  bfs(start) {
    const order = this.adjacency.has(start) ? [start] : [];
    const visited = new Set(order);
    // "order" doubles as the queue: the loop also reads the items pushed during it
    for (const vertex of order) {
      for (const neighbor of this.adjacency.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          order.push(neighbor);
        }
      }
    }
    console.log(`BFS from ${start}: ${order.join(" ")}`);
    return order;
  }
}

// ---------- Tests ----------
function runTests() {
  const assert = require("node:assert");

  for (const directed of [false, true]) {
    console.log(`\n=== ${directed ? "Directed" : "Undirected"} graph ===`);
    const graph = new Graph(directed);
    graph.addEdge("A", "B");
    graph.addEdge("A", "C");
    graph.addEdge("B", "D");
    graph.addEdge("C", "E");
    graph.printGraph();

    assert.deepStrictEqual(graph.dfs("A"), ["A", "B", "D", "C", "E"]);
    assert.deepStrictEqual(graph.bfs("A"), ["A", "B", "C", "D", "E"]);
    assert.strictEqual(graph.hasEdge("A", "B"), true);
    assert.strictEqual(graph.hasEdge("B", "A"), !directed);

    graph.removeEdge("A", "B");
    console.log("After removing edge A-B:");
    assert.strictEqual(graph.hasEdge("A", "B"), false);
    assert.strictEqual(graph.hasEdge("B", "A"), false);
    assert.deepStrictEqual(graph.dfs("A"), ["A", "C", "E"]);
    assert.deepStrictEqual(graph.bfs("A"), ["A", "C", "E"]);
  }
  console.log("\nAll tests passed.");
}

if (require.main === module) runTests();

module.exports = Graph;
