/** Whether the page runs as an app from the iOS home screen, without the bars of the browser. */
export function isIOSStandalone(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}
