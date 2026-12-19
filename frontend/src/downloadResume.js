// Loads the embedded resume only on click, so it never slows the first page load.
export async function downloadResume() {
  const { resumeDataUri } = await import('./resumeData');
  const a = document.createElement('a');
  a.href = resumeDataUri;
  a.download = 'Hammad-Ehsan-Ullah-Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
