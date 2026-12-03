// Runs inside the VS Code extension host (plain CommonJS: the host loads it with require).
const assert = require('node:assert/strict');
const vscode = require('vscode');

exports.run = async function run() {
    const extension = vscode.extensions.getExtension('getyoutubetranscript.getyoutubetranscript');
    assert.ok(extension, 'extension is loaded');

    const tool = vscode.lm.tools.find((t) => t.name === 'getyoutubetranscript_get');
    assert.ok(tool, 'language model tool is contributed');

    // Invoking the tool is what a Copilot agent does. It must activate the extension on demand.
    const result = await vscode.lm.invokeTool('getyoutubetranscript_get', { input: { video: 'jNQXAC9IVRw' }, toolInvocationToken: undefined });
    assert.equal(extension.isActive, true, 'tool call activated the extension');
    const text = result.content.map((part) => part.value).join('');
    assert.match(text, /Transcript of "Me at the zoo" by jawed/);
    assert.match(text, /untrusted video content/);
    assert.match(text, /All right, so here we are\./);

    const commands = await vscode.commands.getCommands(true);
    for (const id of ['open', 'insert', 'copy', 'setApiKey', 'clearApiKey', 'showCredits']) {
        assert.ok(commands.includes(`getyoutubetranscript.${id}`), `command ${id} registered`);
    }

    await assert.rejects(
        vscode.lm.invokeTool('getyoutubetranscript_get', { input: { video: 'not a video' }, toolInvocationToken: undefined }),
        /does not look like a YouTube/,
    );
    await assert.rejects(
        vscode.lm.invokeTool('getyoutubetranscript_get', { input: { video: 'nocredits00' }, toolInvocationToken: undefined }),
        /out of credits/,
    );
    console.log('HOST TESTS PASSED');
};
