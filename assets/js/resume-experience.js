const cvLink = document.querySelector('.site-resume');

if (cvLink && document.referrer) {
  const previous = new URL(document.referrer);
  if (previous.origin === location.origin && previous.pathname !== location.pathname) {
    // The referrer omits the fragment used by the blog filters.
    const nav = window.navigation;
    const entry = nav?.currentEntry && nav.entries()[nav.currentEntry.index - 1];
    cvLink.href = entry?.url?.startsWith(previous.href + '#') ? entry.url : previous.href;
  }
}

const partTimeTrigger = document.getElementById('part-time-experience-trigger');
const partTimeDialog = document.getElementById('part-time-experience');

partTimeTrigger.addEventListener('click', () => partTimeDialog.showModal());

partTimeDialog.addEventListener('click', (event) => {
  if (event.target === partTimeDialog) {
    partTimeDialog.close();
  }
});
