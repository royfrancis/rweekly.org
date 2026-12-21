// Replace emoji in the page with Twemoji SVG images. Loaded after twemoji.min.js.
document.addEventListener("DOMContentLoaded", function(){
  twemoji.parse(document.body,
  {
    folder: 'svg',
    ext: '.svg'
  });
});
