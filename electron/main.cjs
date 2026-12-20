const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("node:path");
const fs = require("node:fs");

const DEV_URL = process.env.VITE_DEV_SERVER_URL;

if (!app.requestSingleInstanceLock()) {
  app.quit();
}

app.setAppUserModelId("com.ridge-rush.game");

let mainWindow = null;

function log(message) {
  if (!process.env.RIDGE_DEBUG) return;
  try {
    fs.appendFileSync(path.join(app.getPath("temp"), "ridge-rush.log"), `${new Date().toISOString()} ${message}\n`);
  } catch {
    /* logging must never break startup */
  }
}

function resolveIcon() {
  const candidates = [
    path.join(__dirname, "icon.png"),
    path.join(process.resourcesPath || "", "icon.png"),
    path.join(__dirname, "..", "build", "icon.png"),
  ];
  return candidates.find((file) => fs.existsSync(file));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 860,
    minHeight: 560,
    backgroundColor: "#1a1623",
    title: "Ridge Rush",
    icon: resolveIcon(),
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  });

  const reveal = () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  };

  mainWindow.once("ready-to-show", reveal);
  mainWindow.webContents.once("did-finish-load", reveal);
  mainWindow.webContents.once("did-fail-load", (_e, code, desc, url) => {
    log(`did-fail-load ${code} ${desc} ${url}`);
    reveal();
  });
  setTimeout(reveal, 2500);

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (DEV_URL && url.startsWith(DEV_URL)) return;
    if (url.startsWith("file://")) return;
    event.preventDefault();
    if (/^https?:/i.test(url)) shell.openExternal(url);
  });

  if (DEV_URL) {
    mainWindow.loadURL(DEV_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }
}

function buildMenu() {
  if (DEV_URL) {
    Menu.setApplicationMenu(null);
    return;
  }

  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: "Game",
        submenu: [
          { role: "reload", accelerator: "F5" },
          { role: "togglefullscreen", accelerator: "F11" },
          { type: "separator" },
          { role: "quit" },
        ],
      },
      {
        label: "View",
        submenu: [
          { role: "resetzoom" },
          { role: "zoomin" },
          { role: "zoomout" },
          { type: "separator" },
          { role: "toggleDevTools" },
        ],
      },
    ]),
  );
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("second-instance", () => {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.focus();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
