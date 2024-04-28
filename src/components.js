import { isObservable } from "./observableUtils.js";
import { subscribeForDOM } from "./mount.js";
import { applyRef } from "./ref.js";

export function Text({ nodeValue = "", ref }, children) {
    let node;
    if (isObservable(nodeValue)) {
        node = document.createTextNode("");
        subscribeForDOM(value => {
            node.nodeValue = value;
        }, nodeValue);
    } else {
        node = document.createTextNode(nodeValue);
    }
    applyRef(node, ref);
    return node;
}
