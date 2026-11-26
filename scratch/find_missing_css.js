const fs = require('fs');

const main = fs.readFileSync('main.html', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');

// Find all classes in main.html
const classRegex = /class="([^"]*)"/g;
const classes = new Set();
let m;
while ((m = classRegex.exec(main)) !== null) {
  m[1].split(/\s+/).forEach(c => {
    if (c && !c.includes(':') && !c.startsWith('[') && !c.includes('/')) {
      classes.add(c);
    }
  });
}

console.log('Total unique classes in main.html:', classes.size);

const tailwindCommon = new Set([
  'relative', 'absolute', 'fixed', 'inset-0', 'w-full', 'h-full', 'flex', 'grid', 'hidden',
  'block', 'inline-block', 'inline-flex', 'items-center', 'justify-center', 'justify-between',
  'flex-col', 'flex-row', 'flex-wrap', 'gap-2', 'gap-4', 'gap-6', 'gap-8', 'p-4', 'p-6', 'p-8',
  'px-4', 'px-6', 'py-4', 'py-8', 'py-12', 'py-28', 'text-white', 'text-center', 'rounded-sm',
  'border', 'overflow-hidden', 'select-none', 'transition-colors', 'cursor-pointer', 'z-20',
  'z-50', 'max-w-4xl', 'mx-auto', 'leading-relaxed', 'leading-none', 'tracking-tight', 'tracking-wider',
  'tracking-widest', 'uppercase', 'font-bold', 'font-extrabold', 'font-mono', 'text-xs', 'text-sm',
  'text-base', 'text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl',
  'text-7xl', 'group', 'transition-all', 'duration-200', 'duration-300'
]);

const missingCustom = [];
classes.forEach(c => {
  if (tailwindCommon.has(c)) return;
  if (!css.includes('.' + c) && !tailwindCommon.has(c)) {
    missingCustom.push(c);
  }
});

console.log('Potentially missing custom classes:', missingCustom);
