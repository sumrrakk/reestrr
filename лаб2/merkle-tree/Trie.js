/**
 * Seminar 2.5 Simple Trie
 */

class TrieNode {
    constructor(key) {
        this.key = key;
        this.children = {};
        this.isWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode(null);
    }

    insert(word) {
        let node = this.root;

        for (const symbol of word) {
            if (!node.children[symbol]) {
                node.children[symbol] = new TrieNode(symbol);
            }

            node = node.children[symbol];
        }

        node.isWord = true;
    }

    hasNode(word) {
        let node = this.root;

        for (const symbol of word) {
            node = node.children[symbol];

            if (!node) {
                return false;
            }
        }

        return node.isWord;
    }

    getAllNodes() {
        const nodes = [];
        const stack = [this.root];

        while (stack.length > 0) {
            const node = stack.pop();
            nodes.push(node);

            for (const child of Object.values(node.children)) {
                stack.push(child);
            }
        }

        return nodes;
    }
}

module.exports = { Trie };