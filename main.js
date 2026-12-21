const {
  app,
  BrowserWindow,
  Menu,
  dialog,
  session
} = require("electron");

const path = require("node:path");
const { pathToFileURL } = require("node:url");

let mainWindow = null;

const indexPath = path.join(__dirname, "index.html");
const indexURL = pathToFileURL(indexPath).href;

app.setName("AE KIT Motion Studio PRO");

app.setAppUserModelId(
  "com.aekit.motionstudio"
);

const lock = app.requestSingleInstanceLock();

if (!lock) {
  app.quit();
} else {

  app.on("second-instance", () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      return;
    }

    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }

    mainWindow.show();
    mainWindow.focus();
  });

  app.whenReady().then(() => {

    Menu.setApplicationMenu(null);

    session.defaultSession.setPermissionRequestHandler(
      (webContents, permission, callback, details) => {

        const trusted =
          mainWindow &&
          !mainWindow.isDestroyed() &&
          webContents === mainWindow.webContents &&
          webContents.getURL() === indexURL;

        const audioOnly =
          Array.isArray(details.mediaTypes) &&
          details.mediaTypes.length > 0 &&
          details.mediaTypes.every(
            type => type === "audio"
          );

        callback(
          Boolean(
            trusted &&
            permission === "media" &&
            audioOnly
          )
        );
      }
    );

    createWindow();

  }).catch(error => {
    dialog.showErrorBox(
      "AE KIT Startup Error",
      error.message
    );

    app.quit();
  });

}

function createWindow() {

  mainWindow = new BrowserWindow({

    width: 1600,
    height: 950,

    minWidth: 1080,
    minHeight: 700,

    title: "AE KIT — Motion Studio PRO",

    backgroundColor: "#101014",

    autoHideMenuBar: true,

    show: false,

    webPreferences: {

      preload: path.join(
        __dirname,
        "preload.js"
      ),

      nodeIntegration: false,

      contextIsolation: true,

      sandbox: true,

      webSecurity: true,

      backgroundThrottling: false,

      spellcheck: false

    }

  });

  mainWindow.once("ready-to-show", () => {

    mainWindow.maximize();
    mainWindow.show();

  });

  mainWindow.webContents.setWindowOpenHandler(() => {
    return { action: "deny" };
  });

  mainWindow.webContents.on(
    "will-navigate",
    event => {
      event.preventDefault();
    }
  );

  mainWindow.webContents.on(
    "before-input-event",
    (event, input) => {

      if (input.type !== "keyDown") {
        return;
      }

      if (input.key === "F11") {

        event.preventDefault();

        mainWindow.setFullScreen(
          !mainWindow.isFullScreen()
        );

      }

      if (
        input.key === "F12" &&
        !app.isPackaged
      ) {

        event.preventDefault();

        mainWindow.webContents.toggleDevTools();

      }

    }
  );

  mainWindow.webContents.on(
    "render-process-gone",
    async (event, details) => {

      if (!mainWindow || mainWindow.isDestroyed()) {
        return;
      }

      const result = await dialog.showMessageBox(
        mainWindow,
        {
          type: "error",
          title: "AE KIT Motion Studio",
          message: "The studio stopped unexpectedly.",
          detail: details.reason,
          buttons: [
            "Restart Studio",
            "Close"
          ]
        }
      );

      if (result.response === 0) {

        if (
          mainWindow &&
          !mainWindow.isDestroyed()
        ) {
          mainWindow.reload();
        }

      } else {

        app.quit();

      }

    }
  );

  mainWindow.loadFile(indexPath).catch(error => {

    dialog.showErrorBox(
      "Application loading error",
      error.message
    );

    app.quit();

  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

}

app.on("window-all-closed", () => {
  app.quit();
});
