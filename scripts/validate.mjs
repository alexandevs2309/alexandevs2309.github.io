  ok(readFileSync(resolve('static/llms.txt'), 'utf8').includes(`Versión actual: ${currentVersion}`),
    `llms.txt declara ${currentVersion}`);
  ok(readFileSync(resolve('static/install.sh'), 'utf8').includes(`v${currentVersion}`), `install.sh apunta a v${currentVersion}`);
  ok(readFileSync(resolve('static/install.ps1'), 'utf8').includes(`v${currentVersion}`), `install.ps1 apunta a v${currentVersion}`);
  ok(readFileSync(resolve('src/components/basilisco/CodeWindow.tsx'), 'utf8').includes(`BASILISCO ${currentVersion}`), `CodeWindow muestra ${currentVersion}`);
}