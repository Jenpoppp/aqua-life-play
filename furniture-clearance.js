/* Shared visual collision validation for placement, dragging and rotation. */
(function installFurnitureClearance() {
    const previousRectOk = r2rectOk;
    r2rectOk = function (index, u, v, width, depth) {
        const previousVisualCheck = ON144;
        // Run the existing footprint, room and garden rules once.
        ON144 = false;
        let footprintAllowed;
        try {
            footprintAllowed = previousRectOk.apply(this, arguments);
        } finally {
            ON144 = previousVisualCheck;
        }
        if (!footprintAllowed) return false;
        const item = R2LAY[index];
        if (!item || skip144(item)) return true;
        const oldU = item[1];
        const oldV = item[2];
        item[1] = u;
        item[2] = v;
        try {
            const overlap = vis144(index);
            if (!overlap) return true;
            VIS144.last = { k: R2LAY[overlap[0]][0], r: overlap[1] };
            return false;
        } finally {
            // Rejected previews and rotations must never move saved furniture.
            item[1] = oldU;
            item[2] = oldV;
        }
    };
})();
