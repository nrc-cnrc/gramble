import { PassEnv } from "../components.js";
import { 
    AutoTableOp, childMustBeGrid, 
} from "../ops.js";
import { AutoPass } from "../passes.js";
import { 
    TstOp, 
    TstEmpty,
    TstGrid,
    TstCollection,
    TST
} from "../tsts.js";

/**
 * This pass inserts implicit "table" ops where structurally
 * necessary.
 */

export class InsertTables extends AutoPass<TST> {

    public postTransform(t: TST, env: PassEnv): TST {
        switch (t.tag) {
            case "collection": return this.handleCollection(t, env);
            case "grid":       return this.handleGrid(t, env);
            case "op":         return this.handleOp(t, env);
            default:           return t;
        }
    }

    public handleCollection(t: TstCollection, env: PassEnv): TST {
        const newChildren = t.children.map(c => {
            if (c instanceof TstGrid) {
                // if the TstGrid has siblings, they become sibling of the new AutoTableOp.
                const sibling = c.sibling
                c.sibling = new TstEmpty();
                return new TstOp(c.cell, new AutoTableOp(), sibling, c);
            }
            return c;
        })
        return new TstCollection(t.cell, newChildren);
    }

    public handleGrid(t: TstGrid, env: PassEnv): TST {
        // TstGrid siblings are always interpreted as tables
        if (t.sibling instanceof TstGrid) {
            // if the TstGrid has siblings, they become sibling of the new AutoTableOp.
            const sibling = t.sibling.sibling;
            t.sibling.sibling = new TstEmpty(); 
            t.sibling = new TstOp(t.sibling.cell, new AutoTableOp(), sibling, t.sibling);
        }

        return t;
    }

    public handleOp(t: TstOp, env: PassEnv): TST {
        // TstGrid siblings are always interpreted as tables
        if (t.sibling instanceof TstGrid) {
            // if the TstGrid has siblings, they become sibling of the new AutoTableOp.
            const sibling = t.sibling.sibling;
            t.sibling.sibling = new TstEmpty(); 
            t.sibling = new TstOp(t.sibling.cell, new AutoTableOp(), sibling, t.sibling);
        }

        // if the op forbids a grid to the right (e.g. it needs another
        // operator), but there's a grid, that's fine, just insert an implicit
        // table op between the op and its child.
        if (childMustBeGrid(t.op) == "forbidden" && t.child instanceof TstGrid) {
            // if the TstGrid has siblings, they become sibling of the new AutoTableOp.
            const sibling = t.child.sibling;
            t.child.sibling = new TstEmpty();
            t.child = new TstOp(t.child.cell, new AutoTableOp(), sibling, t.child);
        }

        return t;
    }
}
