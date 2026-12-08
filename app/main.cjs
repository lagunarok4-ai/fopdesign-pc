const { app, BrowserWindow } = require('electron');
const path = require('node:path');

app.setAppUserModelId('br.com.dpstudio.fopdesign');
app.whenReady().then(() => {
  const window = new BrowserWindow({
    width: 1080,
    height: 750,
    minWidth: 620,
    minHeight: 620,
    backgroundColor: '#f3f4f7',
    autoHideMenuBar: true,
    webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true },
  });
  window.setMenu(null);
  const contents = window.webContents;
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  contents.on('will-navigate', event => event.preventDefault());
  contents.session.on('will-download', (event, item, source) => {
    if (source !== contents || !item.getURL().startsWith('blob:') ||
        !item.getFilename().endsWith('.svg')) {
      event.preventDefault();
      return;
    }
    item.setSaveDialogOptions({
      title: 'Salvar lupa em SVG',
      defaultPath: path.join(app.getPath('documents'), item.getFilename()),
      filters: [{ name: 'Imagem vetorial SVG', extensions: ['svg'] }],
    });
    item.once('done', (_event, state) => {
      if (!contents.isDestroyed()) {
        contents.executeJavaScript(`document.dispatchEvent(new Event(${JSON.stringify('exportacao-' + state)}))`)
          .catch(() => {});
      }
    });
  });
  return window.loadFile(path.join(__dirname, 'index.html'), { search: 'desktop=1' });
}).catch(error => {
  console.error(error);
  app.exit(1);
});
app.on('window-all-closed', () => app.quit());
