const vscode = require("vscode")

function activate(context) {
  // --- Fold All ---
  const foldCommand = vscode.commands.registerCommand("foldUnfold.fold", () => {
    vscode.commands.executeCommand("editor.foldAll")
  })

  // --- Unfold All ---
  const unfoldCommand = vscode.commands.registerCommand(
    "foldUnfold.unfold",
    () => {
      vscode.commands.executeCommand("editor.unfoldAll")
    }
  )

  // --- Status Bar Buttons ---
  const foldStatusBar = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    100
  )
  foldStatusBar.text = "$(fold) Fold All"
  foldStatusBar.tooltip = "Click to fold all code blocks"
  foldStatusBar.command = "foldUnfold.fold"
  foldStatusBar.show()

  const unfoldStatusBar = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    99
  )
  unfoldStatusBar.text = "$(fold-down) Unfold All"
  unfoldStatusBar.tooltip = "Click to unfold all code blocks"
  unfoldStatusBar.command = "foldUnfold.unfold"
  unfoldStatusBar.show()

  context.subscriptions.push(
    foldCommand,
    unfoldCommand,
    foldStatusBar,
    unfoldStatusBar
  )
}

function deactivate() {}

module.exports = { activate, deactivate }
