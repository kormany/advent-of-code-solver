(() => {
    function solve(input, part) {
        const disk = [],
            files = [],
            gaps = [];
        for (const [index, c] of [...input.trim()].entries()) {
            const length = Number(c),
                start = disk.length,
                id = index % 2 === 0 ? index / 2 : -1;
            if (id >= 0) files.push({ id, start, length });
            else if (length) {
                const last = gaps.at(-1);
                if (last && last.start + last.length === start)
                    last.length += length;
                else gaps.push({ start, length });
            }
            for (let i = 0; i < length; i++) disk.push(id);
        }
        if (part === 1) {
            let left = 0,
                right = disk.length - 1;
            while (left < right) {
                if (disk[left] >= 0) left++;
                else if (disk[right] < 0) right--;
                else {
                    disk[left++] = disk[right];
                    disk[right--] = -1;
                }
            }
        } else {
            for (const file of files.reverse()) {
                if (!file.length) continue;
                const gap = gaps.find(
                    g => g.start < file.start && g.length >= file.length
                );
                if (!gap) continue;
                for (let i = 0; i < file.length; i++) {
                    disk[gap.start + i] = file.id;
                    disk[file.start + i] = -1;
                }
                gap.start += file.length;
                gap.length -= file.length;
            }
        }
        return disk.reduce(
            (sum, id, index) => sum + (id < 0 ? 0 : id * index),
            0
        );
    }

    registerSolver(2024, 9, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2024, 9, 2, function(input) {
        return solve(input, 2);
    });
})();
