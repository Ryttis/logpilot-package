import fs from "fs/promises";

/**
 * Parse a log file line by line into structured entries.
 * @param {string} filePath Path to the log file.
 * @returns {Promise<Array>} Parsed entries.
 */
export async function parseLogFile(filePath) {
    const content = await fs.readFile(filePath, "utf8");
    const lines = content.split("\n").filter(Boolean);

    return lines.map(line => {
        const [date, time, level, ...messageParts] = line.split(" ");
        return {
            timestamp: `${date} ${time}`,
            level,
            message: messageParts.join(" ")
        };
    });
}
