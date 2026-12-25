import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, 'index.html');
// A single output path still exports only the English preview.
const exports = process.argv[2]
  ? [['en', path.resolve(process.argv[2])]]
  : [
      ['en', path.resolve(__dirname, 'ken_chio_resume.pdf')],
      ['zh-Hant', path.resolve(__dirname, 'ken_chio_resume_zh_tw.pdf')],
    ];

const browser = await puppeteer.launch({ headless: true });
try {
  const page    = await browser.newPage();

  // 模擬桌機視窗，讓版面和螢幕顯示一致
  await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });

  // 等待字體、圖片全部載入
  console.log('📄 載入頁面...');
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle0', timeout: 30000 });

  await page.evaluate(async () => {
    await Promise.all(Array.from(document.images)
      .filter(image => image.getAttribute('src'))
      .map(async image => {
        image.loading = 'eager';
        await image.decode();
      }));
  });

  // 雙重保險：印刷色彩 + 基準字級；版面細節交給 styles.css 的 @media print
  await page.addStyleTag({ content: `
    html { font-size: 14px !important; }
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  `});

  await page.emulateMediaType('print');
  for (const [language, outPath] of exports) {
    await page.evaluate(async lang => {
      document.querySelector(`[data-language="${lang}"]`).click();
      if (document.documentElement.lang !== lang) {
        throw new Error(`Unable to switch to ${lang}`);
      }
      await document.fonts.ready;
    }, language);
    await page.pdf({
      path: outPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '18mm', bottom: '18mm', left: '14mm', right: '14mm' },
      displayHeaderFooter: false,
    });
    console.log(`Exported ${language}: ${outPath}`);
  }
} finally {
  await browser.close();
}
