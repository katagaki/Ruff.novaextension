function getFilename(editor) {
    return (editor.document.path)
        ? nova.workspace.relativizePath(editor.document.path)
        : null;
}

function normalizeOptions(args) {
    const options = (args)
        ? args
            .replaceAll("\n", " ") // NOTE: a string config key can contain newlines
            .split(" ")
            .map((option) => option.trim())
            .filter((option) => option !== "")
        : [];

    return options;
}

module.exports.getFilename = getFilename;
module.exports.normalizeOptions = normalizeOptions;
